<template>
  <div class="contenedor">
    <h2>Registro de Notas</h2>

    <form @submit.prevent="agregarNota" class="form-inline">
      <select v-model="nueva.estudiante" required>
        <option disabled value="">Seleccione alumno</option>
        <option v-for="a in estudiantes" :value="a._id" :key="a._id">{{ a.nombre }} {{ a.apellido }}</option>
      </select>
      <input v-model="nueva.materia" placeholder="Materia" required />
      <input type="number" step="0.1" v-model.number="nueva.valor" placeholder="Nota" required min="0" max="5" />
      <button type="submit">Guardar</button>
    </form>

    <h3>Notas recientes</h3>
    <table class="tabla">
      <thead><tr><th>Alumno</th><th>Materia</th><th>Nota</th><th>Fecha</th></tr></thead>
      <tbody>
        <tr v-for="n in notas" :key="n._id">
          <td>{{ n.alumnoNombre }}</td>
          <td>{{ n.materia }}</td>
          <td>{{ n.valor }}</td>
          <td>{{ new Date(n.fecha).toLocaleString() }}</td>
        </tr>
      </tbody>
    </table>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import axios from 'axios'
import { io } from 'socket.io-client'

const API = import.meta.env.VITE_API_URL || 'http://localhost:4000'
const socket = io(API)

const estudiantes = ref([])
const notas = ref([])
const nueva = ref({ estudiante: '', materia: '', valor: null })

async function cargar() {
  const resA = await axios.get(`${API}/api/estudiantes`)
  estudiantes.value = resA.data
  const resN = await axios.get(`${API}/api/notas`)
  notas.value = resN.data
}

async function agregarNota() {
  await axios.post(`${API}/api/notas`, { estudiante: nueva.value.estudiante, materia: nueva.value.materia, valor: nueva.value.valor })
  nueva.value = { estudiante: '', materia: '', valor: null }
}

onMounted(() => {
  cargar()
  socket.on('nota:nueva', cargar)
})
</script>

<style scoped>
.contenedor { max-width: 900px; margin: auto; }
.form-inline select, .form-inline input { margin-right: 8px; padding:6px }
.tabla { width:100%; border-collapse: collapse; margin-top:16px }
.tabla th, .tabla td { border: 1px solid #2b3a4b; padding:8px }
</style>
