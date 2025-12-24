const { joinVoiceChannel, createAudioPlayer, createAudioResource, AudioPlayerStatus, VoiceConnectionStatus, entersState, StreamType } = require('@discordjs/voice');
const youtubedl = require('youtube-dl-exec');
const play = require('play-dl');
const { spawn } = require('child_process');

module.exports = {
    name: 'play',
    aliases: ['p'],
    description: 'Putar musik dari YouTube',
    async execute(message, args, client) {
        const channel = message.member.voice.channel;
        if (!channel) {
            return message.reply('❌ Kamu harus masuk voice channel dulu!');
        }

        const query = args.join(' ');
        if (!query) {
            return message.reply('❌ Masukkan judul lagu atau URL! Contoh: `!play despacito`');
        }

        await message.reply('🔍 Mencari lagu...');

        try {
            let videoUrl;
            let videoTitle;
            let videoAuthor;
            let videoDuration;

            const isUrl = query.startsWith('http://') || query.startsWith('https://');
            
            if (isUrl) {
                videoUrl = query;
                // Get info from yt-dlp
                const info = await youtubedl(query, {
                    dumpSingleJson: true,
                    noCheckCertificates: true,
                    noWarnings: true,
                    preferFreeFormats: true,
                });
                videoTitle = info.title;
                videoAuthor = info.uploader || 'Unknown';
                videoDuration = formatDuration(info.duration || 0);
            } else {
                // Search using play-dl
                const searched = await play.search(query, { limit: 1 });
                if (!searched || searched.length === 0) {
                    return message.channel.send('❌ Lagu tidak ditemukan!');
                }
                videoUrl = searched[0].url;
                videoTitle = searched[0].title;
                videoAuthor = searched[0].channel?.name || 'Unknown';
                videoDuration = searched[0].durationRaw || '0:00';
            }

            if (!videoUrl) {
                return message.channel.send('❌ Gagal mendapatkan URL lagu!');
            }

            const song = {
                title: videoTitle,
                url: videoUrl,
                duration: videoDuration,
                author: videoAuthor
            };

            let queue = client.queues.get(message.guild.id);
            
            if (!queue) {
                queue = {
                    textChannel: message.channel,
                    voiceChannel: channel,
                    connection: null,
                    player: createAudioPlayer(),
                    songs: [],
                    playing: false,
                    loop: false
                };
                client.queues.set(message.guild.id, queue);
            }

            queue.songs.push(song);

            if (!queue.connection) {
                const connection = joinVoiceChannel({
                    channelId: channel.id,
                    guildId: message.guild.id,
                    adapterCreator: message.guild.voiceAdapterCreator,
                });

                queue.connection = connection;

                connection.on(VoiceConnectionStatus.Ready, () => {
                    console.log('Voice connection ready!');
                });

                connection.on(VoiceConnectionStatus.Disconnected, async () => {
                    try {
                        await Promise.race([
                            entersState(connection, VoiceConnectionStatus.Signalling, 5000),
                            entersState(connection, VoiceConnectionStatus.Connecting, 5000),
                        ]);
                    } catch {
                        connection.destroy();
                        client.queues.delete(message.guild.id);
                    }
                });

                connection.subscribe(queue.player);

                queue.player.on(AudioPlayerStatus.Idle, () => {
                    if (!queue.loop) {
                        queue.songs.shift();
                    }
                    if (queue.songs.length > 0) {
                        playSong(queue);
                    } else {
                        queue.textChannel.send('✅ Antrian musik selesai!');
                        queue.connection.destroy();
                        client.queues.delete(message.guild.id);
                    }
                });

                queue.player.on('error', error => {
                    console.error('Player error:', error.message);
                    queue.songs.shift();
                    if (queue.songs.length > 0) {
                        playSong(queue);
                    }
                });

                await playSong(queue);
            } else {
                message.channel.send(`✅ Ditambahkan ke antrian: **${song.title}**`);
            }

        } catch (error) {
            console.error(error);
            message.channel.send('❌ Gagal memutar lagu!');
        }
    }
};

async function playSong(queue) {
    if (queue.songs.length === 0) return;

    const song = queue.songs[0];
    
    try {
        const ytdlp = spawn('yt-dlp', [
            '-f', 'bestaudio',
            '-o', '-',
            '--no-warnings',
            '--no-check-certificates',
            song.url
        ], {
            stdio: ['ignore', 'pipe', 'ignore']
        });

        const resource = createAudioResource(ytdlp.stdout, {
            inputType: StreamType.Arbitrary
        });

        queue.player.play(resource);
        queue.playing = true;
        queue.textChannel.send(`🎵 Sedang memutar: **${song.title}** - ${song.author}`);

        ytdlp.on('error', (err) => {
            console.error('yt-dlp error:', err);
        });

    } catch (error) {
        console.error('Error playing song:', error.message);
        queue.textChannel.send(`❌ Gagal memutar: **${song.title}**`);
        queue.songs.shift();
        if (queue.songs.length > 0) {
            playSong(queue);
        }
    }
}

function formatDuration(seconds) {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
}
