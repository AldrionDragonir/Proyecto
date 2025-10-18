const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const EstudianteSchema = new Schema({
  nombre: { type: String, required: true },
  apellido: { type: String, required: true },
  grado: { type: String },
  correoPadre: { type: String },
  creadoEn: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Estudiante', EstudianteSchema);
