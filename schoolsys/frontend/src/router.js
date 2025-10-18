import { createRouter, createWebHistory } from 'vue-router';
import AlumnosVista from './vistas/AlumnosVista.vue';
import NotasVista from './vistas/NotasVista.vue';
import AsistenciaVista from './vistas/AsistenciaVista.vue';
import ReportePadresVista from './vistas/ReportePadresVista.vue';
import DashboardVista from './vistas/DashboardVista.vue';

const rutas = [
  { path: '/', redirect: '/dashboard' },
  { path: '/alumnos', component: AlumnosVista },
  { path: '/notas', component: NotasVista },
  { path: '/asistencia', component: AsistenciaVista },
  { path: '/reporte', component: ReportePadresVista },
  { path: '/dashboard', component: DashboardVista }
];

export default createRouter({
  history: createWebHistory(),
  routes: rutas
});
