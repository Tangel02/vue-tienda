<template>
  <div>
    <h1 class="text-xl font-bold mb-4">Productos</h1>
    <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
      <ProductCard
        v-for="p in productos"
        :key="p.id"
        :producto="p"
        @editar="irEditar"
        @eliminar="confirmEliminar"
        @agregar="agregarCarrito"
      />
    </div>
  </div>
</template>

<script setup>
import { useProductoStore } from '../stores/useProductoStore'
import { useCarritoStore } from '../stores/useCarritoStore'
import { storeToRefs } from 'pinia'
import { useRouter } from 'vue-router'
import ProductCard from '../components/ProductCard.vue'

const productoStore = useProductoStore()
const carritoStore = useCarritoStore()
const { productos } = storeToRefs(productoStore)
const router = useRouter()

function irEditar(id) {
  router.push({ name: 'editar-producto', params: { id } })
}

function confirmEliminar(id) {
  if (confirm('¿Eliminar este producto?')) {
    productoStore.eliminarProducto(id)
  }
}

function agregarCarrito(producto) {
  carritoStore.agregarAlCarrito(producto)
  alert('Producto agregado al carrito')
}
</script>
