module.exports = {
    name: 'shuffle',
    description: 'Acak urutan antrian',
    async execute(message, args, client) {
        const queue = client.queues.get(message.guild.id);

        if (!queue || queue.songs.length < 3) {
            return message.reply('❌ Minimal 3 lagu dalam antrian untuk shuffle!');
        }

        const current = queue.songs.shift();
        
        // Fisher-Yates shuffle
        for (let i = queue.songs.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [queue.songs[i], queue.songs[j]] = [queue.songs[j], queue.songs[i]];
        }
        
        queue.songs.unshift(current);
        message.reply('🔀 Antrian diacak!');
    }
};
