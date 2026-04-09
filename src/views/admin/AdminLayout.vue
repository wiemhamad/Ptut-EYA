<template>
  <div class="admin-layout">
    <!-- Top Navbar -->
    <nav class="admin-navbar">
      <div class="navbar-inner">
        <div class="navbar-logo">
          <img src="/isis-2.png" alt="ISIS" class="logo-img" />
        </div>

        <div class="navbar-center">
          <router-link to="/admin" class="navbar-badge">
            <Settings class="badge-icon" />
            Administration
          </router-link>
        </div>

        <div class="navbar-right">
          <router-link to="/" class="navbar-link">Accueil</router-link>
          <router-link to="/login" class="navbar-link">Connexion</router-link>
        </div>
      </div>
    </nav>

    <!-- Sub-header -->
    <div class="admin-subheader">
      <div class="subheader-inner">
        <div class="subheader-left">
          <h1 class="admin-title">Administration ISIS</h1>
          <p class="admin-subtitle">Gestion des évaluations et statistiques</p>
        </div>

        <div class="subheader-right">
          <div class="search-wrapper">
            <Search class="search-icon" />
            <input
              v-model="searchQuery"
              type="text"
              placeholder="Rechercher..."
              class="search-input"
              id="admin-search"
            />
          </div>
          <button class="btn-filter" id="admin-filter-btn">
            <Filter class="h-4 w-4" />
          </button>
          <button class="btn-export" id="admin-export-btn">
            <Download class="h-4 w-4" />
            Exporter Excel
          </button>
        </div>
      </div>
    </div>

    <!-- Horizontal Tabs -->
    <div class="admin-tabs-wrapper">
      <div class="admin-tabs">
        <router-link
          v-for="tab in tabs"
          :key="tab.route"
          :to="tab.route"
          class="tab-item"
          :class="{ 'tab-item--active': isActiveTab(tab.route) }"
          :id="`tab-${tab.id}`"
        >
          <component :is="tab.icon" class="tab-icon" />
          {{ tab.label }}
        </router-link>
      </div>
    </div>

    <!-- Content Area -->
    <main class="admin-content">
      <div class="content-card">
        <router-view />
      </div>
    </main>

    <!-- Footer -->
    <footer class="admin-footer">
      <div class="footer-inner">
        <div class="footer-left">
          <img src="/isis-2.png" alt="ISIS" class="footer-logo" />
          <span class="footer-text">École d'ingénieurs ISIS - INU Champollion</span>
        </div>
        <div class="footer-right">
          <span class="footer-text">© 2026 Projet FIE-3 - Évaluation des enseignements</span>
        </div>
      </div>
    </footer>
  </div>
</template>

<script setup>
import { ref } from 'vue';
import { useRoute } from 'vue-router';
import {
  Search, Download, Filter, Settings,
  BarChart3, Users, BookOpen, ClipboardList, Calendar
} from 'lucide-vue-next';

const route = useRoute();
const searchQuery = ref('');

const tabs = [
  { id: 'dashboard', icon: BarChart3, label: 'Tableau de bord', route: '/admin' },
  { id: 'students', icon: Users, label: 'Étudiants', route: '/admin/etudiants' },
  { id: 'courses', icon: BookOpen, label: 'Enseignements', route: '/admin/enseignements' },
  { id: 'forms', icon: ClipboardList, label: 'Questionnaires', route: '/admin/questionnaires' },
  { id: 'periods', icon: Calendar, label: 'Périodes', route: '/admin/periodes' },
];

const isActiveTab = (tabRoute) => {
  if (tabRoute === '/admin') {
    return route.path === '/admin';
  }
  return route.path.startsWith(tabRoute);
};
</script>

<style scoped>
/* ===== Layout ===== */
.admin-layout {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  background-color: #f3f2f5;
  font-family: 'Plus Jakarta Sans', sans-serif;
}

/* ===== Navbar ===== */
.admin-navbar {
  background-color: #fff;
  border-bottom: 1px solid #e8e5ee;
  position: sticky;
  top: 0;
  z-index: 50;
}

.navbar-inner {
  max-width: 1280px;
  margin: 0 auto;
  padding: 0 2rem;
  height: 3.5rem;
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.navbar-logo {
  display: flex;
  align-items: center;
}

.logo-img {
  height: 2rem;
  width: auto;
}

.navbar-center {
  display: flex;
  align-items: center;
}

.navbar-badge {
  display: inline-flex;
  align-items: center;
  gap: 0.375rem;
  padding: 0.375rem 1rem;
  background-color: #2f0d73;
  color: #fff;
  font-size: 0.8125rem;
  font-weight: 600;
  border-radius: 9999px;
  text-decoration: none;
  transition: background-color 0.2s ease;
}

.navbar-badge:hover {
  background-color: #1c0845;
}

.badge-icon {
  width: 0.875rem;
  height: 0.875rem;
}

.navbar-right {
  display: flex;
  align-items: center;
  gap: 1.5rem;
}

.navbar-link {
  font-size: 0.875rem;
  font-weight: 500;
  color: #1c0845;
  text-decoration: none;
  transition: color 0.2s ease;
}

.navbar-link:hover {
  color: #7c3aed;
}

/* ===== Sub-header ===== */
.admin-subheader {
  background-color: #fff;
  border-bottom: 1px solid #e8e5ee;
}

.subheader-inner {
  max-width: 1280px;
  margin: 0 auto;
  padding: 1.5rem 2rem 1rem;
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: 1rem;
  flex-wrap: wrap;
}

.admin-title {
  font-size: 1.5rem;
  font-weight: 800;
  color: #1c0845;
  margin: 0;
  letter-spacing: -0.02em;
}

.admin-subtitle {
  font-size: 0.8125rem;
  color: #5f527a;
  font-weight: 500;
  margin: 0.25rem 0 0;
}

.subheader-right {
  display: flex;
  align-items: center;
  gap: 0.625rem;
}

.search-wrapper {
  position: relative;
}

.search-icon {
  position: absolute;
  left: 0.75rem;
  top: 50%;
  transform: translateY(-50%);
  width: 1rem;
  height: 1rem;
  color: #9ca3af;
  pointer-events: none;
}

.search-input {
  padding: 0.5rem 1rem 0.5rem 2.25rem;
  border: 1px solid #e5e7eb;
  border-radius: 0.5rem;
  font-size: 0.8125rem;
  outline: none;
  width: 200px;
  transition: all 0.2s ease;
  font-family: inherit;
  background-color: #fff;
}

.search-input:focus {
  border-color: #7c3aed;
  box-shadow: 0 0 0 3px rgba(124, 58, 237, 0.1);
}

.btn-filter {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 2.25rem;
  height: 2.25rem;
  border: 1px solid #e5e7eb;
  border-radius: 0.5rem;
  background-color: #fff;
  color: #2f0d73;
  cursor: pointer;
  transition: all 0.2s ease;
}

.btn-filter:hover {
  background-color: #f3e8ff;
  border-color: #7c3aed;
}

.btn-export {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  background-color: #2f0d73;
  color: #fff;
  padding: 0.5rem 1rem;
  border-radius: 0.5rem;
  font-size: 0.8125rem;
  font-weight: 600;
  border: none;
  cursor: pointer;
  transition: all 0.2s ease;
  font-family: inherit;
}

.btn-export:hover {
  background-color: #1c0845;
}

.btn-export:active {
  transform: scale(0.97);
}

/* ===== Tabs ===== */
.admin-tabs-wrapper {
  background-color: #fff;
  border-bottom: 1px solid #e8e5ee;
}

.admin-tabs {
  max-width: 1280px;
  margin: 0 auto;
  padding: 0 2rem;
  display: flex;
  gap: 0.25rem;
}

.tab-item {
  display: inline-flex;
  align-items: center;
  gap: 0.375rem;
  padding: 0.625rem 1rem;
  font-size: 0.8125rem;
  font-weight: 600;
  color: #5f527a;
  text-decoration: none;
  border-radius: 0.5rem 0.5rem 0 0;
  transition: all 0.2s ease;
  position: relative;
  border: none;
  background: none;
  cursor: pointer;
  white-space: nowrap;
}

.tab-item:hover {
  color: #2f0d73;
  background-color: #f8f7fa;
}

.tab-item--active {
  background-color: #2f0d73;
  color: #fff;
  border-radius: 0.5rem;
  margin-bottom: 0.25rem;
}

.tab-item--active:hover {
  background-color: #1c0845;
  color: #fff;
}

.tab-icon {
  width: 1rem;
  height: 1rem;
}

/* ===== Content ===== */
.admin-content {
  flex: 1;
  max-width: 1280px;
  width: 100%;
  margin: 0 auto;
  padding: 2rem;
}

.content-card {
  background-color: #fff;
  border-radius: 1.25rem;
  border: 1px solid #e8e5ee;
  padding: 2rem;
  min-height: 300px;
  box-shadow: 0 1px 3px 0 rgb(0 0 0 / 0.04);
}

/* ===== Footer ===== */
.admin-footer {
  background-color: #1c0845;
  color: #fff;
  margin-top: auto;
}

.footer-inner {
  max-width: 1280px;
  margin: 0 auto;
  padding: 1.25rem 2rem;
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 1rem;
}

.footer-left {
  display: flex;
  align-items: center;
  gap: 0.75rem;
}

.footer-logo {
  height: 1.5rem;
  width: auto;
  filter: brightness(0) invert(1);
  opacity: 0.9;
}

.footer-text {
  font-size: 0.75rem;
  opacity: 0.8;
  font-weight: 500;
}

/* ===== Responsive ===== */
@media (max-width: 768px) {
  .navbar-inner {
    padding: 0 1rem;
  }

  .subheader-inner {
    padding: 1rem;
    flex-direction: column;
  }

  .subheader-right {
    width: 100%;
  }

  .search-input {
    width: 100%;
  }

  .admin-tabs {
    padding: 0 1rem;
    overflow-x: auto;
    -webkit-overflow-scrolling: touch;
  }

  .admin-content {
    padding: 1rem;
  }

  .content-card {
    padding: 1.25rem;
    border-radius: 1rem;
  }

  .footer-inner {
    padding: 1rem;
    flex-direction: column;
    text-align: center;
  }
}
</style>