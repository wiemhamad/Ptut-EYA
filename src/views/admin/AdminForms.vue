<template>
  <div class="page-container">
    <!-- Page Header -->
    <div class="page-header">
      <div>
        <h2 class="page-title">Gestion des questionnaires</h2>
        <p class="page-subtitle">
          Créez et personnalisez les questionnaires d'évaluation (Likert, choix multiples, texte libre)
        </p>
      </div>

      <button class="btn-primary" id="btn-new-form" @click="showAddModal = true">
        <Plus class="btn-icon" />
        Nouveau questionnaire
      </button>
    </div>

    <!-- Questionnaire Cards Grid -->
    <div class="forms-grid">
      <div v-for="form in forms" :key="form.id" class="form-card">
        <div class="form-card-body">
          <div class="form-card-header">
            <div class="form-icon">
              <ClipboardList class="h-6 w-6" />
            </div>
            <div class="form-status" :class="`form-status--${form.status}`">
              {{ form.statusLabel }}
            </div>
          </div>

          <h3 class="form-title">{{ form.title }}</h3>
          <p class="form-description">{{ form.description }}</p>

          <div class="form-meta">
            <div class="meta-item">
              <ListChecks class="meta-icon" />
              {{ form.questionsCount }} questions
            </div>
            <div class="meta-item">
              <Calendar class="meta-icon" />
              Modifié le {{ form.updatedAt }}
            </div>
          </div>
        </div>

        <div class="form-card-footer">
          <button class="btn-edit" id="btn-edit-form">Modifier</button>
          <button class="btn-duplicate" title="Dupliquer">
            <Copy class="action-icon" />
          </button>
          <button class="btn-delete" title="Supprimer">
            <Trash2 class="action-icon" />
          </button>
        </div>
      </div>

      <!-- Add New Card -->
      <button class="form-card form-card--add" @click="showAddModal = true" id="btn-add-form-card">
        <div class="add-icon">
          <Plus class="h-8 w-8" />
        </div>
        <p class="add-label">Créer un questionnaire</p>
      </button>
    </div>

    <!-- Info Box -->
    <div class="info-box">
      <div class="info-icon-wrapper">
        <Sparkles class="info-icon" />
      </div>
      <div>
        <h5 class="info-title">Types de questions supportés</h5>
        <p class="info-description">
          Vous pouvez ajouter des échelles de Likert (Tout à fait d'accord...), des choix multiples, ou des zones de texte libre pour les retours qualitatifs.
        </p>
      </div>
    </div>

    <!-- Add Form Modal -->
    <Transition name="fade">
      <div v-if="showAddModal" class="modal-overlay" @click.self="showAddModal = false">
        <div class="modal-content">
          <button @click="showAddModal = false" class="modal-close" id="modal-close-form">
            <X class="h-5 w-5" />
          </button>

          <div class="modal-header">
            <div class="modal-icon-wrapper">
              <ClipboardList class="h-5 w-5" />
            </div>
            <h3 class="modal-title">Nouveau questionnaire</h3>
          </div>

          <div class="modal-form">
            <div class="form-group">
              <label class="form-label">Titre du questionnaire</label>
              <input type="text" class="form-input" placeholder="ex: Évaluation Standard FIE3" id="input-form-title" />
            </div>
            <div class="form-group">
              <label class="form-label">Description</label>
              <textarea class="form-textarea" placeholder="Décrivez l'objectif de ce questionnaire..." id="input-form-description" rows="3"></textarea>
            </div>
            <div class="form-group">
              <label class="form-label">Type par défaut</label>
              <select class="form-input" id="input-form-type">
                <option value="likert">Échelle de Likert</option>
                <option value="multiple">Choix multiples</option>
                <option value="text">Texte libre</option>
                <option value="mixed">Mixte</option>
              </select>
            </div>

            <div class="modal-actions">
              <button @click="showAddModal = false" class="btn-cancel">Annuler</button>
              <button class="btn-primary" id="btn-save-form">
                <Save class="btn-icon" />
                Créer le questionnaire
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
  Plus, ClipboardList, Trash2, ListChecks, Calendar,
  Sparkles, Copy, X, Save
} from 'lucide-vue-next';

const showAddModal = ref(false);

const forms = ref([
  {
    id: 1,
    title: 'Évaluation Standard ISIS',
    description: 'Questionnaire générique utilisé pour la majorité des modules de cours (Clarté, supports, charge de travail).',
    questionsCount: 5,
    updatedAt: '12/02/2026',
    status: 'active',
    statusLabel: 'Actif'
  },
  {
    id: 2,
    title: 'Évaluation Stage',
    description: "Formulaire spécifique pour les retours sur les périodes d'immersion professionnelle.",
    questionsCount: 12,
    updatedAt: '05/01/2026',
    status: 'active',
    statusLabel: 'Actif'
  },
  {
    id: 3,
    title: 'Satisfaction Générale',
    description: 'Questionnaire de satisfaction globale sur la formation, les locaux et les services numériques.',
    questionsCount: 8,
    updatedAt: '20/11/2025',
    status: 'draft',
    statusLabel: 'Brouillon'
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

/* ===== Forms Grid ===== */
.forms-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  gap: 1.25rem;
}

@media (min-width: 768px) {
  .forms-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (min-width: 1100px) {
  .forms-grid {
    grid-template-columns: repeat(3, 1fr);
  }
}

.form-card {
  background-color: #fff;
  border-radius: 1.25rem;
  border: 1px solid #e8e5ee;
  box-shadow: 0 1px 3px 0 rgb(0 0 0 / 0.04);
  display: flex;
  flex-direction: column;
  transition: all 0.2s ease;
}

.form-card:hover {
  box-shadow: 0 4px 12px 0 rgb(0 0 0 / 0.08);
  border-color: #d1cde0;
}

.form-card-body {
  padding: 1.5rem 1.5rem 1rem;
  flex: 1;
}

.form-card-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  margin-bottom: 1.25rem;
}

.form-icon {
  width: 2.75rem;
  height: 2.75rem;
  background-color: #f3e8ff;
  border-radius: 0.75rem;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #7c3aed;
}

.form-status {
  padding: 0.2rem 0.625rem;
  border-radius: 9999px;
  font-size: 0.5625rem;
  font-weight: 800;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  border: 1px solid;
}

.form-status--active {
  background-color: #f0fdf4;
  color: #059669;
  border-color: #dcfce7;
}

.form-status--draft {
  background-color: #fffbeb;
  color: #d97706;
  border-color: #fef3c7;
}

.form-title {
  font-size: 1rem;
  font-weight: 700;
  color: #1c0845;
  margin: 0 0 0.5rem;
}

.form-description {
  font-size: 0.8125rem;
  color: #5f527a;
  margin: 0 0 1.25rem;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
  line-height: 1.5;
}

.form-meta {
  display: flex;
  align-items: center;
  gap: 1rem;
  flex-wrap: wrap;
}

.meta-item {
  display: flex;
  align-items: center;
  gap: 0.375rem;
  font-size: 0.6875rem;
  color: #5f527a;
  font-weight: 600;
}

.meta-icon {
  width: 0.875rem;
  height: 0.875rem;
  color: #7c3aed;
}

/* ===== Card Footer ===== */
.form-card-footer {
  padding: 0.75rem 1.5rem 1.25rem;
  display: flex;
  gap: 0.5rem;
  border-top: 1px solid #f3f2f5;
}

.btn-edit {
  flex: 1;
  padding: 0.5rem;
  border-radius: 0.5rem;
  border: 1px solid #e8e5ee;
  color: #1c0845;
  font-size: 0.6875rem;
  font-weight: 700;
  background-color: #fff;
  cursor: pointer;
  transition: all 0.2s ease;
  font-family: inherit;
}

.btn-edit:hover {
  background-color: #f8f7fa;
}

.btn-duplicate,
.btn-delete {
  padding: 0.5rem 0.75rem;
  border-radius: 0.5rem;
  border: 1px solid #e8e5ee;
  background-color: #fff;
  cursor: pointer;
  transition: all 0.2s ease;
  display: flex;
  align-items: center;
  justify-content: center;
}

.btn-duplicate {
  color: #5f527a;
}

.btn-duplicate:hover {
  color: #7c3aed;
  background-color: #f3e8ff;
  border-color: #e9d5ff;
}

.btn-delete {
  color: #5f527a;
}

.btn-delete:hover {
  color: #dc2626;
  background-color: #fef2f2;
  border-color: #fee2e2;
}

.action-icon {
  width: 0.875rem;
  height: 0.875rem;
}

/* ===== Add Card ===== */
.form-card--add {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  border: 2px dashed #e8e5ee;
  background-color: transparent;
  cursor: pointer;
  min-height: 200px;
  font-family: inherit;
  padding: 2rem;
}

.form-card--add:hover {
  border-color: rgba(124, 58, 237, 0.4);
  background-color: rgba(243, 232, 255, 0.15);
}

.add-icon {
  width: 3.5rem;
  height: 3.5rem;
  border-radius: 1rem;
  background-color: #f8f7fa;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #5f527a;
  margin-bottom: 0.75rem;
  transition: all 0.2s ease;
}

.form-card--add:hover .add-icon {
  background-color: #f3e8ff;
  color: #7c3aed;
}

.add-label {
  font-size: 0.8125rem;
  font-weight: 600;
  color: #5f527a;
  margin: 0;
}

.form-card--add:hover .add-label {
  color: #7c3aed;
}

/* ===== Info Box ===== */
.info-box {
  background-color: rgba(224, 231, 255, 0.25);
  border: 1px solid #c7d2fe;
  padding: 1.25rem;
  border-radius: 1rem;
  display: flex;
  align-items: flex-start;
  gap: 0.875rem;
}

.info-icon-wrapper {
  width: 2.25rem;
  height: 2.25rem;
  background-color: #fff;
  border-radius: 0.5rem;
  display: flex;
  align-items: center;
  justify-content: center;
  border: 1px solid #c7d2fe;
  flex-shrink: 0;
}

.info-icon {
  width: 1.125rem;
  height: 1.125rem;
  color: #7c3aed;
}

.info-title {
  font-size: 0.8125rem;
  font-weight: 700;
  color: #1c0845;
  margin: 0 0 0.25rem;
}

.info-description {
  font-size: 0.6875rem;
  color: #5f527a;
  line-height: 1.5;
  margin: 0;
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

.form-input,
.form-textarea {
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

.form-textarea {
  resize: vertical;
  min-height: 5rem;
}

.form-input:focus,
.form-textarea:focus {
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