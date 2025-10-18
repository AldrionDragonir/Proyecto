<template>
  <div class="tabla">
    <h3>📘 Notas de los Alumnos</h3>
    <table>
      <thead>
        <tr>
          <th>Alumno</th>
          <th>Materia</th>
          <th>Nota</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="nota in notas" :key="nota._id">
          <td>{{ nota.alumnoNombre }}</td>
          <td>{{ nota.materia }}</td>
          <td>{{ nota.valor }}</td>
        </tr>
      </tbody>
    </table>
  </div>
</template>

<script setup>
import axios from 'axios'
import { ref, onMounted } from 'vue'

const notas = ref([])

async function cargarNotas() {
  const res = await axios.get('http://localhost:4000/api/notas')
  notas.value = res.data
}

onMounted(cargarNotas)
</script>

<style scoped>
.tabla {
  background: #fff;
  padding: 20px;
  border-radius: 12px;
  margin: 20px auto;
  width: 500px;
  box-shadow: 0 0 10px rgba(0,0,0,0.2);
}
table {
  width: 100%;
  border-collapse: collapse;
}
th, td {
  border: 1px solid #ddd;
  text-align: center;
  padding: 8px;
}
th {
  background: #4caf50;
  color: #fff;
}
</style>
