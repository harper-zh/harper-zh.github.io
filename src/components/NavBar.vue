<template>
  <header class="site-header">
    <RouterLink class="site-name" to="/">Yuan Zhang</RouterLink>
    <nav aria-label="Main navigation">
      <RouterLink to="/" exact-active-class="nav-active">Home</RouterLink>
      <RouterLink to="/projects" :class="{ 'nav-active': $route.path.startsWith('/projects') }">
        Projects<span> and Publications</span>
      </RouterLink>
      <RouterLink to="/cv" active-class="nav-active">CV</RouterLink>
    </nav>
  </header>
</template>

<style scoped>
.site-name {
  transition: color 0.2s var(--ease-out);
}
.site-name:hover {
  color: var(--accent);
}
nav a {
  position: relative;
  border-bottom: none;
  color: #44504b;
  transition: color 0.2s var(--ease-out);
}
nav a::after {
  content: '';
  position: absolute;
  left: 0;
  right: 0;
  bottom: 0;
  height: 1.5px;
  background: var(--accent);
  transform: scaleX(0);
  transform-origin: left center;
  transition: transform 0.24s var(--ease-out);
}
nav a:hover,
nav a.nav-active {
  color: var(--accent);
}
nav a:hover::after,
nav a.nav-active::after {
  transform: scaleX(1);
}
</style>
