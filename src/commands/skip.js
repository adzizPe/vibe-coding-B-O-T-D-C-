module.exports = {
    name: 'skip',
    aliases: ['s'],
    description: 'Skip lagu saat ini',
    async execute(message, args, client) {
        const queue = client.queues.get(message.guild.id);

        if (!queue || queue.songs.length === 0) {
            return message.reply('❌ Tidak ada musik yang sedang diputar!');
        }

        const skipped = queue.songs[0];
        queue.player.stop(); // This triggers Idle event which plays next song
        
        message.reply(`⏭️ Skipped: **${skipped.title}**`);
    }
};
