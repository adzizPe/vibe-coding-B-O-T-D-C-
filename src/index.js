require('dotenv').config();
const { Client, GatewayIntentBits, Collection } = require('discord.js');
const fs = require('fs');
const path = require('path');

const client = new Client({
    intents: [
        GatewayIntentBits.Guilds,
        GatewayIntentBits.GuildVoiceStates,
        GatewayIntentBits.GuildMessages,
        GatewayIntentBits.MessageContent
    ]
});

client.commands = new Collection();
client.queues = new Map();

// Load commands
const commandsPath = path.join(__dirname, 'commands');
const commandFiles = fs.readdirSync(commandsPath).filter(file => file.endsWith('.js'));

for (const file of commandFiles) {
    const command = require(path.join(commandsPath, file));
    client.commands.set(command.name, command);
}

// Bot ready
client.once('ready', () => {
    console.log(`✅ Bot ${client.user.tag} siap!`);
});

// Message handler
const PREFIX = '!';

client.on('messageCreate', async (message) => {
    if (message.author.bot || !message.content.startsWith(PREFIX)) return;

    const args = message.content.slice(PREFIX.length).trim().split(/ +/);
    const commandName = args.shift().toLowerCase();

    const command = client.commands.get(commandName);
    if (!command) return;

    try {
        await command.execute(message, args, client);
    } catch (error) {
        console.error(error);
        message.reply('❌ Terjadi error saat menjalankan command!');
    }
});

// Button handler
const { MessageFlags } = require('discord.js');

client.on('interactionCreate', async (interaction) => {
    if (!interaction.isButton()) return;

    const queue = client.queues.get(interaction.guild.id);
    
    if (!queue) {
        return interaction.reply({ content: '❌ Tidak ada musik!', flags: MessageFlags.Ephemeral });
    }

    switch (interaction.customId) {
        case 'pause':
            queue.player.pause();
            queue.playing = false;
            await interaction.reply({ content: '⏸️ Musik di-pause!', flags: MessageFlags.Ephemeral });
            break;

        case 'resume':
            queue.player.unpause();
            queue.playing = true;
            await interaction.reply({ content: '▶️ Musik dilanjutkan!', flags: MessageFlags.Ephemeral });
            break;

        case 'skip':
            const skipped = queue.songs[0]?.title || 'Unknown';
            queue.player.stop();
            await interaction.reply({ content: `⏭️ Skipped: **${skipped}**`, flags: MessageFlags.Ephemeral });
            break;

        case 'stop':
            queue.songs = [];
            queue.player.stop();
            queue.connection.destroy();
            client.queues.delete(interaction.guild.id);
            await interaction.reply({ content: '⏹️ Musik dihentikan!', flags: MessageFlags.Ephemeral });
            break;

        case 'loop':
            queue.loop = !queue.loop;
            await interaction.reply({ content: queue.loop ? '🔁 Loop: **ON**' : '➡️ Loop: **OFF**', flags: MessageFlags.Ephemeral });
            break;

        case 'shuffle':
            if (queue.songs.length < 3) {
                return interaction.reply({ content: '❌ Minimal 3 lagu untuk shuffle!', flags: MessageFlags.Ephemeral });
            }
            const current = queue.songs.shift();
            for (let i = queue.songs.length - 1; i > 0; i--) {
                const j = Math.floor(Math.random() * (i + 1));
                [queue.songs[i], queue.songs[j]] = [queue.songs[j], queue.songs[i]];
            }
            queue.songs.unshift(current);
            await interaction.reply({ content: '🔀 Antrian diacak!', flags: MessageFlags.Ephemeral });
            break;

        case 'queue':
            let queueStr = `🎵 **Now:** ${queue.songs[0]?.title}\n\n`;
            if (queue.songs.length > 1) {
                queueStr += '📋 **Antrian:**\n';
                queue.songs.slice(1, 6).forEach((s, i) => {
                    queueStr += `${i + 1}. ${s.title}\n`;
                });
                if (queue.songs.length > 6) {
                    queueStr += `...dan ${queue.songs.length - 6} lagu lainnya`;
                }
            } else {
                queueStr += '📋 Antrian kosong';
            }
            await interaction.reply({ content: queueStr, flags: MessageFlags.Ephemeral });
            break;
    }
});

client.login(process.env.DISCORD_TOKEN);
