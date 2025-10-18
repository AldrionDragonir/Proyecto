<template>
  <div class="formulario">
    <h3>➕ Registrar Alumno</h3>
    <form @submit.prevent="guardarAlumno">
      <label>Nombre:</label>
      <input v-model="nuevoAlumno.nombre" required />

      <label>Edad:</label>
      <input v-model.number="nuevoAlumno.edad" type="number" required />

      <label>Grado:</label>
      <input v-model="nuevoAlumno.grado" required />

      <button type="submit">Guardar</button>
    </form>
  </div>
</template>

<script setup>
import axios from 'axios'
import { ref } from 'vue'

const nuevoAlumno = ref({
  nombre: '',
  edad: null,
  grado: ''
})

async function guardarAlumno() {
  try {
    await axios.post('http://localhost:4000/api/estudiantes', nuevoAlumno.value)
    alert('Alumno registrado correctamente')
    nuevoAlumno.value = { nombre: '', edad: null, grado: '' }
  } catch (error) {
    console.error(error)
    alert('Error al registrar el alumno')
  }
}
</script>

<style scoped>
.formulario {
  background: #f9f9f9;
  padding: 20px;
  border-radius: 12px;
  box-shadow: 0 2px 5px rgba(0,0,0,0.2);
  width: 300px;
  margin: 20px auto;
}
label {
  display: block;
  margin-top: 10px;
}
input {
  width: 100%;
  padding: 6px;
  margin-top: 5px;
  border-radius: 8px;
  border: 1px solid #ccc;
}
button {
  margin-top: 15px;
  width: 100%;
  background: #4caf50;
  color: #fff;
  border: none;
  padding: 8px;
  border-radius: 8px;
  cursor: pointer;
}
button:hover {
  background: #45a049;
}
</style>
