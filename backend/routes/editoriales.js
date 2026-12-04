const express = require('express');
const connection = require('../config/db');

const router = express.Router();
const database = connection.promise();

function getEditorialData(body) {
  const { nombre, pais, fecha_fundacion = null } = body || {};

  if (typeof nombre !== 'string' || nombre.trim() === '') {
    return { error: 'El nombre de la editorial es obligatorio.' };
  }
  if (typeof pais !== 'string' || pais.trim() === '') {
    return { error: 'El país de la editorial es obligatorio.' };
  }
  if (fecha_fundacion !== null && typeof fecha_fundacion !== 'string') {
    return { error: 'La fecha de fundación debe ser texto.' };
  }

  return { values: [nombre.trim(), pais.trim(), fecha_fundacion || null] };
}

function getId(req, res) {
  const id = Number(req.params.id);
  if (!Number.isSafeInteger(id) || id < 1) {
    res.status(400).json({ message: 'El identificador debe ser un entero positivo.' });
    return null;
  }
  return id;
}

router.get('/', async (req, res, next) => {
  try {
    const [rows] = await database.query(
      'SELECT ideditorial, nombre, pais, fecha_fundacion FROM editoriales ORDER BY ideditorial',
    );
    res.json(rows);
  } catch (error) {
    next(error);
  }
});

router.get('/:id', async (req, res, next) => {
  const id = getId(req, res);
  if (id === null) return;

  try {
    const [rows] = await database.execute(
      'SELECT ideditorial, nombre, pais, fecha_fundacion FROM editoriales WHERE ideditorial = ?',
      [id],
    );
    if (rows.length === 0) {
      res.status(404).json({ message: 'No se encontró la editorial.' });
      return;
    }
    res.json(rows[0]);
  } catch (error) {
    next(error);
  }
});

router.post('/', async (req, res, next) => {
  const { values, error: validationError } = getEditorialData(req.body);
  if (validationError) {
    res.status(400).json({ message: validationError });
    return;
  }

  try {
    const [result] = await database.execute(
      'INSERT INTO editoriales (nombre, pais, fecha_fundacion) VALUES (?, ?, ?)',
      values,
    );
    res.status(201).json({
      ideditorial: result.insertId,
      nombre: values[0],
      pais: values[1],
      fecha_fundacion: values[2],
    });
  } catch (error) {
    next(error);
  }
});

router.put('/:id', async (req, res, next) => {
  const id = getId(req, res);
  if (id === null) return;
  const { values, error: validationError } = getEditorialData(req.body);
  if (validationError) {
    res.status(400).json({ message: validationError });
    return;
  }

  try {
    const [result] = await database.execute(
      'UPDATE editoriales SET nombre = ?, pais = ?, fecha_fundacion = ? WHERE ideditorial = ?',
      [...values, id],
    );
    if (result.affectedRows === 0) {
      const [rows] = await database.execute(
        'SELECT ideditorial FROM editoriales WHERE ideditorial = ?',
        [id],
      );
      if (rows.length === 0) {
        res.status(404).json({ message: 'No se encontró la editorial.' });
        return;
      }
    }
    res.json({
      ideditorial: id,
      nombre: values[0],
      pais: values[1],
      fecha_fundacion: values[2],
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
      'DELETE FROM editoriales WHERE ideditorial = ?',
      [id],
    );
    if (result.affectedRows === 0) {
      res.status(404).json({ message: 'No se encontró la editorial.' });
      return;
    }
    res.json({ message: 'Editorial eliminada correctamente.' });
  } catch (error) {
    next(error);
  }
});

module.exports = router;
