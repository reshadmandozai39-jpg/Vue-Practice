<template>
  <nav class="navbar">
    <div class="logo">VueApp</div>
    <div class="nav-links">
      <router-link to="/" class="link">Home</router-link>
      <router-link to="/about" class="link">Über uns</router-link>
    </div>
  </nav>
</template>

<style scoped>
.navbar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  background-color: #35495e;
  padding: 0 2rem;
  height: 70px;
  box-shadow: 0 2px 5px rgba(0,0,0,0.1);
}

.logo {
  color: #42b883;
  font-size: 1.5rem;
  font-weight: bold;
}

.nav-links .link {
  color: #ffffff;
  text-decoration: none;
  margin-left: 1.5rem;
  font-weight: 500;
}

/* Automatische Vue-Klasse für den aktiven Link */
.nav-links .router-link-exact-active {
  color: #42b883;
  border-bottom: 2px solid #42b883;
  padding-bottom: 5px;
}
</style>