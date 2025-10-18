<template>
  <div class="contenedor">
    <h2>Gestión de Alumnos</h2>

    <form @submit.prevent="agregarAlumno" class="form-inline">
      <input v-model="nuevo.nombre" placeholder="Nombre" required />
      <input v-model="nuevo.apellido" placeholder="Apellido" />
      <input v-model="nuevo.grado" placeholder="Grado (ej. 3A)" />
      <input v-model="nuevo.correoPadre" placeholder="Correo padre" />
      <button type="submit">Agregar</button>
    </form>

    <table class="tabla">
      <thead><tr><th>Nombre</th><th>Grado</th><th>Padre</th><th>Acciones</th></tr></thead>
      <tbody>
        <tr v-for="e in estudiantes" :key="e._id">
          <td>{{ e.nombre }} {{ e.apellido }}</td>
          <td>{{ e.grado }}</td>
          <td>{{ e.correoPadre }}</td>
          <td>
            <button @click="eliminar(e._id)">Eliminar</button>
          </td>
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
const nuevo = ref({ nombre: '', apellido: '', grado: '', correoPadre: '' })

async function cargar() {
  const res = await axios.get(`${API}/api/estudiantes`)
  estudiantes.value = res.data
}

async function agregarAlumno() {
  await axios.post(`${API}/api/estudiantes`, nuevo.value)
  nuevo.value = { nombre: '', apellido: '', grado: '', correoPadre: '' }
  // el backend emitirá un evento y la función 'cargar' se ejecutará al recibirlo
}

async function eliminar(id) {
  if (!confirm('Eliminar estudiante?')) return
  await axios.delete(`${API}/api/estudiantes/${id}`)
}

onMounted(() => {
  cargar()
  socket.on('estudiante:nuevo', cargar)
  socket.on('estudiante:eliminado', cargar)
  socket.on('estudiante:actualizado', cargar)
})
</script>

<style scoped>
.contenedor { max-width: 900px; margin: auto; }
.form-inline input { margin-right: 8px; padding:6px }
.form-inline button { padding:6px 12px }
.tabla { width:100%; border-collapse: collapse; margin-top:16px }
.tabla th, .tabla td { border: 1px solid #2b3a4b; padding:8px }
</style>
