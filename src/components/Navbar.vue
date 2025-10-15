<template>
  <nav class="navbar">
    <div class="nav-container">
      <h1 class="logo">LynTodo ✨</h1>
      <div class="links">
        <router-link
          v-for="link in navLinks"
          :key="link.path"
          :to="link.path"
          class="nav-link"
          :class="{ active: $route.path === link.path }"
        >
          {{ link.name }}
        </router-link>
      </div>
    </div>
  </nav>
</template>

<script setup>
const navLinks = [
  { name: " Home", path: "/" },
  
  { name: "💬 Chat", path: "/chat" },
];
</script>

<style scoped>
.navbar {
  background: linear-gradient(90deg, #5c85ff, #87b4ff);
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
  padding: 1rem 2rem;
  position: sticky;
  top: 0;
  z-index: 50;
}

.nav-container {
  display: flex;
  justify-content: space-between;
  align-items: center;
  color: white;
  max-width: 1000px;
  margin: 0 auto;
}

.logo {
  font-weight: 700;
  font-size: 1.5rem;
}

.links {
  display: flex;
  gap: 1rem;
}

.nav-link {
  color: white;
  text-decoration: none;
  padding: 0.5rem 1rem;
  border-radius: 10px;
  transition: 0.3s;
}

.nav-link:hover {
  background-color: rgba(255, 255, 255, 0.2);
}

.active {
  background-color: rgba(255, 255, 255, 0.35);
  font-weight: 600;
}
</style>
