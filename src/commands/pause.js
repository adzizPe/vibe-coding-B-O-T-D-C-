module.exports = {
    name: 'pause',
    description: 'Pause musik',
    async execute(message, args, client) {
        const queue = client.queues.get(message.guild.id);

        if (!queue || !queue.playing) {
            return message.reply('❌ Tidak ada musik yang sedang diputar!');
        }

        queue.player.pause();
        queue.playing = false;
        message.reply('⏸️ Musik di-pause!');
    }
};
