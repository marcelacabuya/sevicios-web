const mongoose = require('mongoose');

// Definición del esquema de usuario
const UserSchema = new mongoose.Schema({
  username: { type: String, required: true, unique: true },
  password: { type: String, required: true }
});

// Exportamos el modelo para usarlo en otras partes del proyecto
module.exports = mongoose.model('User', UserSchema);