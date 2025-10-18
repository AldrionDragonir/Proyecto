<template>
  <div class="contenedor">
    <h2>Reportes para Padres</h2>
    <p>Selecciona un alumno para ver su reporte.</p>

    <select v-model="alumnoSeleccionado" @change="cargarReporte">
      <option disabled value="">Seleccione alumno</option>
      <option v-for="a in estudiantes" :value="a._id" :key="a._id">{{ a.nombre }} {{ a.apellido }}</option>
    </select>

    <div v-if="reporte">
      <h3>Reporte de {{ reporte.alumnoNombre }}</h3>
      <p><strong>Notas:</strong></p>
      <ul>
        <li v-for="n in reporte.notas" :key="n._id">{{ n.materia }}: {{ n.valor }}</li>
      </ul>

      <p><strong>Asistencias recientes:</strong></p>
      <ul>
        <li v-for="a in reporte.asistencias" :key="a._id">{{ a.estado }} - {{ new Date(a.fecha).toLocaleString() }}</li>
      </ul>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import axios from 'axios'

const API = import.meta.env.VITE_API_URL || 'http://localhost:4000'
const estudiantes = ref([])
const alumnoSeleccionado = ref('')
const reporte = ref(null)

async function cargar() {
  const res = await axios.get(`${API}/api/estudiantes`)
  estudiantes.value = res.data
}

async function cargarReporte() {
  if (!alumnoSeleccionado.value) return
  const [notasRes, asRes, estRes] = await Promise.all([
    axios.get(`${API}/api/notas`),
    axios.get(`${API}/api/asistencias/estudiante/${alumnoSeleccionado.value}`),
    axios.get(`${API}/api/estudiantes/${alumnoSeleccionado.value}`)
  ])
  const notasAlumno = notasRes.data.filter(n => n.estudianteId === alumnoSeleccionado.value)
  const asistenciasAlumno = asRes.data
  const est = estRes.data
  reporte.value = {
    alumnoNombre: `${est.nombre} ${est.apellido || ''}`.trim(),
    notas: notasAlumno,
    asistencias: asistenciasAlumno
  }
}

onMounted(cargar)
</script>

<style scoped>
.contenedor { max-width: 900px; margin: auto; }
select { padding:6px; margin-bottom:12px }
</style>
