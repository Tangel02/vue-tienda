<template>
  <div v-if="producto">
    <h1 class="text-xl font-bold mb-4">Editar Producto</h1>
    <form @submit.prevent="guardar">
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
      <button class="px-4 py-2 bg-green-600 text-white rounded">Guardar</button>
    </form>
  </div>
  <div v-else>
    <p>Producto no encontrado.</p>
  </div>
</template>

<script setup>
import { reactive, toRefs } from 'vue'
import { useProductoStore } from '../stores/useProductoStore'
import { useRouter, useRoute } from 'vue-router'
import { onMounted } from 'vue'

const productoStore = useProductoStore()
const route = useRoute()
const router = useRouter()
const id = route.params.id

let producto = productoStore.obtenerProductoPorId(id)

const form = reactive({
  nombre: producto ? producto.nombre : '',
  descripcion: producto ? producto.descripcion : '',
  precio: producto ? producto.precio : 0,
  stock: producto ? producto.stock : 0
})

function guardar() {
  productoStore.actualizarProducto(id, { nombre: form.nombre, descripcion: form.descripcion, precio: form.precio, stock: form.stock })
  router.push({ name: 'productos' })
}
</script>
