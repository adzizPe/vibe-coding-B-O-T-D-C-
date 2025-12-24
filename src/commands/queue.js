module.exports = {
    name: 'queue',
    aliases: ['q'],
    description: 'Lihat antrian musik',
    async execute(message, args, client) {
        const queue = client.queues.get(message.guild.id);

        if (!queue || queue.songs.length === 0) {
            return message.reply('❌ Tidak ada musik dalam antrian!');
        }

        let queueString = `🎵 **Sedang diputar:**\n${queue.songs[0].title} - ${queue.songs[0].author}\n\n`;

        if (queue.songs.length > 1) {
            queueString += '📋 **Antrian:**\n';
            const upcoming = queue.songs.slice(1, 11);
            upcoming.forEach((song, index) => {
                queueString += `${index + 1}. ${song.title} - ${song.author}\n`;
            });

            if (queue.songs.length > 11) {
                queueString += `\n...dan ${queue.songs.length - 11} lagu lainnya`;
            }
        } else {
            queueString += '📋 Antrian kosong';
        }

        message.reply(queueString);
    }
};
