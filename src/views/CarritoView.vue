<template>
  <div>
    <h1 class="text-xl font-bold mb-4">Carrito</h1>
    <div v-if="carrito.length">
      <table class="w-full bg-white rounded">
        <thead><tr><th class="text-left p-2">Producto</th><th class="p-2">Cantidad</th><th class="p-2">Precio</th><th class="p-2">Acción</th></tr></thead>
        <tbody>
          <tr v-for="i in carrito" :key="i.id">
            <td class="p-2">{{ i.nombre }}</td>
            <td class="p-2">{{ i.cantidad }}</td>
            <td class="p-2">${{ i.precio * i.cantidad }}</td>
            <td class="p-2"><button @click="eliminar(i.id)" class="px-2 py-1 border rounded">Eliminar</button></td>
          </tr>
        </tbody>
      </table>
      <div class="mt-4">
        <p>Total artículos: {{ totalArticulos }}</p>
        <p class="font-bold text-lg">Total a pagar: ${{ totalPrecio }}</p>
        <div class="mt-3">
          <button @click="vaciar" class="px-3 py-2 bg-red-600 text-white rounded">Vaciar carrito</button>
        </div>
      </div>
    </div>
    <div v-else>
      <p>El carrito está vacío.</p>
    </div>
  </div>
</template>

<script setup>
import { useCarritoStore } from '../stores/useCarritoStore'
import { storeToRefs } from 'pinia'

const carritoStore = useCarritoStore()
const { carrito, totalArticulos, totalPrecio } = storeToRefs(carritoStore)

function eliminar(id) {
  carritoStore.eliminarDelCarrito(id)
}

function vaciar() {
  if (confirm('Vaciar carrito?')) carritoStore.vaciarCarrito()
}
</script>
