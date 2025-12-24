module.exports = {
    name: 'stop',
    description: 'Hentikan musik dan hapus antrian',
    async execute(message, args, client) {
        const queue = client.queues.get(message.guild.id);

        if (!queue) {
            return message.reply('❌ Tidak ada musik yang sedang diputar!');
        }

        queue.songs = [];
        queue.player.stop();
        queue.connection.destroy();
        client.queues.delete(message.guild.id);
        
        message.reply('⏹️ Musik dihentikan!');
    }
};
