const db = require('../config/db');
const Joi = require('joi'); // Wajib npm install joi

const addSong = async (request, h) => {
  try {
    // 1. VALIDASI DATA (Kriteria 4)
    const schema = Joi.object({
      title: Joi.string().required(),
      year: Joi.number().required(),
      genre: Joi.string().required(),
      performer: Joi.string().required(),
      duration: Joi.number(),
      albumId: Joi.string(),
    });

    const validation = schema.validate(request.payload);
    if (validation.error) {
      const response = h.response({
        status: 'fail',
        message: validation.error.message,
      });
      response.code(400); // Bad Request
      return response;
    }

    // 2. LOGIKA DATABASE
    const { title, performer, genre, year, duration, albumId } = request.payload;
    const id = `song-${Math.random().toString(36).substr(2, 9)}`;
    
    // Query Insert
    const query = {
      text: 'INSERT INTO songs (id, title, performer, genre, year, duration, "albumId") VALUES ($1, $2, $3, $4, $5, $6, $7) RETURNING id',
      values: [id, title, performer, genre, year, duration, albumId],
    };

    const result = await db.query(query);

    // 3. RESPONSE SUKSES
    const response = h.response({
      status: 'success',
      message: 'Lagu berhasil ditambahkan',
      data: {
        songId: result.rows[0].id, // Mengembalikan ID saja sesuai kriteria
      },
    });
    response.code(201); // Created
    return response;

  } catch (error) {
    console.error(error);
    const response = h.response({
      status: 'error',
      message: 'Maaf, terjadi kegagalan pada server kami.',
    });
    response.code(500);
    return response;
  }
};

const getSongs = async (request, h) => {
  try {
    // Query ambil ID, Title, Performer saja (Kriteria 3)
    const result = await db.query('SELECT id, title, performer FROM songs');
    
    return {
      status: 'success',
      data: {
        songs: result.rows,
      },
    };
  } catch (error) {
    console.error(error);
    const response = h.response({
      status: 'error',
      message: 'Maaf, terjadi kegagalan pada server kami.',
    });
    response.code(500);
    return response;
  }
};

const getSongById = async (request, h) => {
  try {
    const { id } = request.params;
    const result = await db.query('SELECT * FROM songs WHERE id = $1', [id]);

    if (result.rows.length === 0) {
      const response = h.response({
        status: 'fail',
        message: 'Lagu tidak ditemukan',
      });
      response.code(404); // Not Found
      return response;
    }

    return {
      status: 'success',
      data: {
        song: result.rows[0],
      },
    };
  } catch (error) {
    console.error(error);
    const response = h.response({
      status: 'error',
      message: 'Maaf, terjadi kegagalan pada server kami.',
    });
    response.code(500);
    return response;
  }
};

module.exports = { addSong, getSongs, getSongById };