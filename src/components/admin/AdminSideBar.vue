<script setup>
import { LayoutDashboard, Users, BookOpen, ClipboardList, Calendar, LogOut } from "lucide-vue-next";
import { useRouter, useRoute } from 'vue-router';

const router = useRouter();
const route = useRoute();

const menuItems = [
  { icon: LayoutDashboard, label: "Tableau de bord", route: "/admin" },
  { icon: Users, label: "Étudiants", route: "/admin/students" },
  { icon: BookOpen, label: "Enseignements", route: "/admin/courses" },
  { icon: ClipboardList, label: "Questionnaires", route: "/admin/forms" },
  { icon: Calendar, label: "Périodes", route: "/admin/periodes" },
];
</script>

<style scoped>
.sidebar {
  position: fixed;
  top: 0;
  left: 0;
  width: 16rem;
  height: 100vh;
  background-color: white;
  border-right: 1px solid rgba(228, 224, 235, 0.4);
  display: flex;
  flex-direction: column;
  z-index: 50;
}

.sidebar-logo {
  padding: 2rem;
}

.logo-image {
  height: 2.5rem;
  width: auto;
}

.sidebar-nav {
  flex: 1;
  padding-left: 1rem;
  padding-right: 1rem;
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
}

.nav-item {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  width: 100%;
  height: 2.75rem;
  padding-left: 1rem;
  padding-right: 1rem;
  border-radius: 0.75rem;
  font-weight: 500;
  font-size: 0.875rem;
  border: none;
  background-color: transparent;
  color: #5f527a;
  cursor: pointer;
  transition: all 0.3s ease;
}

.nav-item:hover {
  background-color: #f3f4f6;
}

.nav-item--active {
  background-color: #2f0d73;
  color: white;
}

.nav-item__icon {
  width: 1.25rem;
  height: 1.25rem;
  flex-shrink: 0;
}
</style>

<template>
  <aside class="sidebar">
    <div class="sidebar-logo">
      <img src="/isis-2.png" alt="Logo" class="logo-image" />
    </div>

    <nav class="sidebar-nav">
      <button
        v-for="item in menuItems"
        :key="item.label"
        @click="router.push(item.route)"
        class="nav-item"
        :class="route.path === item.route ? 'nav-item--active' : ''"
      >
        <component :is="item.icon" class="nav-item__icon" />
        {{ item.label }}
      </button>
    </nav>
  </aside>
</template>