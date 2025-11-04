import { RouteRecordRaw } from 'vue-router'

const routes: Array<RouteRecordRaw> = [
  {
    path: '/',
    name: 'home',
    component: () => import('../views/HomeView.vue'),
  },
  {
    path: '/ajustes-perfil',
    name: 'profile-settings',
    component: () => import('../views/ProfileSettings.vue'),
  },
]

export default routes
