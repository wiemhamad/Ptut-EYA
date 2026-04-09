<template>
  <div class="page-container">
    <!-- Page Header -->
    <div class="page-header">
      <div>
        <h2 class="page-title">Gestion des étudiants</h2>
        <p class="page-subtitle">
          Importez, consultez et gérez la liste des étudiants par promotion.
        </p>
      </div>

      <div class="button-group">
        <button class="btn-secondary" id="btn-import-csv">
          <Upload class="btn-icon" />
          Importer CSV/Excel
        </button>
        <button class="btn-primary" id="btn-add-student" @click="showAddModal = true">
          <Plus class="btn-icon" />
          Ajouter un étudiant
        </button>
      </div>
    </div>

    <!-- Filters -->
    <div class="filters-bar">
      <div class="filter-group">
        <label class="filter-label">Promotion</label>
        <select v-model="selectedPromo" class="filter-select" id="filter-promo">
          <option value="">Toutes les promotions</option>
          <option v-for="p in promotions" :key="p" :value="p">{{ p }}</option>
        </select>
      </div>
      <div class="filter-group">
        <label class="filter-label">Parcours</label>
        <select v-model="selectedParcours" class="filter-select" id="filter-parcours">
          <option value="">Tous les parcours</option>
          <option v-for="p in parcours" :key="p" :value="p">{{ p }}</option>
        </select>
      </div>
      <div class="filter-stats">
        <span class="stats-count">{{ filteredStudents.length }}</span>
        <span class="stats-label">étudiant(s)</span>
      </div>
    </div>

    <!-- Students Table -->
    <div class="table-container" v-if="filteredStudents.length > 0">
      <table class="students-table">
        <thead>
          <tr>
            <th class="th-name">Nom</th>
            <th class="th-email">Email</th>
            <th class="th-promo">Promotion</th>
            <th class="th-parcours">Parcours</th>
            <th class="th-actions">Actions</th>
          </tr>
        </thead>
        <tbody>
          <tr
            v-for="student in filteredStudents"
            :key="student.id"
            class="table-row"
          >
            <td class="td-name">
              <div class="student-avatar">
                {{ student.firstName.charAt(0) }}{{ student.lastName.charAt(0) }}
              </div>
              <div class="student-info">
                <span class="student-fullname">{{ student.lastName }} {{ student.firstName }}</span>
              </div>
            </td>
            <td class="td-email">
              <Mail class="td-icon" />
              {{ student.email }}
            </td>
            <td class="td-promo">
              <span class="promo-badge">{{ student.promotion }}</span>
            </td>
            <td class="td-parcours">
              <span v-if="student.parcours" class="parcours-badge">{{ student.parcours }}</span>
              <span v-else class="parcours-empty">—</span>
            </td>
            <td class="td-actions">
              <button class="action-btn" title="Modifier">
                <Edit3 class="action-icon" />
              </button>
              <button class="action-btn action-btn--danger" title="Supprimer">
                <Trash2 class="action-icon" />
              </button>
            </td>
          </tr>
        </tbody>
      </table>
    </div>

    <!-- Empty State / Drop Zone -->
    <div v-else class="empty-state">
      <div
        @dragover.prevent="isDragging = true"
        @dragleave.prevent="isDragging = false"
        @drop.prevent="handleDrop"
        class="drop-zone"
        :class="{ 'drop-zone--active': isDragging }"
      >
        <div class="drop-icon" :class="{ 'drop-icon--active': isDragging }">
          <FileSpreadsheet class="h-10 w-10" />
        </div>
        <h3 class="drop-title">Glissez-déposez votre fichier ici</h3>
        <p class="drop-subtitle">Formats acceptés : CSV, Excel (.xlsx, .xls)</p>
        <button @click="$refs.fileInput.click()" class="btn-secondary">
          Parcourir les fichiers
        </button>
        <input
          type="file"
          ref="fileInput"
          class="hidden"
          accept=".csv, .xlsx, .xls"
          @change="handleFileSelect"
        />
      </div>
    </div>

    <!-- Info Box -->
    <div class="info-box">
      <div class="info-icon-wrapper">
        <Info class="info-icon" />
      </div>
      <p class="info-text">
        <span class="info-label">Format attendu :</span>
        Nom, Prénom, Email, Promotion (FIE1-5 ou FIA), Parcours (optionnel)
      </p>
    </div>

    <!-- Add Student Modal -->
    <Transition name="fade">
      <div v-if="showAddModal" class="modal-overlay" @click.self="showAddModal = false">
        <div class="modal-content">
          <button @click="showAddModal = false" class="modal-close" id="modal-close-student">
            <X class="h-5 w-5" />
          </button>

          <div class="modal-header">
            <div class="modal-icon-wrapper">
              <UserPlus class="h-5 w-5" />
            </div>
            <h3 class="modal-title">Ajouter un étudiant</h3>
          </div>

          <div class="modal-form">
            <div class="form-row">
              <div class="form-group">
                <label class="form-label">Nom</label>
                <input type="text" class="form-input" placeholder="Nom de famille" id="input-lastname" />
              </div>
              <div class="form-group">
                <label class="form-label">Prénom</label>
                <input type="text" class="form-input" placeholder="Prénom" id="input-firstname" />
              </div>
            </div>
            <div class="form-group">
              <label class="form-label">Email</label>
              <input type="email" class="form-input" placeholder="email@univ-jfc.fr" id="input-email" />
            </div>
            <div class="form-row">
              <div class="form-group">
                <label class="form-label">Promotion</label>
                <select class="form-input" id="input-promo">
                  <option value="">Sélectionner</option>
                  <option v-for="p in promotions" :key="p" :value="p">{{ p }}</option>
                </select>
              </div>
              <div class="form-group">
                <label class="form-label">Parcours</label>
                <input type="text" class="form-input" placeholder="Optionnel" id="input-parcours" />
              </div>
            </div>

            <div class="modal-actions">
              <button @click="showAddModal = false" class="btn-cancel">Annuler</button>
              <button class="btn-primary" id="btn-save-student">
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
import { ref, computed } from 'vue';
import {
  Upload, Plus, FileSpreadsheet, Info, Mail, Edit3,
  Trash2, X, UserPlus, Save
} from 'lucide-vue-next';

const isDragging = ref(false);
const fileInput = ref(null);
const showAddModal = ref(false);
const selectedPromo = ref('');
const selectedParcours = ref('');

const promotions = ['FIE 1', 'FIE 2', 'FIE 3', 'FIE 4', 'FIE 5', 'FIA'];
const parcours = ['IRA', 'BDA', 'ISS'];

// Données fictives
const students = ref([
  { id: 1, firstName: 'Léa', lastName: 'Martin', email: 'lea.martin@univ-jfc.fr', promotion: 'FIE 3', parcours: 'IRA' },
  { id: 2, firstName: 'Hugo', lastName: 'Dupont', email: 'hugo.dupont@univ-jfc.fr', promotion: 'FIE 3', parcours: 'BDA' },
  { id: 3, firstName: 'Emma', lastName: 'Leroy', email: 'emma.leroy@univ-jfc.fr', promotion: 'FIE 2', parcours: null },
  { id: 4, firstName: 'Lucas', lastName: 'Moreau', email: 'lucas.moreau@univ-jfc.fr', promotion: 'FIE 3', parcours: 'ISS' },
  { id: 5, firstName: 'Chloé', lastName: 'Bernard', email: 'chloe.bernard@univ-jfc.fr', promotion: 'FIE 4', parcours: null },
  { id: 6, firstName: 'Nathan', lastName: 'Petit', email: 'nathan.petit@univ-jfc.fr', promotion: 'FIA', parcours: null },
  { id: 7, firstName: 'Julie', lastName: 'Robert', email: 'julie.robert@univ-jfc.fr', promotion: 'FIE 1', parcours: null },
  { id: 8, firstName: 'Théo', lastName: 'Richard', email: 'theo.richard@univ-jfc.fr', promotion: 'FIE 5', parcours: 'IRA' },
]);

const filteredStudents = computed(() => {
  return students.value.filter(s => {
    const matchPromo = !selectedPromo.value || s.promotion === selectedPromo.value;
    const matchParcours = !selectedParcours.value || s.parcours === selectedParcours.value;
    return matchPromo && matchParcours;
  });
});

const handleDrop = (e) => {
  isDragging.value = false;
  const files = e.dataTransfer.files;
  if (files.length > 0) {
    console.log('Fichier déposé :', files[0].name);
  }
};

const handleFileSelect = (e) => {
  const file = e.target.files[0];
  if (file) {
    console.log('Fichier sélectionné :', file.name);
  }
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

.button-group {
  display: flex;
  align-items: center;
  gap: 0.625rem;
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

.btn-secondary {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.625rem 1.25rem;
  border-radius: 0.625rem;
  border: 1.5px solid #2f0d73;
  color: #2f0d73;
  font-size: 0.8125rem;
  font-weight: 700;
  background-color: #fff;
  cursor: pointer;
  transition: all 0.2s ease;
  font-family: inherit;
}

.btn-secondary:hover { background-color: #f8f7fa; }
.btn-secondary:active { transform: scale(0.97); }

.btn-icon {
  width: 1rem;
  height: 1rem;
}

/* ===== Filters ===== */
.filters-bar {
  display: flex;
  align-items: flex-end;
  gap: 1rem;
  flex-wrap: wrap;
}

.filter-group {
  display: flex;
  flex-direction: column;
  gap: 0.375rem;
}

.filter-label {
  font-size: 0.625rem;
  font-weight: 800;
  color: #5f527a;
  text-transform: uppercase;
  letter-spacing: 0.08em;
}

.filter-select {
  padding: 0.5rem 0.75rem;
  background-color: #f8f7fa;
  border: 1px solid #e4e0eb;
  border-radius: 0.5rem;
  font-size: 0.8125rem;
  color: #1c0845;
  outline: none;
  font-family: inherit;
  transition: all 0.2s ease;
  min-width: 180px;
}

.filter-select:focus {
  border-color: #7c3aed;
  box-shadow: 0 0 0 3px rgba(124, 58, 237, 0.1);
}

.filter-stats {
  margin-left: auto;
  display: flex;
  align-items: baseline;
  gap: 0.375rem;
}

.stats-count {
  font-size: 1.25rem;
  font-weight: 800;
  color: #2f0d73;
}

.stats-label {
  font-size: 0.75rem;
  color: #5f527a;
  font-weight: 500;
}

/* ===== Table ===== */
.table-container {
  overflow-x: auto;
  border-radius: 0.75rem;
  border: 1px solid #e8e5ee;
}

.students-table {
  width: 100%;
  border-collapse: collapse;
  font-size: 0.8125rem;
}

.students-table th {
  text-align: left;
  padding: 0.875rem 1rem;
  font-size: 0.625rem;
  font-weight: 800;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  color: #5f527a;
  background-color: #f8f7fa;
  border-bottom: 1px solid #e8e5ee;
}

.students-table td {
  padding: 0.875rem 1rem;
  border-bottom: 1px solid #f3f2f5;
  color: #1c0845;
}

.table-row {
  transition: background-color 0.15s ease;
}

.table-row:hover {
  background-color: #faf9fc;
}

.table-row:last-child td {
  border-bottom: none;
}

.td-name {
  display: flex;
  align-items: center;
  gap: 0.75rem;
}

.student-avatar {
  width: 2.25rem;
  height: 2.25rem;
  border-radius: 0.5rem;
  background: linear-gradient(135deg, #7c3aed, #2f0d73);
  color: #fff;
  font-size: 0.625rem;
  font-weight: 700;
  display: flex;
  align-items: center;
  justify-content: center;
  letter-spacing: 0.05em;
  flex-shrink: 0;
}

.student-fullname {
  font-weight: 600;
  color: #1c0845;
}

.td-email {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  color: #5f527a;
}

.td-icon {
  width: 0.875rem;
  height: 0.875rem;
  color: #9ca3af;
  flex-shrink: 0;
}

.promo-badge {
  display: inline-flex;
  padding: 0.2rem 0.625rem;
  background-color: #f3e8ff;
  color: #7c3aed;
  border-radius: 9999px;
  font-size: 0.6875rem;
  font-weight: 700;
  letter-spacing: 0.03em;
}

.parcours-badge {
  display: inline-flex;
  padding: 0.2rem 0.625rem;
  background-color: #f0fdf4;
  color: #059669;
  border-radius: 9999px;
  font-size: 0.6875rem;
  font-weight: 700;
}

.parcours-empty {
  color: #d1d5db;
}

.td-actions {
  display: flex;
  align-items: center;
  gap: 0.375rem;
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

/* ===== Drop Zone ===== */
.drop-zone {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  border: 2px dashed #e4e0eb;
  border-radius: 1.25rem;
  padding: 3rem;
  transition: all 0.3s ease;
}

.drop-zone:hover {
  border-color: rgba(124, 58, 237, 0.4);
}

.drop-zone--active {
  border-color: #7c3aed;
  background-color: #f3e8ff;
}

.drop-icon {
  width: 4rem;
  height: 4rem;
  border-radius: 0.75rem;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 1.25rem;
  background-color: #f8f7fa;
  color: #5f527a;
  transition: all 0.3s ease;
}

.drop-zone:hover .drop-icon {
  background-color: #f3e8ff;
  color: #7c3aed;
}

.drop-icon--active {
  background-color: #7c3aed !important;
  color: #fff !important;
}

.drop-title {
  font-size: 1.125rem;
  font-weight: 700;
  color: #1c0845;
  margin: 0 0 0.375rem;
}

.drop-subtitle {
  font-size: 0.8125rem;
  color: #5f527a;
  margin: 0 0 1.5rem;
  font-weight: 500;
}

.hidden { display: none; }

/* ===== Info Box ===== */
.info-box {
  display: flex;
  align-items: center;
  gap: 0.875rem;
  background-color: #f8f7fa;
  border: 1px solid #e8e5ee;
  border-radius: 0.75rem;
  padding: 1rem 1.25rem;
}

.info-icon-wrapper {
  padding: 0.5rem;
  background-color: #fff;
  border: 1px solid #e8e5ee;
  border-radius: 0.5rem;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.info-icon {
  width: 1.125rem;
  height: 1.125rem;
  color: #2f0d73;
}

.info-text {
  font-size: 0.8125rem;
  color: #5f527a;
  font-weight: 500;
  margin: 0;
  line-height: 1.5;
}

.info-label {
  font-weight: 700;
  color: #1c0845;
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