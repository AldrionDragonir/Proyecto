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
const servidor = http.createServer(app);
const io = new Server(servidor, { cors: { origin: '*' } });

app.use(cors());
app.use(express.json());

// Conexión a MongoDB
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log('✅ Conectado a MongoDB'))
  .catch(err => console.error('Error MongoDB:', err));

// Rutas
app.use('/api/estudiantes', rutasEstudiantes(io));
app.use('/api/notas', rutasNotas(io));
app.use('/api/asistencias', rutasAsistencias(io));

app.get('/', (req, res) => res.send('API SchoolSys funcionando correctamente'));

// Eventos de Socket
io.on('connection', (socket) => {
  console.log('🔌 Cliente conectado:', socket.id);
  socket.on('disconnect', () => console.log('❌ Cliente desconectado:', socket.id));
});

const PORT = process.env.PORT || 4000;
servidor.listen(PORT, () => console.log(`🚀 Servidor activo en el puerto ${PORT}`));
