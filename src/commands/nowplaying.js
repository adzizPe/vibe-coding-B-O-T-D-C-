module.exports = {
    name: 'nowplaying',
    aliases: ['np'],
    description: 'Lihat lagu yang sedang diputar',
    async execute(message, args, client) {
        const queue = client.queues.get(message.guild.id);

        if (!queue || queue.songs.length === 0) {
            return message.reply('❌ Tidak ada musik yang sedang diputar!');
        }

        const song = queue.songs[0];
        const info = [
            `🎵 **Sedang diputar:**`,
            `**${song.title}**`,
            `👤 Artist: ${song.author}`,
            `⏱️ Durasi: ${song.duration}`,
            `🔗 ${song.url}`
        ].join('\n');

        message.reply(info);
    }
};
