const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const NotaSchema = new Schema({
  estudiante: { type: Schema.Types.ObjectId, ref: 'Estudiante', required: true },
  materia: { type: String, required: true },
  valor: { type: Number, required: true },
  fecha: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Nota', NotaSchema);
