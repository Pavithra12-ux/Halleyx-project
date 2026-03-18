<template>
  <nav class="navbar">
    <h1 class="logo">⚡ Halleyx</h1>

    <div>
      <router-link to="/">Dashboard</router-link>
      <router-link to="/workflows">Workflows</router-link>
    </div>
  </nav>
</template>

<style scoped>
.navbar {
  display: flex;
  justify-content: space-between;
  padding: 15px 30px;
  background: linear-gradient(45deg, #141e30, #243b55);
  color: white;
}

.logo {
  font-size: 24px;
  color: #00f2fe;
}

a {
  margin-left: 20px;
  color: white;
  text-decoration: none;
}

a:hover {
  color: #00f2fe;
}
</style>