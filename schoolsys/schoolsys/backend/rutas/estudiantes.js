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

  router.get('/:id', async (req, res) => {
    const e = await Estudiante.findById(req.params.id);
    res.json(e);
  });

  router.put('/:id', async (req, res) => {
    const actualizado = await Estudiante.findByIdAndUpdate(req.params.id, req.body, { new: true });
    io.emit('estudiante:actualizado', actualizado);
    res.json(actualizado);
  });

  router.delete('/:id', async (req, res) => {
    await Estudiante.findByIdAndDelete(req.params.id);
    io.emit('estudiante:eliminado', { id: req.params.id });
    res.json({ ok: true });
  });

  return router;
};

