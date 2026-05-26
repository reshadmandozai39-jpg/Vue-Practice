<script setup>
import { ref } from 'vue'

// JavaScript Logik (Reaktiver Zustand)
const klicks = ref(0)

function hochzaehlen() {
  klicks.value++
}
</script>

<template>
  <div class="container">
    <h1>Herzlich Willkommen!</h1>
    <p>Dies ist die Startseite deiner neuen Vue 3 App mit einer sauberen Ordnerstruktur.</p>
    
    <div class="demo-box">
      <h3>Interaktiver Vue-Test</h3>
      <p>Du hast den Button schon <strong>{{ klicks }}</strong> mal gedrückt.</p>
      <button @click="hochzaehlen">Klick mich!</button>
    </div>
  </div>
</template>

<style scoped>
.demo-box {
  background-color: white;
  padding: 1.5rem;
  border-radius: 8px;
  box-shadow: 0 4px 6px rgba(0,0,0,0.05);
  margin-top: 2rem;
  max-width: 400px;
}
h1 {
  color: #35495e;
}
</style>