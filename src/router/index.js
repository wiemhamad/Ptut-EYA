import { createRouter, createWebHistory } from 'vue-router';

// Importing views
import HomePage from '../views/HomePage.vue';
import LoginPage from '../views/LoginPage.vue';
import StudentPage from '../views/StudentPage.vue';
import ProfilePage from '../views/ProfilePage.vue';
import HistoryPage from '../views/HistoryPage.vue';
import ModulesPages from '../views/ModulesPages.vue';

const routes = [
  { path: '/', name: 'Home', component: HomePage },
  { path: '/login', name: 'Login', component: LoginPage },
  {
    path: '/student',
    name: 'Dashboard',
    component: StudentPage,
    meta: { requiresAuth: true }
  },
  {
    path: '/profile',
    name: 'Profile',
    component: ProfilePage,
    meta: { requiresAuth: true }
  },
  {
    path: '/history',
    name: 'History',
    component: HistoryPage,
    meta: { requiresAuth: true }
  },
  // Semesters & Modules
  {
    path: '/semestre/:id',
    name: 'Modules',
    component: ModulesPages,
    meta: { requiresAuth: true }
  },
  {
    path: '/module/:id',
    name: 'ModuleEvaluation',
    component: () => import('../views/ModuleEvaluationPage.vue'),
    meta: { requiresAuth: true }
  },
  {
    path: '/evaluate/:subjectId',
    name: 'Evaluate',
    component: () => import('../views/EvaluationFormPage.vue'),
    meta: { requiresAuth: true }
  },
  // --- New Routes for Results & Stats ---
  {
    path: '/stats',
    name: 'StatsList',
    component: () => import('../views/StatsSemesterList.vue'),
    meta: { requiresAuth: true }
  },
  {
    path: '/stats/semester/:id',
    name: 'StatsSubjectList',
    component: () => import('../views/StatsSubjectList.vue'),
    meta: { requiresAuth: true }
  },
  {
    path: '/stats/detail/:subjectId',
    name: 'SubjectStatsDetail',
    // Ensure the case matches exactly with your file system:
    component: () => import('../views/SubjectStatsDetail.vue'),
    meta: { requiresAuth: true }
  },
  {
    path: '/admin',
    component: () => import('../views/admin/AdminLayout.vue'),
    meta: { requiresAuth: true, requiresAdmin: true },
    children: [
      {
        path: '', // Correspond à /admin
        name: 'AdminDashboard',
        component: () => import('../views/admin/AdminDashboard.vue')
      },
      {
        path: 'etudiants', // Correspond à /admin/etudiants
        name: 'AdminStudents',
        component: () => import('../views/admin/AdminStudents.vue')
      },
      {
        path: 'enseignements', // Correspond à /admin/enseignements
        name: 'AdminCourses',
        component: () => import('../views/admin/AdminCourses.vue')
      },
      {
        path: 'questionnaires', // Correspond à /admin/questionnaires
        name: 'AdminForms',
        component: () => import('../views/admin/AdminForms.vue')
      },
      {
        path: 'periodes', // Correspond à /admin/periodes
        name: 'AdminPeriods',
        component: () => import('../views/admin/AdminPeriods.vue')
      }
    ]
  },
  // Catch-all
  { path: '/:pathMatch(.*)*', redirect: '/' },
];

const router = createRouter({
  history: createWebHistory(),
  routes,
  scrollBehavior() {
    return { top: 0 };
  }
});

router.beforeEach((to, from, next) => {
  const isAuthenticated = true; // Remplacer par ta logique réelle (ex: Pinia/Vuex)
  const isAdmin = true; // Remplacer par ta logique de rôle réelle

  if (to.meta.requiresAuth && !isAuthenticated) {
    next('/login');
  } else if (to.meta.requiresAdmin && !isAdmin) {
    // Si l'utilisateur n'est pas admin, on le redirige vers son dashboard étudiant
    next('/student');
  } else {
    next();
  }
});

export default router;