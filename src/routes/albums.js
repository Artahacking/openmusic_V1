const albumsHandler = require('../handlers/albumsHandler');

module.exports = [
  {
    method: 'POST',
    path: '/albums',
    handler: albumsHandler.addAlbum,
  },
  {
    method: 'GET',
    path: '/albums/{id}',
    handler: albumsHandler.getAlbumById,
  },
];
