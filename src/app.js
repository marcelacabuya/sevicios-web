const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const authRoutes = require('./routes/auth');

const app = express();
app.use(express.json());
app.use(cors());

// Conexión a MongoDB (corregida sin opciones obsoletas)
mongoose.connect('mongodb://localhost:27017/serviciosWeb')
  .then(() => console.log('MongoDB conectado'))
  .catch(err => console.error(err));

// Rutas
app.use('/api/auth', authRoutes);

// Servidor
app.listen(3000, () => console.log('Servidor corriendo en http://localhost:3000'));