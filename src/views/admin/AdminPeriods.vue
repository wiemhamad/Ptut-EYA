<template>
  <div class="page-container">
    <!-- Page Header -->
    <div class="page-header">
      <h2 class="page-title">Périodes d'évaluation</h2>
      <span class="page-subtitle">{{ activeSessions }} session(s) active(s)</span>
    </div>

    <!-- Courses List -->
    <div class="courses-list">
      <div v-for="course in courses" :key="course.code" class="course-card">
        <div class="course-left">
          <div class="course-icon">
            <BookOpen class="h-6 w-6" />
          </div>

          <div class="course-info">
            <h3 class="course-name">{{ course.code }} — {{ course.name }}</h3>
            <div class="course-meta">
              <span class="meta-item">
                <User class="meta-icon" />
                {{ course.teacher }}
              </span>
              <span v-if="course.dateRange" class="meta-item">
                <Calendar class="meta-icon" />
                {{ course.dateRange }}
              </span>
            </div>
          </div>
        </div>

        <div class="course-right">
          <div
            class="status-badge"
            :class="`status-badge--${statusKey(course.status)}`"
          >
            <component :is="statusStyles[course.status].icon" class="status-icon" />
            {{ course.status }}
          </div>

          <button
            @click="openPlanningModal(course)"
            class="btn-plan"
            :id="`btn-plan-${course.code}`"
          >
            <CalendarPlus class="btn-plan-icon" />
            Planifier
          </button>
        </div>
      </div>
    </div>

    <!-- Planning Modal -->
    <Transition name="fade">
      <div v-if="isModalOpen" class="modal-overlay" @click.self="isModalOpen = false">
        <div class="modal-content">
          <button @click="isModalOpen = false" class="modal-close" id="modal-close-plan">
            <X class="h-5 w-5" />
          </button>

          <div class="modal-header">
            <div class="modal-icon-wrapper">
              <CalendarDays class="h-5 w-5" />
            </div>
            <h3 class="modal-title">Planifier la session</h3>
          </div>

          <p class="modal-subtitle">
            {{ selectedCourse?.code }} — {{ selectedCourse?.name }}
          </p>

          <div class="modal-form">
            <div class="form-group">
              <label class="form-label">Statut actuel</label>
              <div class="status-display">
                <Clock class="status-display-icon" />
                {{ selectedCourse?.status || 'Non planifié' }}
              </div>
            </div>

            <div class="form-row">
              <div class="form-group">
                <label class="form-label">Date d'ouverture</label>
                <div class="form-input-wrapper">
                  <Calendar class="form-input-icon" />
                  <input type="date" class="form-input" id="input-date-start" />
                </div>
              </div>
              <div class="form-group">
                <label class="form-label">Date de clôture</label>
                <div class="form-input-wrapper">
                  <Calendar class="form-input-icon" />
                  <input type="date" class="form-input" id="input-date-end" />
                </div>
              </div>
            </div>

            <div class="modal-actions">
              <button @click="isModalOpen = false" class="btn-cancel">Annuler</button>
              <button class="btn-primary" id="btn-save-plan">
                <Save class="btn-primary-icon" />
                Enregistrer
              </button>
            </div>
          </div>
        </div>
      </div>
    </Transition>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue';
import {
  BookOpen, User, Calendar, CalendarPlus, CheckCircle2,
  Clock, XCircle, X, CalendarDays, Save
} from 'lucide-vue-next';

const statusStyles = {
  'Planifié': { icon: CheckCircle2 },
  'Non planifié': { icon: Clock },
  'Terminé': { icon: XCircle }
};

const statusKey = (status) => {
  return status.toLowerCase().replace(/\s/g, '-').normalize('NFD').replace(/[\u0300-\u036f]/g, '');
};

const courses = ref([
  { code: 'MAT501', name: 'Mathématiques Appliquées', teacher: 'Dr. Martin', status: 'Planifié', dateRange: '10 févr. → 28 févr. 2026' },
  { code: 'INF502', name: 'Base de Données', teacher: 'Prof. Leroy', status: 'Planifié', dateRange: '01 mars → 20 mars 2026' },
  { code: 'MAN501', name: 'Gestion de Projet', teacher: 'Prof. Moreau', status: 'Planifié', dateRange: '15 févr. → 15 mars 2026' },
  { code: 'STA501', name: 'Statistiques Avancées', teacher: 'Prof. Dupont', status: 'Non planifié', dateRange: null },
  { code: 'LAN501', name: 'Anglais Technique', teacher: 'Mrs. Smith', status: 'Non planifié', dateRange: null },
  { code: 'INF501', name: 'Programmation Orientée Objet', teacher: 'Dr. Bernard', status: 'Terminé', dateRange: '15 janv. → 01 févr. 2026' }
]);

const activeSessions = computed(() => {
  return courses.value.filter(c => c.status === 'Planifié').length;
});

const isModalOpen = ref(false);
const selectedCourse = ref(null);

const openPlanningModal = (course) => {
  selectedCourse.value = course;
  isModalOpen.value = true;
};
</script>

<style scoped>
/* ===== Animations ===== */
@keyframes fadeIn {
  from { opacity: 0; transform: translateY(0.75rem); }
  to { opacity: 1; transform: translateY(0); }
}

.fade-enter-active, .fade-leave-active {
  transition: opacity 0.25s ease;
}
.fade-enter-from, .fade-leave-to {
  opacity: 0;
}

/* ===== Container ===== */
.page-container {
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
  animation: fadeIn 0.4s ease-out;
}

/* ===== Page Header ===== */
.page-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.page-title {
  font-size: 1.25rem;
  font-weight: 800;
  color: #1c0845;
  margin: 0;
}

.page-subtitle {
  font-size: 0.8125rem;
  color: #5f527a;
  font-weight: 500;
}

/* ===== Courses List ===== */
.courses-list {
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
}

.course-card {
  background-color: #fff;
  padding: 1rem 1.25rem;
  border-radius: 0.875rem;
  border: 1px solid #e8e5ee;
  box-shadow: 0 1px 3px 0 rgb(0 0 0 / 0.04);
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  transition: all 0.2s ease;
}

.course-card:hover {
  box-shadow: 0 4px 12px 0 rgb(0 0 0 / 0.06);
  border-color: #d1cde0;
}

.course-left {
  display: flex;
  align-items: center;
  gap: 1rem;
  flex: 1;
  min-width: 0;
}

.course-icon {
  width: 2.75rem;
  height: 2.75rem;
  background-color: #2f0d73;
  border-radius: 0.625rem;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #fff;
  box-shadow: 0 4px 8px rgba(47, 13, 115, 0.15);
  flex-shrink: 0;
}

.course-info {
  min-width: 0;
}

.course-name {
  font-size: 0.9375rem;
  font-weight: 700;
  color: #1c0845;
  margin: 0;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.course-meta {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  margin-top: 0.25rem;
}

.meta-item {
  font-size: 0.6875rem;
  color: #5f527a;
  display: flex;
  align-items: center;
  gap: 0.25rem;
  font-weight: 500;
}

.meta-icon {
  width: 0.75rem;
  height: 0.75rem;
  flex-shrink: 0;
}

.course-right {
  display: flex;
  align-items: center;
  gap: 1rem;
  flex-shrink: 0;
}

/* ===== Status Badge ===== */
.status-badge {
  display: inline-flex;
  align-items: center;
  gap: 0.25rem;
  padding: 0.2rem 0.625rem;
  border-radius: 9999px;
  font-size: 0.5625rem;
  font-weight: 800;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  border: 1px solid;
  white-space: nowrap;
}

.status-icon {
  width: 0.6875rem;
  height: 0.6875rem;
}

.status-badge--planifie {
  background-color: #f0fdf4;
  color: #059669;
  border-color: #dcfce7;
}

.status-badge--non-planifie {
  background-color: #f9fafb;
  color: #6b7280;
  border-color: #f3f4f6;
}

.status-badge--termine {
  background-color: #fef2f2;
  color: #dc2626;
  border-color: #fee2e2;
}

/* ===== Plan Button ===== */
.btn-plan {
  display: inline-flex;
  align-items: center;
  gap: 0.375rem;
  padding: 0.5rem 1rem;
  border: 1.5px solid #2f0d73;
  color: #2f0d73;
  font-size: 0.8125rem;
  font-weight: 700;
  border-radius: 0.5rem;
  background-color: #fff;
  cursor: pointer;
  transition: all 0.2s ease;
  font-family: inherit;
  white-space: nowrap;
}

.btn-plan:hover {
  background-color: #2f0d73;
  color: #fff;
}

.btn-plan:active {
  transform: scale(0.97);
}

.btn-plan-icon {
  width: 0.875rem;
  height: 0.875rem;
}

/* ===== Modal ===== */
.modal-overlay {
  position: fixed;
  inset: 0;
  z-index: 100;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 1rem;
  background-color: rgba(28, 8, 69, 0.4);
  backdrop-filter: blur(4px);
}

.modal-content {
  background-color: #fff;
  width: 100%;
  max-width: 30rem;
  border-radius: 1.5rem;
  box-shadow: 0 25px 50px -12px rgb(0 0 0 / 0.25);
  padding: 2rem;
  position: relative;
  animation: zoomIn 0.2s ease-out;
}

@keyframes zoomIn {
  from { opacity: 0; transform: scale(0.96); }
  to { opacity: 1; transform: scale(1); }
}

.modal-close {
  position: absolute;
  top: 1.25rem;
  right: 1.25rem;
  background: none;
  border: none;
  color: #5f527a;
  padding: 0.375rem;
  border-radius: 50%;
  cursor: pointer;
  transition: all 0.2s ease;
}

.modal-close:hover {
  background-color: #f3f4f6;
}

.modal-header {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  margin-bottom: 0.375rem;
}

.modal-icon-wrapper {
  padding: 0.5rem;
  background-color: #f3e8ff;
  border-radius: 0.5rem;
  color: #2f0d73;
  display: flex;
  align-items: center;
  justify-content: center;
}

.modal-title {
  font-size: 1.125rem;
  font-weight: 700;
  color: #1c0845;
  margin: 0;
}

.modal-subtitle {
  font-size: 0.875rem;
  font-weight: 600;
  color: #5f527a;
  margin: 0 0 1.5rem;
}

.modal-form {
  display: flex;
  flex-direction: column;
  gap: 1.25rem;
}

.form-group {
  display: flex;
  flex-direction: column;
  gap: 0.375rem;
}

.form-label {
  font-size: 0.625rem;
  font-weight: 800;
  color: #5f527a;
  text-transform: uppercase;
  letter-spacing: 0.08em;
}

.form-row {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 0.75rem;
}

.form-input-wrapper {
  position: relative;
}

.form-input-icon {
  position: absolute;
  left: 0.75rem;
  top: 50%;
  transform: translateY(-50%);
  width: 1rem;
  height: 1rem;
  color: #5f527a;
  pointer-events: none;
}

.form-input {
  width: 100%;
  padding: 0.625rem 0.875rem 0.625rem 2.25rem;
  background-color: #f8f7fa;
  border: 1px solid #e4e0eb;
  border-radius: 0.5rem;
  font-size: 0.8125rem;
  outline: none;
  font-family: inherit;
  transition: all 0.2s ease;
  color: #1c0845;
  box-sizing: border-box;
}

.form-input:focus {
  border-color: #7c3aed;
  box-shadow: 0 0 0 3px rgba(124, 58, 237, 0.1);
}

.status-display {
  display: inline-flex;
  align-items: center;
  gap: 0.375rem;
  padding: 0.25rem 0.75rem;
  background-color: #f3f4f6;
  color: #5f527a;
  border-radius: 9999px;
  font-size: 0.625rem;
  font-weight: 700;
  border: 1px solid #e5e7eb;
  width: fit-content;
}

.status-display-icon {
  width: 0.75rem;
  height: 0.75rem;
}

.modal-actions {
  display: flex;
  justify-content: flex-end;
  gap: 0.625rem;
  padding-top: 0.5rem;
}

.btn-cancel {
  padding: 0.625rem 1.25rem;
  font-size: 0.8125rem;
  font-weight: 600;
  color: #5f527a;
  background-color: #fff;
  border: none;
  border-radius: 0.5rem;
  cursor: pointer;
  font-family: inherit;
  transition: all 0.2s ease;
}

.btn-cancel:hover {
  background-color: #f3f4f6;
}

.btn-primary {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.625rem 1.25rem;
  background-color: #2f0d73;
  color: #fff;
  font-size: 0.8125rem;
  font-weight: 700;
  border-radius: 0.625rem;
  border: none;
  cursor: pointer;
  transition: all 0.2s ease;
  font-family: inherit;
  box-shadow: 0 4px 12px rgba(47, 13, 115, 0.2);
}

.btn-primary:hover { background-color: #1c0845; }
.btn-primary:active { transform: scale(0.97); }

.btn-primary-icon {
  width: 1rem;
  height: 1rem;
}

/* ===== Responsive ===== */
@media (max-width: 768px) {
  .course-card {
    flex-direction: column;
    align-items: flex-start;
  }

  .course-right {
    width: 100%;
    justify-content: space-between;
  }

  .form-row {
    grid-template-columns: 1fr;
  }
}
</style>