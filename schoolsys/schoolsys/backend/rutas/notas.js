const express = require('express');
const Nota = require('../models/Nota');
const Estudiante = require('../models/Estudiante');

module.exports = (io) => {
  const router = express.Router();

  router.get('/', async (req, res) => {
    const notas = await Nota.find().populate('estudiante').sort({ fecha: -1 });
    const mapa = notas.map(n => ({
      _id: n._id,
      estudianteId: n.estudiante ? n.estudiante._id : null,
      alumnoNombre: n.estudiante ? `${n.estudiante.nombre} ${n.estudiante.apellido || ''}`.trim() : 'N/A',
      materia: n.materia,
      valor: n.valor,
      fecha: n.fecha
    }));
    res.json(mapa);
  });

  router.post('/', async (req, res) => {
    const nueva = new Nota(req.body);
    await nueva.save();
    await nueva.populate('estudiante');
    io.emit('nota:nueva', nueva);
    res.status(201).json(nueva);
  });

  // endpoint promedio por materia simple
  router.get('/promedio', async (req, res) => {
    const agrupado = await Nota.aggregate([
      { $group: { _id: '$materia', promedio: { $avg: '$valor' } } },
      { $sort: { _id: 1 } }
    ]);
    const materias = agrupado.map(a => a._id);
    const promedios = agrupado.map(a => Number(a.promedio.toFixed(2)));
    res.json({ materias, promedios });
  });

  return router;
};
