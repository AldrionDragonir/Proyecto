const express = require('express');
const Asistencia = require('../models/Asistencia');

module.exports = (io) => {
  const router = express.Router();

  router.get('/estudiante/:id', async (req, res) => {
    const lista = await Asistencia.find({ estudiante: req.params.id }).sort({ fecha: -1 });
    res.json(lista);
  });

  router.post('/', async (req, res) => {
    const nueva = new Asistencia(req.body);
    await nueva.save();
    io.emit('asistencia:nueva', nueva);
    res.status(201).json(nueva);
  });

  // Endpoint resumen para el dashboard
  router.get('/resumen', async (req, res) => {
    const resumen = await Asistencia.aggregate([
      { $group: { _id: '$estado', total: { $sum: 1 } } }
    ]);
    const datos = { presente: 0, ausente: 0, tarde: 0 };
    resumen.forEach(r => datos[r._id] = r.total);
    res.json(datos);
  });

  return router;
};
