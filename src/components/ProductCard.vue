<template>
  <div class="border rounded p-4 bg-white flex flex-col">
    <h3 class="font-semibold text-lg">{{ producto.nombre }}</h3>
    <p class="text-sm text-gray-600">{{ producto.descripcion }}</p>
    <div class="mt-2 flex items-center justify-between">
      <div class="font-bold">${{ producto.precio }}</div>
      <div class="text-sm text-gray-500">Stock: {{ producto.stock }}</div>
    </div>
    <div class="mt-3 flex gap-2">
      <button @click="$emit('editar', producto.id)" class="px-2 py-1 border rounded">Editar</button>
      <button @click="$emit('eliminar', producto.id)" class="px-2 py-1 border rounded">Eliminar</button>
      <button @click="$emit('agregar', producto)" class="ml-auto px-3 py-1 bg-green-500 text-white rounded">Agregar</button>
    </div>
  </div>
</template>

<script setup>
defineProps({ producto: Object })
</script>
