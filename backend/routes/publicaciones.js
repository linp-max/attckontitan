const express = require('express');
const connection = require('../config/db');

const router = express.Router();
const database = connection.promise();

function getPublicationData(body) {
  const { titulo, precio_base, fecha_publicacion = null, editorial } = body || {};

  if (typeof titulo !== 'string' || titulo.trim() === '') {
    return { error: 'El título de la publicación es obligatorio.' };
  }
  if (
    (typeof precio_base !== 'number' && typeof precio_base !== 'string')
    || precio_base === ''
    || !Number.isFinite(Number(precio_base))
    || Number(precio_base) < 0
  ) {
    return { error: 'El precio base debe ser un número mayor o igual a cero.' };
  }
  if (typeof editorial !== 'string' || editorial.trim() === '') {
    return { error: 'El nombre de la editorial es obligatorio.' };
  }
  if (fecha_publicacion !== null && typeof fecha_publicacion !== 'string') {
    return { error: 'La fecha de publicación debe ser texto.' };
  }

  const base = Number(Number(precio_base).toFixed(2));
  const iva = Number((base * 0.16).toFixed(2));
  const total = Number((base + iva).toFixed(2));

  return {
    values: [titulo.trim(), base, iva, total, fecha_publicacion || null, editorial.trim()],
  };
}

function getId(req, res) {
  const id = Number(req.params.id);
  if (!Number.isSafeInteger(id) || id < 1) {
    res.status(400).json({ message: 'El identificador debe ser un entero positivo.' });
    return null;
  }
  return id;
}

const publicationQuery = `
  SELECT idpublicacion, titulo, precio_base, iva, precio_total, fecha_publicacion, editorial
  FROM publicaciones
`;

router.get('/', async (req, res, next) => {
  try {
    const [rows] = await database.query(`${publicationQuery} ORDER BY idpublicacion`);
    res.json(rows);
  } catch (error) {
    next(error);
  }
});

router.get('/:id', async (req, res, next) => {
  const id = getId(req, res);
  if (id === null) return;

  try {
    const [rows] = await database.execute(`${publicationQuery} WHERE idpublicacion = ?`, [id]);
    if (rows.length === 0) {
      res.status(404).json({ message: 'No se encontró la publicación.' });
      return;
    }
    res.json(rows[0]);
  } catch (error) {
    next(error);
  }
});

router.post('/', async (req, res, next) => {
  const { values, error: validationError } = getPublicationData(req.body);
  if (validationError) {
    res.status(400).json({ message: validationError });
    return;
  }

  try {
    const [result] = await database.execute(
      `INSERT INTO publicaciones
       (titulo, precio_base, iva, precio_total, fecha_publicacion, editorial)
       VALUES (?, ?, ?, ?, ?, ?)`,
      values,
    );
    res.status(201).json({
      idpublicacion: result.insertId,
      titulo: values[0],
      precio_base: values[1],
      iva: values[2],
      precio_total: values[3],
      fecha_publicacion: values[4],
      editorial: values[5],
    });
  } catch (error) {
    next(error);
  }
});

router.put('/:id', async (req, res, next) => {
  const id = getId(req, res);
  if (id === null) return;
  const { values, error: validationError } = getPublicationData(req.body);
  if (validationError) {
    res.status(400).json({ message: validationError });
    return;
  }

  try {
    const [result] = await database.execute(
      `UPDATE publicaciones
       SET titulo = ?, precio_base = ?, iva = ?, precio_total = ?,
           fecha_publicacion = ?, editorial = ?
       WHERE idpublicacion = ?`,
      [...values, id],
    );
    if (result.affectedRows === 0) {
      const [rows] = await database.execute(
        'SELECT idpublicacion FROM publicaciones WHERE idpublicacion = ?',
        [id],
      );
      if (rows.length === 0) {
        res.status(404).json({ message: 'No se encontró la publicación.' });
        return;
      }
    }
    res.json({
      idpublicacion: id,
      titulo: values[0],
      precio_base: values[1],
      iva: values[2],
      precio_total: values[3],
      fecha_publicacion: values[4],
      editorial: values[5],
    });
  } catch (error) {
    next(error);
  }
});

router.delete('/:id', async (req, res, next) => {
  const id = getId(req, res);
  if (id === null) return;

  try {
    const [result] = await database.execute(
      'DELETE FROM publicaciones WHERE idpublicacion = ?',
      [id],
    );
    if (result.affectedRows === 0) {
      res.status(404).json({ message: 'No se encontró la publicación.' });
      return;
    }
    res.json({ message: 'Publicación eliminada correctamente.' });
  } catch (error) {
    next(error);
  }
});

module.exports = router;
