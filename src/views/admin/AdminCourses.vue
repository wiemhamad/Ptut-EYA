<template>
  <div class="page-container">
    <!-- Page Header -->
    <div class="page-header">
      <div>
        <h2 class="page-title">Gestion des enseignements</h2>
        <p class="page-subtitle">
          Configurez les matières, UE et associations enseignants.
        </p>
      </div>

      <button class="btn-primary" id="btn-new-subject" @click="showAddModal = true">
        <Plus class="btn-icon" />
        Nouvelle matière
      </button>
    </div>

    <!-- UE Cards -->
    <div class="ue-list">
      <div v-for="ue in teachingUnits" :key="ue.code" class="ue-card">
        <!-- UE Header -->
        <div class="ue-header">
          <div class="ue-header-left">
            <div class="ue-icon">
              <component :is="ue.icon" class="w-6 h-6" />
            </div>
            <div>
              <p class="ue-code">{{ ue.code }}</p>
              <h3 class="ue-title">{{ ue.title }}</h3>
            </div>
          </div>
          <button class="ue-settings-btn" title="Paramètres">
            <Settings2 class="h-5 w-5" />
          </button>
        </div>

        <!-- Subjects List -->
        <div class="subjects-list">
          <div
            v-for="subject in ue.subjects"
            :key="subject.code"
            class="subject-item"
          >
            <div class="subject-content">
              <div class="subject-icon">
                <BookOpen class="h-5 w-5" />
              </div>
              <div>
                <h4 class="subject-name">{{ subject.name }}</h4>
                <div class="subject-meta">
                  <span class="subject-code">{{ subject.code }}</span>
                  <span class="meta-dot">•</span>
                  <span class="subject-teacher">{{ subject.teacher }}</span>
                </div>
              </div>
            </div>

            <div class="subject-actions">
              <button class="action-btn" title="Modifier">
                <Edit3 class="action-icon" />
              </button>
              <button class="action-btn action-btn--danger" title="Supprimer">
                <Trash2 class="action-icon" />
              </button>
            </div>
          </div>

          <button class="btn-add-subject">
            <Plus class="h-4 w-4" /> Ajouter une matière à {{ ue.code }}
          </button>
        </div>
      </div>
    </div>

    <!-- Add Subject Modal -->
    <Transition name="fade">
      <div v-if="showAddModal" class="modal-overlay" @click.self="showAddModal = false">
        <div class="modal-content">
          <button @click="showAddModal = false" class="modal-close">
            <X class="h-5 w-5" />
          </button>

          <div class="modal-header">
            <div class="modal-icon-wrapper">
              <BookOpen class="h-5 w-5" />
            </div>
            <h3 class="modal-title">Nouvelle matière</h3>
          </div>

          <div class="modal-form">
            <div class="form-row">
              <div class="form-group">
                <label class="form-label">Code matière</label>
                <input type="text" class="form-input" placeholder="ex: INF503" id="input-subject-code" />
              </div>
              <div class="form-group">
                <label class="form-label">UE de rattachement</label>
                <select class="form-input" id="input-subject-ue">
                  <option value="">Sélectionner une UE</option>
                  <option v-for="ue in teachingUnits" :key="ue.code" :value="ue.code">{{ ue.code }} — {{ ue.title }}</option>
                </select>
              </div>
            </div>
            <div class="form-group">
              <label class="form-label">Nom de la matière</label>
              <input type="text" class="form-input" placeholder="ex: Réseaux Avancés" id="input-subject-name" />
            </div>
            <div class="form-group">
              <label class="form-label">Enseignant responsable</label>
              <input type="text" class="form-input" placeholder="ex: Dr. Martin" id="input-subject-teacher" />
            </div>

            <div class="modal-actions">
              <button @click="showAddModal = false" class="btn-cancel">Annuler</button>
              <button class="btn-primary" id="btn-save-subject">
                <Save class="btn-icon" />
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
import { ref } from 'vue';
import {
  Plus, BookOpen, Settings2, Edit3, Trash2,
  Terminal, Brain, BookText, X, Save
} from 'lucide-vue-next';

const showAddModal = ref(false);

const teachingUnits = ref([
  {
    id: 1,
    code: 'UE501',
    title: 'Fondamentaux',
    icon: BookText,
    subjects: [
      { code: 'MAT501', name: 'Mathématiques Appliquées', teacher: 'Dr. Martin' },
      { code: 'STA501', name: 'Statistiques Avancées', teacher: 'Mme. Dupont' }
    ]
  },
  {
    id: 2,
    code: 'UE502',
    title: 'Informatique',
    icon: Terminal,
    subjects: [
      { code: 'INF501', name: 'POO Java', teacher: 'Dr. Bernard' },
      { code: 'INF502', name: 'Base de Données', teacher: 'M. Leroy' }
    ]
  },
  {
    id: 3,
    code: 'UE503',
    title: 'Langues & Communication',
    icon: Brain,
    subjects: [
      { code: 'LAN501', name: 'Anglais Technique', teacher: 'Mrs. Smith' }
    ]
  }
]);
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
  align-items: flex-start;
  flex-wrap: wrap;
  gap: 1rem;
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
  margin: 0.25rem 0 0;
}

/* ===== Buttons ===== */
.btn-primary {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.625rem 1.25rem;
  border-radius: 0.625rem;
  background-color: #2f0d73;
  color: #fff;
  font-size: 0.8125rem;
  font-weight: 700;
  border: none;
  cursor: pointer;
  transition: all 0.2s ease;
  font-family: inherit;
  box-shadow: 0 4px 12px rgba(47, 13, 115, 0.2);
}

.btn-primary:hover { background-color: #1c0845; }
.btn-primary:active { transform: scale(0.97); }

.btn-icon {
  width: 1rem;
  height: 1rem;
}

/* ===== UE Cards ===== */
.ue-list {
  display: flex;
  flex-direction: column;
  gap: 1.25rem;
}

.ue-card {
  background-color: #fff;
  border-radius: 1.25rem;
  border: 1px solid #e8e5ee;
  overflow: hidden;
  box-shadow: 0 1px 3px 0 rgb(0 0 0 / 0.04);
}

.ue-header {
  padding: 1.25rem 1.5rem;
  border-bottom: 1px solid #f3f2f5;
  background-color: #faf9fc;
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.ue-header-left {
  display: flex;
  align-items: center;
  gap: 1rem;
}

.ue-icon {
  width: 2.75rem;
  height: 2.75rem;
  border-radius: 0.625rem;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #fff;
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);
  background: linear-gradient(135deg, #4f46e5, #7c3aed, #d946ef);
}

.ue-code {
  font-size: 0.5625rem;
  font-weight: 800;
  color: #8b5cf6;
  text-transform: uppercase;
  letter-spacing: 0.15em;
  margin: 0 0 0.125rem;
}

.ue-title {
  font-size: 1rem;
  font-weight: 700;
  color: #1c0845;
  margin: 0;
}

.ue-settings-btn {
  padding: 0.375rem;
  background: none;
  border: none;
  border-radius: 0.375rem;
  color: #5f527a;
  cursor: pointer;
  transition: all 0.2s ease;
}

.ue-settings-btn:hover {
  background-color: #f3f4f6;
}

/* ===== Subjects ===== */
.subjects-list {
  padding: 0.75rem 1rem;
  display: flex;
  flex-direction: column;
  gap: 0.375rem;
}

.subject-item {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0.75rem 1rem;
  border-radius: 0.75rem;
  border: 1px solid transparent;
  transition: all 0.2s ease;
}

.subject-item:hover {
  background-color: #faf9fc;
  border-color: #e8e5ee;
}

.subject-content {
  display: flex;
  align-items: center;
  gap: 0.875rem;
}

.subject-icon {
  width: 2.25rem;
  height: 2.25rem;
  background-color: #fff;
  border: 1px solid #e8e5ee;
  border-radius: 0.5rem;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #2f0d73;
  flex-shrink: 0;
}

.subject-name {
  font-size: 0.8125rem;
  font-weight: 700;
  color: #1c0845;
  margin: 0;
}

.subject-meta {
  display: flex;
  align-items: center;
  gap: 0.375rem;
  margin-top: 0.125rem;
}

.subject-code {
  font-size: 0.5625rem;
  font-weight: 800;
  color: #8b5cf6;
  text-transform: uppercase;
  letter-spacing: 0.05em;
}

.meta-dot {
  color: #d1d5db;
  font-size: 0.625rem;
}

.subject-teacher {
  font-size: 0.6875rem;
  color: #5f527a;
  font-weight: 500;
}

.subject-actions {
  display: flex;
  align-items: center;
  gap: 0.25rem;
  opacity: 0;
  transition: opacity 0.2s ease;
}

.subject-item:hover .subject-actions {
  opacity: 1;
}

.action-btn {
  padding: 0.375rem;
  background: none;
  border: none;
  border-radius: 0.375rem;
  color: #5f527a;
  cursor: pointer;
  transition: all 0.2s ease;
}

.action-btn:hover {
  color: #7c3aed;
  background-color: #f3e8ff;
}

.action-btn--danger:hover {
  color: #dc2626;
  background-color: #fef2f2;
}

.action-icon {
  width: 1rem;
  height: 1rem;
}

.btn-add-subject {
  width: 100%;
  padding: 0.625rem;
  margin-top: 0.25rem;
  border: 2px dashed #e8e5ee;
  border-radius: 0.75rem;
  background-color: transparent;
  color: #5f527a;
  font-size: 0.6875rem;
  font-weight: 700;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.375rem;
  transition: all 0.2s ease;
  font-family: inherit;
}

.btn-add-subject:hover {
  border-color: rgba(124, 58, 237, 0.4);
  color: #7c3aed;
  background-color: rgba(243, 232, 255, 0.3);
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
  margin-bottom: 1.5rem;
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

.modal-form {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.form-row {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 0.75rem;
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

.form-input {
  padding: 0.625rem 0.875rem;
  background-color: #f8f7fa;
  border: 1px solid #e4e0eb;
  border-radius: 0.5rem;
  font-size: 0.8125rem;
  outline: none;
  font-family: inherit;
  transition: all 0.2s ease;
  color: #1c0845;
}

.form-input:focus {
  border-color: #7c3aed;
  box-shadow: 0 0 0 3px rgba(124, 58, 237, 0.1);
}

.modal-actions {
  display: flex;
  justify-content: flex-end;
  gap: 0.625rem;
  margin-top: 0.5rem;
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
</style>