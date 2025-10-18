const express = require('express');
const Nota = require('../models/Nota');

module.exports = (io) => {
  const router = express.Router();

  router.get('/estudiante/:id', async (req, res) => {
    const notas = await Nota.find({ estudiante: req.params.id }).sort({ fecha: -1 });
    res.json(notas);
  });

  router.post('/', async (req, res) => {
    const nueva = new Nota(req.body);
    await nueva.save();
    io.emit('nota:nueva', nueva);
    res.status(201).json(nueva);
  });

  return router;
};
