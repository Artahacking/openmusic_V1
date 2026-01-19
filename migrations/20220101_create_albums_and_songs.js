// migrations/20220101_create_albums_and_songs.js
exports.up = (pgm) => {
  pgm.createTable('albums', {
    id: { type: 'varchar(50)', primaryKey: true },
    name: { type: 'varchar(255)', notNull: true },
    year: { type: 'integer', notNull: true },
  });

  pgm.createTable('songs', {
    id: { type: 'varchar(50)', primaryKey: true },
    title: { type: 'varchar(255)', notNull: true },
    performer: { type: 'varchar(255)', notNull: true },
    genre: { type: 'varchar(255)', notNull: true },
    year: { type: 'integer', notNull: true },
    duration: { type: 'integer' },
    albumId: { type: 'varchar(50)', references: 'albums(id)' },
  });
};

exports.down = (pgm) => {
  pgm.dropTable('songs');
  pgm.dropTable('albums');
};