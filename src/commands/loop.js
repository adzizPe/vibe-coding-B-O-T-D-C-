module.exports = {
    name: 'loop',
    description: 'Toggle loop lagu saat ini',
    async execute(message, args, client) {
        const queue = client.queues.get(message.guild.id);

        if (!queue || queue.songs.length === 0) {
            return message.reply('❌ Tidak ada musik yang sedang diputar!');
        }

        queue.loop = !queue.loop;
        message.reply(queue.loop ? '🔂 Loop: **ON**' : '➡️ Loop: **OFF**');
    }
};
