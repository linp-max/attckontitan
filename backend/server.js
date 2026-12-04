require('dotenv').config();

const cors = require('cors');
const express = require('express');
const editorialRoutes = require('./routes/editoriales');
const publicationRoutes = require('./routes/publicaciones');

const app = express();
const port = Number(process.env.PORT) || 3001;

app.use(cors());
app.use(express.json());
app.use('/editoriales', editorialRoutes);
app.use('/publicaciones', publicationRoutes);

app.get('/health', async (req, res) => {
  try {
    await require('./config/db').promise().query('SELECT 1');
    res.json({ status: 'ok', database: 'connected' });
  } catch (error) {
    console.error('Error en la comprobación de salud:', error);
    res.status(503).json({ status: 'error', database: 'disconnected' });
  }
});

app.use((req, res) => {
  res.status(404).json({ message: 'Ruta no encontrada.' });
});

app.use((error, req, res, next) => {
  console.error('Error en la API:', error);
  res.status(500).json({ message: 'Error interno del servidor.' });
});

app.listen(port, () => {
  console.log(`Servidor escuchando en el puerto ${port}`);
});
