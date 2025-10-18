<template>
  <div class="lista">
    <h3>👨‍🎓 Lista de Alumnos</h3>
    <ul>
      <li v-for="alumno in alumnos" :key="alumno._id">
        {{ alumno.nombre }} - {{ alumno.grado }} ({{ alumno.edad }} años)
      </li>
    </ul>
  </div>
</template>

<script setup>
import axios from 'axios'
import { ref, onMounted } from 'vue'

const alumnos = ref([])

async function cargarAlumnos() {
  const res = await axios.get('http://localhost:4000/api/estudiantes')
  alumnos.value = res.data
}

onMounted(cargarAlumnos)
</script>

<style scoped>
.lista {
  background: #fff;
  padding: 20px;
  border-radius: 12px;
  width: 400px;
  margin: 20px auto;
  box-shadow: 0 0 8px rgba(0,0,0,0.2);
}
ul {
  list-style: none;
  padding: 0;
}
li {
  padding: 8px;
  border-bottom: 1px solid #ddd;
}
</style>
