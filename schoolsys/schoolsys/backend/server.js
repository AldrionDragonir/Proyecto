require('dotenv').config();
const express = require('express');
const http = require('http');
const cors = require('cors');
const mongoose = require('mongoose');
const { Server } = require('socket.io');

const rutasEstudiantes = require('./rutas/estudiantes');
const rutasNotas = require('./rutas/notas');
const rutasAsistencias = require('./rutas/asistencias');

const app = express();
const server = http.createServer(app);
const io = new Server(server, { cors: { origin: '*' } });

app.use(cors());
app.use(express.json());

// Conectar a MongoDB
mongoose.connect(process.env.MONGO_URI, { useNewUrlParser: true, useUnifiedTopology: true })
  .then(() => console.log('✅ Conectado a MongoDB'))
  .catch(err => console.error('Error MongoDB:', err));

// Rutas (pasamos io para emitir eventos)
app.use('/api/estudiantes', rutasEstudiantes(io));
app.use('/api/notas', rutasNotas(io));
app.use('/api/asistencias', rutasAsistencias(io));

// Endpoint de dashboard simple (agrega más según necesites)
app.get('/api/dashboard', async (req, res) => {
  try {
    const Estudiante = require('./models/Estudiante');
    const Nota = require('./models/Nota');
    const Asistencia = require('./models/Asistencia');

    const alumnos = await Estudiante.countDocuments();
    // promedio general (simple)
    const proms = await Nota.aggregate([
      { $group: { _id: null, promedio: { $avg: "$valor" } } }
    ]);
    const promedio = (proms[0] && proms[0].promedio) ? proms[0].promedio : 0;

    const asistenciaResumen = await Asistencia.aggregate([
      { $group: { _id: '$estado', total: { $sum: 1 } } }
    ]);
    const asistencias = { presente: 0, ausente: 0, tarde: 0 };
    asistenciaResumen.forEach(r => { asistencias[r._id] = r.total; });

    res.json({
      alumnos,
      promedio,
      asistencias: asistencias.presente || 0,
      faltas: asistencias.ausente || 0,
      tarde: asistencias.tarde || 0
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.get('/', (req, res) => res.send('API SchoolSys funcionando'));

io.on('connection', socket => {
  console.log('🔌 Cliente conectado', socket.id);
  socket.on('disconnect', () => console.log('❌ Cliente desconectado', socket.id));
});

const PORT = process.env.PORT || 4000;
server.listen(PORT, () => console.log(`🚀 Servidor en http://localhost:${PORT}`));
