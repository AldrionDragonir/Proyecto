const express = require('express');
const Estudiante = require('../models/Estudiante');

module.exports = (io) => {
  const router = express.Router();

  router.get('/', async (req, res) => {
    const lista = await Estudiante.find().sort({ creadoEn: -1 });
    res.json(lista);
  });

  router.post('/', async (req, res) => {
    const nuevo = new Estudiante(req.body);
    await nuevo.save();
    io.emit('estudiante:nuevo', nuevo);
    res.status(201).json(nuevo);
  });

  router.delete('/:id', async (req, res) => {
    await Estudiante.findByIdAndDelete(req.params.id);
    io.emit('estudiante:eliminado', { id: req.params.id });
    res.json({ ok: true });
  });

  return router;
};
