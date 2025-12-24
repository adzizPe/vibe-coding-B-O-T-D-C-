const { ActionRowBuilder, ButtonBuilder, ButtonStyle, EmbedBuilder } = require('discord.js');

module.exports = {
    name: 'panel',
    aliases: ['np', 'control'],
    description: 'Tampilkan panel kontrol musik',
    async execute(message, args, client) {
        const queue = client.queues.get(message.guild.id);

        if (!queue || queue.songs.length === 0) {
            return message.reply('❌ Tidak ada musik yang sedang diputar!');
        }

        const song = queue.songs[0];

        const embed = new EmbedBuilder()
            .setColor('#FF0000')
            .setTitle('🎵 Now Playing')
            .setDescription(`**${song.title}**`)
            .addFields(
                { name: '👤 Artist', value: song.author, inline: true },
                { name: '⏱️ Durasi', value: song.duration, inline: true },
                { name: '🔁 Loop', value: queue.loop ? 'ON' : 'OFF', inline: true },
                { name: '📋 Antrian', value: `${queue.songs.length} lagu`, inline: true }
            )
            .setFooter({ text: `Diminta oleh ${message.author.username}` })
            .setTimestamp();

        const row1 = new ActionRowBuilder()
            .addComponents(
                new ButtonBuilder()
                    .setCustomId('pause')
                    .setLabel('⏸️ Pause')
                    .setStyle(ButtonStyle.Secondary),
                new ButtonBuilder()
                    .setCustomId('resume')
                    .setLabel('▶️ Resume')
                    .setStyle(ButtonStyle.Success),
                new ButtonBuilder()
                    .setCustomId('skip')
                    .setLabel('⏭️ Skip')
                    .setStyle(ButtonStyle.Primary),
                new ButtonBuilder()
                    .setCustomId('stop')
                    .setLabel('⏹️ Stop')
                    .setStyle(ButtonStyle.Danger)
            );

        const row2 = new ActionRowBuilder()
            .addComponents(
                new ButtonBuilder()
                    .setCustomId('loop')
                    .setLabel('🔁 Loop')
                    .setStyle(ButtonStyle.Secondary),
                new ButtonBuilder()
                    .setCustomId('shuffle')
                    .setLabel('🔀 Shuffle')
                    .setStyle(ButtonStyle.Secondary),
                new ButtonBuilder()
                    .setCustomId('queue')
                    .setLabel('📋 Queue')
                    .setStyle(ButtonStyle.Secondary)
            );

        await message.reply({ embeds: [embed], components: [row1, row2] });
    }
};
