module.exports = {
    name: 'resume',
    description: 'Lanjutkan musik yang di-pause',
    async execute(message, args, client) {
        const queue = client.queues.get(message.guild.id);

        if (!queue) {
            return message.reply('❌ Tidak ada musik dalam antrian!');
        }

        queue.player.unpause();
        queue.playing = true;
        message.reply('▶️ Musik dilanjutkan!');
    }
};
