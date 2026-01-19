const songsHandler = require('../handlers/songsHandler');

module.exports = [
  {
    method: 'POST',
    path: '/songs',
    handler: songsHandler.addSong,
  },
  {
    method: 'GET',
    path: '/songs',
    handler: songsHandler.getSongs, // <--- INI PENTING AGAR NAMA LAGU TAMPIL
  },
  {
    method: 'GET',
    path: '/songs/{id}',
    handler: songsHandler.getSongById,
  },
];