<template>
  <div>
    <h2>Gestión de Alumnos</h2>
    <FormularioAlumno @guardado="obtener" />
    <ListaAlumnos :alumnos="alumnos" @actualizado="obtener" />
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import axios from 'axios';
import { io } from 'socket.io-client';
import FormularioAlumno from '../componentes/FormularioAlumno.vue';
import ListaAlumnos from '../componentes/ListaAlumnos.vue';

const API = 'http://localhost:4000';
const socket = io(API);
const alumnos = ref([]);

async function obtener() {
  const res = await axios.get(`${API}/api/estudiantes`);
  alumnos.value = res.data;
}

onMounted(() => {
  obtener();
  socket.on('estudiante:nuevo', obtener);
  socket.on('estudiante:eliminado', obtener);
});
</script>
