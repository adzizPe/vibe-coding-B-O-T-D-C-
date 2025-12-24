module.exports = {
    name: 'volume',
    aliases: ['vol'],
    description: 'Info volume (volume diatur via Discord)',
    async execute(message, args, client) {
        message.reply('🔊 Atur volume langsung dari Discord dengan klik kanan bot di voice channel → Adjust User Volume');
    }
};
