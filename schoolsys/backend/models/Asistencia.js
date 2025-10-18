const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const AsistenciaSchema = new Schema({
  estudiante: { type: Schema.Types.ObjectId, ref: 'Estudiante', required: true },
  fecha: { type: Date, required: true },
  estado: { type: String, enum: ['presente', 'ausente', 'tarde'], required: true },
  observacion: { type: String }
});

module.exports = mongoose.model('Asistencia', AsistenciaSchema);
