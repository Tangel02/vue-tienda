<template>
  <nav class="bg-white shadow mb-6">
    <div class="container flex items-center justify-between py-3">
      <div class="flex items-center space-x-4">
        <router-link to="/" class="text-xl font-bold">Vue Tienda</router-link>
        <router-link to="/productos" class="text-sm">Productos</router-link>
        <router-link to="/productos/crear" class="text-sm">Crear</router-link>
      </div>
      <div>
        <router-link to="/carrito" class="px-3 py-2 rounded bg-blue-500 text-white">
          Carrito
        </router-link>
      </div>
    </div>
  </nav>
</template>
