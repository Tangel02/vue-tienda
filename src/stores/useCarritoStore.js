import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

export const useCarritoStore = defineStore('carrito', () => {
  const carrito = ref([]) // each item: { id, nombre, precio, cantidad }

  function agregarAlCarrito(producto) {
    const item = carrito.value.find(i => i.id === producto.id)
    if (item) {
      item.cantidad += 1
    } else {
      carrito.value.push({ id: producto.id, nombre: producto.nombre, precio: producto.precio, cantidad: 1 })
    }
  }

  function eliminarDelCarrito(id) {
    carrito.value = carrito.value.filter(i => i.id !== id)
  }

  function vaciarCarrito() {
    carrito.value = []
  }

  const totalArticulos = computed(() => carrito.value.reduce((s, i) => s + i.cantidad, 0))
  const totalPrecio = computed(() => carrito.value.reduce((s, i) => s + i.precio * i.cantidad, 0))

  return { carrito, agregarAlCarrito, eliminarDelCarrito, vaciarCarrito, totalArticulos, totalPrecio }
})
