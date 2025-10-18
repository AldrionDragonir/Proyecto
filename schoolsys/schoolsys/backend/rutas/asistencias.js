const express = require('express');
const Asistencia = require('../models/Asistencia');
const Estudiante = require('../models/Estudiante');

module.exports = (io) => {
  const router = express.Router();

  router.get('/', async (req, res) => {
    const list = await Asistencia.find().populate('estudiante').sort({ fecha: -1 });
    const mapa = list.map(a => ({
      _id: a._id,
      estudianteId: a.estudiante ? a.estudiante._id : null,
      alumnoNombre: a.estudiante ? `${a.estudiante.nombre} ${a.estudiante.apellido || ''}`.trim() : 'N/A',
      fecha: a.fecha,
      estado: a.estado,
      observacion: a.observacion
    }));
    res.json(mapa);
  });

  router.get('/estudiante/:id', async (req, res) => {
    const lista = await Asistencia.find({ estudiante: req.params.id }).sort({ fecha: -1 });
    res.json(lista);
  });

  router.post('/', async (req, res) => {
    const nueva = new Asistencia(req.body);
    await nueva.save();
    await nueva.populate('estudiante');
    io.emit('asistencia:nueva', nueva);
    res.status(201).json(nueva);
  });

  // Resumen para dashboard
  router.get('/resumen', async (req, res) => {
    const resumen = await Asistencia.aggregate([
      { $group: { _id: '$estado', total: { $sum: 1 } } }
    ]);
    const datos = { presente: 0, ausente: 0, tarde: 0 };
    resumen.forEach(r => { datos[r._id] = r.total; });
    res.json(datos);
  });

  return router;
};
