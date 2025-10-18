<template>
  <div class="tabla">
    <h3>🗓️ Registro de Asistencia</h3>
    <table>
      <thead>
        <tr>
          <th>Alumno</th>
          <th>Fecha</th>
          <th>Estado</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="registro in asistencias" :key="registro._id">
          <td>{{ registro.alumnoNombre }}</td>
          <td>{{ registro.fecha }}</td>
          <td :class="registro.estado">{{ registro.estado }}</td>
        </tr>
      </tbody>
    </table>
  </div>
</template>

<script setup>
import axios from 'axios'
import { ref, onMounted } from 'vue'

const asistencias = ref([])

async function cargarAsistencias() {
  const res = await axios.get('http://localhost:4000/api/asistencias')
  asistencias.value = res.data
}

onMounted(cargarAsistencias)
</script>

<style scoped>
.tabla {
  background: #fff;
  padding: 20px;
  border-radius: 12px;
  margin: 20px auto;
  width: 600px;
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
  background: #2196f3;
  color: white;
}
.presente {
  color: #4caf50;
}
.ausente {
  color: #f44336;
}
.tarde {
  color: #ff9800;
}
</style>
