import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'
import ProductosView from '../views/ProductosView.vue'
import CrearProducto from '../views/CrearProducto.vue'
import EditarProducto from '../views/EditarProducto.vue'
import CarritoView from '../views/CarritoView.vue'

const routes = [
  { path: '/', name: 'home', component: HomeView },
  { path: '/productos', name: 'productos', component: ProductosView },
  { path: '/productos/crear', name: 'crear-producto', component: CrearProducto },
  { path: '/productos/:id', name: 'editar-producto', component: EditarProducto, props: true },
  { path: '/carrito', name: 'carrito', component: CarritoView }
]

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes
})

export default router
