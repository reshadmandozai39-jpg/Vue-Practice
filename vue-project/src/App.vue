<script setup>
import Navbar from './components/Navbar.vue'
</script>

<template>
  <div id="layout">
    <Navbar />
    
    <main>
      <router-view />
    </main>
  </div>
</template>

<style>
/* Basis-Layout Styles */
main {
  min-height: calc(100vh - 70px);
}
</style>