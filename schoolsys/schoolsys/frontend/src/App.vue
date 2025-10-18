<template>
  <div id="app">
    <header class="app-header">
      <h1>SchoolSys</h1>
      <nav>
        <router-link to="/dashboard">Dashboard</router-link> |
        <router-link to="/alumnos">Alumnos</router-link> |
        <router-link to="/notas">Notas</router-link> |
        <router-link to="/asistencia">Asistencia</router-link> |
        <router-link to="/reporte">Reportes</router-link>
      </nav>
    </header>
    <main class="app-main">
      <router-view />
    </main>
  </div>
</template>

<style>
body { margin: 0; font-family: Arial, Helvetica, sans-serif; background: #0f1720; color: #e6eef8; }
.app-header { padding: 16px; background: #0b1220; display:flex; align-items:center; justify-content:space-between; }
.app-header h1 { margin: 0; color: #7dd3fc; }
.app-header nav a { color: #cbd5e1; margin-left: 10px; text-decoration:none; }
.app-main { padding: 24px; }
</style>
