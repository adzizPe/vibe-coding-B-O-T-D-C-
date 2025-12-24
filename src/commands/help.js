module.exports = {
    name: 'help',
    description: 'Tampilkan daftar command',
    async execute(message, args, client) {
        const commands = [
            '🎵 **Bot Musik - Daftar Command**\n',
            '`!play <judul/url>` - Putar musik',
            '`!panel` - Panel kontrol dengan tombol',
            '`!stop` - Hentikan musik',
            '`!skip` - Skip lagu',
            '`!pause` - Pause musik',
            '`!resume` - Lanjutkan musik',
            '`!queue` - Lihat antrian',
            '`!nowplaying` - Lagu yang diputar',
            '`!loop` - Toggle loop',
            '`!shuffle` - Acak antrian',
            '`!clear` - Hapus antrian',
            '`!help` - Tampilkan bantuan'
        ].join('\n');

        message.reply(commands);
    }
};
