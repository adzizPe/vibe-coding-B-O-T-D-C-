module.exports = {
    name: 'clear',
    description: 'Hapus semua lagu dari antrian',
    async execute(message, args, client) {
        const queue = client.queues.get(message.guild.id);

        if (!queue || queue.songs.length === 0) {
            return message.reply('❌ Tidak ada musik dalam antrian!');
        }

        const current = queue.songs[0];
        queue.songs = [current]; // Keep current song
        message.reply('🗑️ Antrian dibersihkan!');
    }
};
