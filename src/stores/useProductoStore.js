import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import { v4 as uuidv4 } from 'uuid'

export const useProductoStore = defineStore('producto', () => {
  const productos = ref([
    // 20 productos electronicos
    { id: 'p1', nombre: 'Smartphone X1', descripcion: 'Teléfono inteligente 6.5\"', precio: 999, stock: 10 },
    { id: 'p2', nombre: 'Laptop Pro 15', descripcion: 'Laptop 16GB RAM, 512GB SSD', precio: 1499, stock: 5 },
    { id: 'p3', nombre: 'Auriculares NoiseCancel', descripcion: 'Cancelación de ruido', precio: 199, stock: 25 },
    { id: 'p4', nombre: 'Smartwatch S3', descripcion: 'Monitor de ritmo cardiaco', precio: 249, stock: 15 },
    { id: 'p5', nombre: 'Tablet 10"', descripcion: 'Tablet 10 pulgadas 64GB', precio: 399, stock: 12 },
    { id: 'p6', nombre: 'Cámara Action 4K', descripcion: 'Cámara deportiva 4K', precio: 299, stock: 8 },
    { id: 'p7', nombre: 'Altavoz Bluetooth', descripcion: 'Portátil, resistente al agua', precio: 129, stock: 30 },
    { id: 'p8', nombre: 'SSD 1TB', descripcion: 'Almacenamiento NVMe 1TB', precio: 159, stock: 20 },
    { id: 'p9', nombre: 'Disco duro 2TB', descripcion: 'HDD 7200RPM', precio: 89, stock: 18 },
    { id: 'p10', nombre: 'Router WiFi 6', descripcion: 'Router de alto rendimiento', precio: 199, stock: 9 },
    { id: 'p11', nombre: 'Teclado Mecánico', descripcion: 'Switches azules RGB', precio: 89, stock: 22 },
    { id: 'p12', nombre: 'Mouse Inalámbrico', descripcion: 'Ergonómico, batería larga', precio: 49, stock: 40 },
    { id: 'p13', nombre: 'Monitor 27" 144Hz', descripcion: '144Hz, 1ms', precio: 329, stock: 7 },
    { id: 'p14', nombre: 'Microfono USB', descripcion: 'Perfecto para streaming', precio: 119, stock: 16 },
    { id: 'p15', nombre: 'Webcam 1080p', descripcion: 'Autofocus, micrófono integrado', precio: 69, stock: 25 },
    { id: 'p16', nombre: 'Cargador Rápido 65W', descripcion: 'USB-C PD', precio: 39, stock: 50 },
    { id: 'p17', nombre: 'Powerbank 20000mAh', descripcion: 'Carga rápida', precio: 59, stock: 35 },
    { id: 'p18', nombre: 'Tarjeta de sonido USB', descripcion: 'Audio profesional', precio: 79, stock: 11 },
    { id: 'p19', nombre: 'Soporte Laptop', descripcion: 'Ajustable y portátil', precio: 29, stock: 28 },
    { id: 'p20', nombre: 'Cable HDMI 2.1', descripcion: 'Alta velocidad 2m', precio: 19, stock: 60 }
  ])

  function crearProducto(producto) {
    const nuevo = { ...producto, id: 'p' + (productos.value.length + 1) }
    productos.value.push(nuevo)
  }

  function actualizarProducto(id, datos) {
    const idx = productos.value.findIndex(p => p.id === id)
    if (idx !== -1) {
      productos.value[idx] = { ...productos.value[idx], ...datos }
    }
  }

  function eliminarProducto(id) {
    productos.value = productos.value.filter(p => p.id !== id)
  }

  function obtenerProductoPorId(id) {
    return productos.value.find(p => p.id === id)
  }

  return { productos, crearProducto, actualizarProducto, eliminarProducto, obtenerProductoPorId }
})
