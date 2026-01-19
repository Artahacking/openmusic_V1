const db = require('../config/db');
const Joi = require('joi'); 

const addAlbum = async (request, h) => {
  try {
    // 1. Validasi Payload
    const schema = Joi.object({
      name: Joi.string().required(),
      year: Joi.number().required(),
    });

    const validation = schema.validate(request.payload);
    if (validation.error) {
      const response = h.response({
        status: 'fail',
        message: validation.error.message,
      });
      response.code(400);
      return response;
    }

    // 2. Insert DB
    const { name, year } = request.payload;
    const id = `album-${Math.random().toString(36).substr(2, 9)}`;
    
    const query = {
      text: 'INSERT INTO albums (id, name, year) VALUES ($1, $2, $3) RETURNING id',
      values: [id, name, year],
    };
    
    const result = await db.query(query);

    // 3. Response
    const response = h.response({
      status: 'success',
      message: 'Album added successfully',
      data: { albumId: result.rows[0].id },
    });
    response.code(201);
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

const getAlbumById = async (request, h) => {
  try {
    const { id } = request.params;
    const result = await db.query('SELECT * FROM albums WHERE id = $1', [id]);

    if (result.rows.length === 0) {
      const response = h.response({
        status: 'fail',
        message: 'Album not found',
      });
      response.code(404);
      return response;
    }

    return {
      status: 'success',
      data: { album: result.rows[0] },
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

module.exports = { addAlbum, getAlbumById };