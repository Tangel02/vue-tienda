<template>
  <div>
    <h1 class="text-xl font-bold mb-4">Crear Producto</h1>
    <form @submit.prevent="crear">
      <div class="mb-2">
        <label>Nombre</label>
        <input v-model="form.nombre" required class="w-full border rounded p-2" />
      </div>
      <div class="mb-2">
        <label>Descripción</label>
        <input v-model="form.descripcion" class="w-full border rounded p-2" />
      </div>
      <div class="mb-2">
        <label>Precio</label>
        <input type="number" v-model.number="form.precio" required class="w-full border rounded p-2" />
      </div>
      <div class="mb-2">
        <label>Stock</label>
        <input type="number" v-model.number="form.stock" required class="w-full border rounded p-2" />
      </div>
      <button class="px-4 py-2 bg-blue-600 text-white rounded">Crear</button>
    </form>
  </div>
</template>

<script setup>
import { reactive } from 'vue'
import { useProductoStore } from '../stores/useProductoStore'
import { useRouter } from 'vue-router'

const productoStore = useProductoStore()
const router = useRouter()

const form = reactive({ nombre: '', descripcion: '', precio: 0, stock: 0 })

function crear() {
  productoStore.crearProducto({ nombre: form.nombre, descripcion: form.descripcion, precio: form.precio, stock: form.stock })
  router.push({ name: 'productos' })
}
</script>
