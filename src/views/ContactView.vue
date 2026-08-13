<template>
  <div class="page">
    <Sidebar />

    <main class="page-shell">
      <!-- Notification -->
      <transition name="fade">
        <div
          v-if="store.notification.show"
          class="toast"
          :class="`toast--${store.notification.type}`"
          role="alert"
        >
          <span class="toast__dot"></span>
          <span class="toast__msg">{{ store.notification.message }}</span>
          <button type="button" class="toast__close" @click="store.hideNotification" aria-label="Dismiss">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <line x1="18" y1="6" x2="6" y2="18"/>
              <line x1="6" y1="6" x2="18" y2="18"/>
            </svg>
          </button>
        </div>
      </transition>

      <!-- Header -->
      <header class="page-header">
        <div>
          <h1 class="page-title">Contacts</h1>
          <span class="page-badge">{{ store.totalContacts }} total</span>
        </div>
      </header>

      <!-- Form -->
      <section class="panel">
        <div class="panel-header">
          <span class="panel-icon">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M16 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/>
              <circle cx="8.5" cy="7" r="4"/>
              <line x1="20" y1="8" x2="20" y2="14"/>
              <line x1="23" y1="11" x2="17" y2="11"/>
            </svg>
          </span>
          <h2 class="panel-title">{{ store.isEditing ? 'Edit contact' : 'Add new contact' }}</h2>
        </div>

        <form class="form-grid" @submit.prevent="handleSubmit">
          <div class="field">
            <label for="firstName" class="field-label">First name <span class="req">*</span></label>
            <input
              id="firstName"
              type="text"
              class="field-input"
              :class="{ 'field-input--error': store.errors.firstName }"
              v-model="store.formData.firstName"
              placeholder="Jane"
            />
            <p v-if="store.errors.firstName" class="field-error">{{ store.errors.firstName }}</p>
          </div>

          <div class="field">
            <label for="lastName" class="field-label">Last name <span class="req">*</span></label>
            <input
              id="lastName"
              type="text"
              class="field-input"
              :class="{ 'field-input--error': store.errors.lastName }"
              v-model="store.formData.lastName"
              placeholder="Doe"
            />
            <p v-if="store.errors.lastName" class="field-error">{{ store.errors.lastName }}</p>
          </div>

          <div class="field">
            <label for="phone" class="field-label">Phone number <span class="req">*</span></label>
            <input
              id="phone"
              type="tel"
              class="field-input"
              :class="{ 'field-input--error': store.errors.phone }"
              v-model="store.formData.phone"
              placeholder="09123456789"
            />
            <p class="field-hint" v-if="!store.errors.phone">Must be 11 digits</p>
            <p v-else class="field-error">{{ store.errors.phone }}</p>
          </div>

          <div class="field">
            <label for="email" class="field-label">Email</label>
            <input
              id="email"
              type="email"
              class="field-input"
              :class="{ 'field-input--error': store.errors.email }"
              v-model="store.formData.email"
              placeholder="jane@email.com"
            />
            <p v-if="store.errors.email" class="field-error">{{ store.errors.email }}</p>
          </div>

          <div class="field field--full">
            <label for="address" class="field-label">Address</label>
            <textarea
              id="address"
              class="field-input field-textarea"
              v-model="store.formData.address"
              rows="2"
              placeholder="Street, city, postal code"
            ></textarea>
          </div>

          <div class="form-actions field--full">
            <button type="submit" class="btn btn--primary">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z"/>
                <polyline points="17 21 17 13 7 13 7 21"/>
                <polyline points="7 3 7 8 15 8"/>
              </svg>
              {{ store.submitButtonText }}
            </button>
            <button type="button" class="btn btn--ghost" @click="store.resetForm">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <polyline points="1 4 1 10 7 10"/>
                <path d="M3.51 15a9 9 0 1 0 2.13-9.36L1 10"/>
              </svg>
              Clear
            </button>
            <button
              v-if="store.isEditing"
              type="button"
              class="btn btn--warn"
              @click="store.resetForm"
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <circle cx="12" cy="12" r="10"/>
                <line x1="15" y1="9" x2="9" y2="15"/>
                <line x1="9" y1="9" x2="15" y2="15"/>
              </svg>
              Cancel edit
            </button>
          </div>
        </form>
      </section>

      <!-- Contacts list -->
      <section class="panel">
        <div class="panel-header panel-header--split">
          <div class="panel-header">
            <span class="panel-icon">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <line x1="8" y1="6" x2="21" y2="6"/>
                <line x1="8" y1="12" x2="21" y2="12"/>
                <line x1="8" y1="18" x2="21" y2="18"/>
                <line x1="3" y1="6" x2="3.01" y2="6"/>
                <line x1="3" y1="12" x2="3.01" y2="12"/>
                <line x1="3" y1="18" x2="3.01" y2="18"/>
              </svg>
            </span>
            <h2 class="panel-title">Contacts list</h2>
          </div>
          <div class="panel-tools">
            <div class="search-box">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <circle cx="11" cy="11" r="8"/>
                <line x1="21" y1="21" x2="16.65" y2="16.65"/>
              </svg>
              <input type="text" v-model="store.searchQuery" placeholder="Search contacts…" />
            </div>
            <button
              v-if="store.totalContacts > 0"
              class="btn btn--danger btn--sm"
              @click="store.deleteAllContacts"
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <polyline points="3 6 5 6 21 6"/>
                <path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/>
                <path d="M10 11v6"/><path d="M14 11v6"/>
                <path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2"/>
              </svg>
              Delete all
            </button>
          </div>
        </div>

        <div class="table-wrap">
          <table class="contacts-table">
            <thead>
              <tr>
                <th class="col-idx">#</th>
                <th>First name</th>
                <th>Last name</th>
                <th>Phone</th>
                <th>Email</th>
                <th>Address</th>
                <th class="col-actions">Actions</th>
              </tr>
            </thead>
            <tbody>
              <tr v-if="store.filteredContacts.length === 0">
                <td colspan="7" class="empty-state">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6">
                    <path d="M21 8a2 2 0 0 0-2-2h-3l-2-2H10L8 6H5a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2z"/>
                  </svg>
                  <span>{{ store.searchQuery ? 'No results found' : 'No contacts yet' }}</span>
                </td>
              </tr>
              <tr v-for="(contact, index) in store.filteredContacts" :key="contact.id">
                <td class="col-idx">{{ index + 1 }}</td>
                <td class="cell-strong">{{ contact.firstName }}</td>
                <td class="cell-strong">{{ contact.lastName }}</td>
                <td>{{ contact.phone }}</td>
                <td>{{ contact.email || '—' }}</td>
                <td class="cell-muted">{{ contact.address || '—' }}</td>
                <td class="col-actions">
                  <button class="icon-btn icon-btn--edit" @click="store.startEdit(contact.id)" aria-label="Edit">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                      <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/>
                      <path d="M18.5 2.5a2.12 2.12 0 0 1 3 3L12 15l-4 1 1-4z"/>
                    </svg>
                  </button>
                  <button class="icon-btn icon-btn--delete" @click="store.deleteContact(contact.id)" aria-label="Delete">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                      <polyline points="3 6 5 6 21 6"/>
                      <path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/>
                      <path d="M10 11v6"/><path d="M14 11v6"/>
                    </svg>
                  </button>
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        <div v-if="store.totalContacts > 0" class="table-footer">
          Showing {{ store.filteredContacts.length }} of {{ store.totalContacts }} contacts
        </div>
      </section>
    </main>
  </div>
</template>

<script setup>
import { onMounted } from 'vue'
import { useContactsStore } from '../stores/contacts'
import Sidebar from '../components/Sidebar.vue'

const store = useContactsStore()

const handleSubmit = () => {
  if (store.isEditing) {
    store.updateContact()
  } else {
    store.addContact()
  }
}

onMounted(() => {
  store.init()
})
</script>

<style scoped>
@import url('https://fonts.googleapis.com/css2?family=Sora:wght@600;700&family=Inter:wght@400;500;600&display=swap');

.page {
  min-height: 100vh;
  background: radial-gradient(ellipse at 0% 0%, #0b0e1a 0%, #05070e 100%);
  font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
}

.page-shell {
  margin-left: 320px;
  padding: 32px 32px 60px;
  color: #e2e6f5;
}

/* ─── Header ────────────────────────────────────── */
.page-header {
  display: flex;
  align-items: center;
  margin-bottom: 24px;
  padding-bottom: 20px;
  border-bottom: 1px solid rgba(255, 255, 255, 0.06);
}
.page-title {
  font-family: 'Sora', 'Inter', sans-serif;
  font-size: 1.7rem;
  font-weight: 700;
  background: linear-gradient(135deg, #f0f2ff 0%, #a8b5e0 100%);
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
  letter-spacing: -0.5px;
  margin: 0 0 6px 0;
}
.page-badge {
  font-size: 0.7rem;
  font-weight: 600;
  color: #b6a7f0;
  background: rgba(139, 92, 246, 0.15);
  border: 1px solid rgba(139, 92, 246, 0.18);
  padding: 3px 12px;
  border-radius: 100px;
}

/* ─── Toast / notification ──────────────────────── */
.toast {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 13px 16px;
  border-radius: 14px;
  margin-bottom: 20px;
  background: rgba(255, 255, 255, 0.04);
  border: 1px solid rgba(255, 255, 255, 0.08);
  backdrop-filter: blur(10px);
}
.toast__dot { width: 8px; height: 8px; border-radius: 50%; flex-shrink: 0; }
.toast__msg { flex: 1; font-size: 0.88rem; color: #e2e6f5; }
.toast__close {
  background: none; border: none; cursor: pointer; color: #8891b0;
  display: flex; padding: 2px;
}
.toast__close svg { width: 16px; height: 16px; }
.toast--success .toast__dot { background: #4ade80; box-shadow: 0 0 8px rgba(74,222,128,.7); }
.toast--danger .toast__dot { background: #f87171; box-shadow: 0 0 8px rgba(248,113,113,.7); }
.toast--warning .toast__dot { background: #fbbf24; box-shadow: 0 0 8px rgba(251,191,36,.7); }
.toast--info .toast__dot { background: #4f8cf7; box-shadow: 0 0 8px rgba(79,140,247,.7); }
.fade-enter-active, .fade-leave-active { transition: opacity .2s ease; }
.fade-enter-from, .fade-leave-to { opacity: 0; }

/* ─── Panel shell ───────────────────────────────── */
.panel {
  background: rgba(255, 255, 255, 0.03);
  backdrop-filter: blur(20px);
  border: 1px solid rgba(255, 255, 255, 0.06);
  border-radius: 24px;
  padding: 26px 28px;
  margin-bottom: 24px;
  box-shadow: 0 20px 45px -18px rgba(0, 0, 0, 0.7);
}
.panel-header {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 20px;
}
.panel-header--split {
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 14px;
}
.panel-icon {
  width: 34px;
  height: 34px;
  border-radius: 10px;
  background: rgba(139, 92, 246, 0.15);
  color: #b6a7f0;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}
.panel-icon svg { width: 17px; height: 17px; }
.panel-title {
  font-family: 'Sora', 'Inter', sans-serif;
  font-size: 1.02rem;
  font-weight: 600;
  color: #f0f2ff;
  margin: 0;
}

/* ─── Form ──────────────────────────────────────── */
.form-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 18px 20px;
}
.field--full { grid-column: 1 / -1; }
.field { display: flex; flex-direction: column; gap: 6px; }
.field-label {
  font-size: 0.76rem;
  font-weight: 600;
  color: #8891b0;
  text-transform: uppercase;
  letter-spacing: 0.4px;
}
.req { color: #f87171; }
.field-input {
  background: rgba(255, 255, 255, 0.04);
  border: 1px solid rgba(255, 255, 255, 0.08);
  border-radius: 12px;
  padding: 11px 14px;
  color: #f0f2ff;
  font-size: 0.88rem;
  font-family: inherit;
  transition: border-color 0.2s ease, background 0.2s ease;
}
.field-input::placeholder { color: #576082; }
.field-input:focus {
  outline: none;
  border-color: rgba(139, 92, 246, 0.5);
  background: rgba(139, 92, 246, 0.06);
}
.field-input--error { border-color: rgba(248, 113, 113, 0.6); }
.field-textarea { resize: vertical; min-height: 60px; }
.field-hint { font-size: 0.72rem; color: #576082; }
.field-error { font-size: 0.72rem; color: #f87171; }

/* ─── Buttons ───────────────────────────────────── */
.form-actions {
  display: flex;
  gap: 10px;
  flex-wrap: wrap;
  margin-top: 4px;
}
.btn {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 10px 18px;
  border-radius: 12px;
  font-size: 0.84rem;
  font-weight: 600;
  border: 1px solid transparent;
  cursor: pointer;
  transition: transform 0.15s ease, background 0.2s ease, border-color 0.2s ease;
  font-family: inherit;
}
.btn svg { width: 15px; height: 15px; }
.btn:hover { transform: translateY(-1px); }
.btn--primary {
  background: linear-gradient(135deg, #8b5cf6, #6d4cf0);
  color: #fff;
  box-shadow: 0 10px 25px -8px rgba(139, 92, 246, 0.6);
}
.btn--ghost {
  background: rgba(255, 255, 255, 0.04);
  color: #c8cee8;
  border-color: rgba(255, 255, 255, 0.08);
}
.btn--warn {
  background: rgba(251, 191, 36, 0.12);
  color: #fbbf24;
  border-color: rgba(251, 191, 36, 0.2);
}
.btn--danger {
  background: rgba(248, 113, 113, 0.12);
  color: #f87171;
  border-color: rgba(248, 113, 113, 0.2);
}
.btn--sm { padding: 8px 14px; font-size: 0.78rem; }

/* ─── Search box ────────────────────────────────── */
.panel-tools {
  display: flex;
  align-items: center;
  gap: 10px;
  flex-wrap: wrap;
}
.search-box {
  display: flex;
  align-items: center;
  gap: 8px;
  background: rgba(255, 255, 255, 0.04);
  border: 1px solid rgba(255, 255, 255, 0.08);
  border-radius: 12px;
  padding: 8px 12px;
  width: 220px;
}
.search-box svg { width: 15px; height: 15px; color: #6f7a9e; flex-shrink: 0; }
.search-box input {
  background: none;
  border: none;
  outline: none;
  color: #e2e6f5;
  font-size: 0.82rem;
  width: 100%;
  font-family: inherit;
}
.search-box input::placeholder { color: #576082; }

/* ─── Table ─────────────────────────────────────── */
/* Scoped to its own class (not .table) to avoid colliding with
   Bootstrap's .table, which sets its own light --bs-table-bg /
   --bs-table-color and was overriding this to a white box. */
.table-wrap {
  overflow-x: auto;
  border-radius: 14px;
  background: #10162e;
  border: 1px solid rgba(255, 255, 255, 0.08);
}
.contacts-table {
  width: 100%;
  border-collapse: collapse;
  font-size: 0.88rem;
  background: #10162e;
  color: #eef1fb;
  --bs-table-bg: transparent;
  --bs-table-color: #eef1fb;
  --bs-table-striped-bg: transparent;
  --bs-table-hover-bg: transparent;
}
.contacts-table thead {
  background: rgba(139, 92, 246, 0.1);
  border-bottom: 1px solid rgba(255, 255, 255, 0.14);
}
.contacts-table th {
  text-align: left;
  padding: 14px 16px;
  font-size: 0.72rem;
  font-weight: 800;
  text-transform: uppercase;
  letter-spacing: 0.6px;
  color: #c8cee8;
  white-space: nowrap;
  background: transparent;
}
.contacts-table td {
  padding: 14px 16px;
  border-bottom: 1px solid rgba(255, 255, 255, 0.08);
  color: #eef1fb;
  font-weight: 500;
  background: #10162e;
}
.contacts-table tbody tr { transition: background 0.15s ease; }
.contacts-table tbody tr:hover td { background: rgba(255, 255, 255, 0.05); }
.contacts-table tbody tr:last-child td { border-bottom: none; }
.col-idx { width: 40px; color: #7d87ab; font-weight: 600; }
.col-actions { width: 100px; text-align: right; }
.cell-strong { font-weight: 700; color: #ffffff; }
.cell-muted { color: #a6adc9; }

.empty-state {
  text-align: center;
  padding: 50px 16px !important;
  color: #576082;
}
.empty-state svg { width: 40px; height: 40px; margin: 0 auto 10px; display: block; opacity: 0.5; }

.icon-btn {
  width: 32px;
  height: 32px;
  border-radius: 9px;
  border: 1px solid rgba(255, 255, 255, 0.07);
  background: rgba(255, 255, 255, 0.03);
  color: #b0b8d4;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  margin-left: 6px;
  transition: all 0.15s ease;
}
.icon-btn svg { width: 14px; height: 14px; }
.icon-btn--edit:hover { color: #6d9cfa; border-color: rgba(79, 140, 247, 0.3); background: rgba(79, 140, 247, 0.1); }
.icon-btn--delete:hover { color: #f87171; border-color: rgba(248, 113, 113, 0.3); background: rgba(248, 113, 113, 0.1); }

.table-footer {
  margin-top: 14px;
  font-size: 0.76rem;
  color: #6f7a9e;
}

/* ─── Responsive ────────────────────────────────── */
@media (max-width: 767.98px) {
  .page-shell {
    margin-left: 0;
    padding: 88px 18px 50px;
  }
  .form-grid { grid-template-columns: 1fr; }
  .search-box { width: 100%; }
  .panel { padding: 20px; border-radius: 20px; }
}

@media (min-width: 768px) and (max-width: 1023.98px) {
  .page-shell { margin-left: 320px; padding: 26px 22px 50px; }
  .form-grid { grid-template-columns: 1fr; }
}
</style>