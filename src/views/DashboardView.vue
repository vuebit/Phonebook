<template>
  <div class="dashboard-page">
    <Sidebar />

    <main class="main-content">
      <!-- Header -->
      <header class="dashboard-header">
        <div class="header-left">
          <h1 class="page-title">Dashboard</h1>
          <span class="header-badge">Contact Management</span>
        </div>
        <div class="header-right">
          <div class="date-display">
            <span class="date-icon">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <rect x="3" y="4" width="18" height="18" rx="2"/>
                <line x1="16" y1="2" x2="16" y2="6"/>
                <line x1="8" y1="2" x2="8" y2="6"/>
                <line x1="3" y1="10" x2="21" y2="10"/>
              </svg>
            </span>
            {{ currentDate }}
          </div>
        </div>
      </header>

      <!-- Stats Cards -->
      <section class="stats-grid">
        <div class="stat-card stat-card--blue">
          <div class="stat-card__glow"></div>
          <div class="stat-card__icon-wrapper">
            <svg class="stat-card__icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
              <circle cx="9" cy="7" r="4" />
              <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
              <path d="M16 3.13a4 4 0 0 1 0 7.75" />
            </svg>
          </div>
          <div class="stat-card__content">
            <p class="stat-card__label">Total Contacts</p>
            <p class="stat-card__value">{{ totalContacts }}</p>
          </div>
          <div class="stat-card__trend stat-card__trend--up"><span>+12%</span></div>
        </div>

        <div class="stat-card stat-card--green">
          <div class="stat-card__glow"></div>
          <div class="stat-card__icon-wrapper">
            <svg class="stat-card__icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M16 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
              <circle cx="8.5" cy="7" r="4" />
              <line x1="20" y1="8" x2="20" y2="14" />
              <line x1="23" y1="11" x2="17" y2="11" />
            </svg>
          </div>
          <div class="stat-card__content">
            <p class="stat-card__label">New (Last 7 Days)</p>
            <p class="stat-card__value">{{ newContacts }}</p>
          </div>
          <div class="stat-card__trend stat-card__trend--up"><span>+8%</span></div>
        </div>

        <div class="stat-card stat-card--amber">
          <div class="stat-card__glow"></div>
          <div class="stat-card__icon-wrapper">
            <svg class="stat-card__icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <circle cx="12" cy="12" r="10" />
              <polyline points="12 6 12 12 16 14" />
            </svg>
          </div>
          <div class="stat-card__content">
            <p class="stat-card__label">Last Update</p>
            <p class="stat-card__value stat-card__value--small">{{ lastUpdate }}</p>
          </div>
          <div class="stat-card__trend stat-card__trend--neutral"><span>● Live</span></div>
        </div>
      </section>

      <!-- Preview Card (3 lines) in the corner -->
      <div class="phonebook-preview" @click="openPhonebook">
        <div class="preview-header">
          <span>Phonebook</span>
          <span class="preview-badge">{{ totalContacts }}</span>
        </div>
        <div class="preview-rows">
          <div v-if="contactStore.contacts.length === 0" class="preview-empty">
            No contacts
          </div>
          <div
            v-for="(contact, index) in contactStore.contacts.slice(0, 3)"
            :key="contact.id || index"
            class="preview-row"
          >
            <span class="preview-name">{{ contact.name || '—' }}</span>
            <span class="preview-phone">{{ contact.phone || '—' }}</span>
          </div>
          <div v-if="contactStore.contacts.length > 3" class="preview-more">
            + {{ contactStore.contacts.length - 3 }} more
          </div>
        </div>
      </div>

      <!-- Modal / Full Phonebook -->
      <div v-if="showPhonebook" class="modal-overlay" @click.self="closePhonebook">
        <div class="modal-content">
          <div class="modal-header">
            <h3>Full Phonebook</h3>
            <button class="modal-close" @click="closePhonebook" aria-label="Close">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <line x1="18" y1="6" x2="6" y2="18"/>
                <line x1="6" y1="6" x2="18" y2="18"/>
              </svg>
            </button>
          </div>
          <div class="table-responsive">
            <table class="contacts-table">
              <thead>
                <tr>
                  <th>#</th>
                  <th>Name</th>
                  <th>Email</th>
                  <th>Phone</th>
                  <th>Created At</th>
                </tr>
              </thead>
              <tbody>
                <tr v-if="contactStore.contacts.length === 0">
                  <td colspan="5" class="empty-state">No contacts found</td>
                </tr>
                <tr v-for="(contact, index) in contactStore.contacts" :key="contact.id || index">
                  <td>{{ index + 1 }}</td>
                  <td>{{ contact.name || '—' }}</td>
                  <td>{{ contact.email || '—' }}</td>
                  <td>{{ contact.phone || '—' }}</td>
                  <td>{{ formatDate(contact.createdAt) }}</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </main>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import type { Contact } from '../types'
import Sidebar from '../components/Sidebar.vue'
import { useContactsStore } from '@/stores/contacts.ts'

const contactStore = useContactsStore()
const showPhonebook = ref(false)

const totalContacts = computed(() => contactStore.contacts.length)
const newContacts = computed(() => {
  const now = new Date()
  const sevenDaysAgo = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000)
  return contactStore.contacts.filter((c: Contact) => {
    const created = new Date(c.createdAt)
    return created >= sevenDaysAgo && created <= now
  }).length
})

const lastUpdate = computed(() => {
  const contacts = contactStore.contacts
  if (contacts.length === 0) return 'No contacts'
  const sorted = [...contacts].sort((a, b) => {
    const dateA = new Date(a.updatedAt || a.createdAt)
    const dateB = new Date(b.updatedAt || b.createdAt)
    return dateB.getTime() - dateA.getTime()
  })
  const latest = sorted[0]
  const date = new Date(latest.updatedAt || latest.createdAt)
  return date.toLocaleString('en-US', {
    hour: '2-digit',
    minute: '2-digit',
    day: 'numeric',
    month: 'short'
  })
})

const currentDate = new Date().toLocaleDateString('en-US', {
  weekday: 'long',
  year: 'numeric',
  month: 'long',
  day: 'numeric'
})

const formatDate = (date: string | Date) => {
  if (!date) return '—'
  return new Date(date).toLocaleString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  })
}

const openPhonebook = () => { showPhonebook.value = true }
const closePhonebook = () => { showPhonebook.value = false }
</script>

<style scoped>
@import url('https://fonts.googleapis.com/css2?family=Sora:wght@600;700&family=Inter:wght@400;500;600&display=swap');

/* ─── Base ─────────────────────────────────────────── */
.dashboard-page {
  min-height: 100vh;
  background: radial-gradient(ellipse at 0% 0%, #0b0e1a 0%, #05070e 100%);
  font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
}

.main-content {
  margin-left: 320px;
  padding: 32px 32px 60px;
  min-height: 100vh;
  position: relative;
}

/* ─── Header ───────────────────────────────────────── */
.dashboard-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding-bottom: 24px;
  border-bottom: 1px solid rgba(255, 255, 255, 0.05);
  margin-bottom: 28px;
  flex-wrap: wrap;
  gap: 12px;
}
.header-left {
  display: flex;
  align-items: center;
  gap: 16px;
}
.page-title {
  font-family: 'Sora', 'Inter', sans-serif;
  font-size: 1.8rem;
  font-weight: 700;
  background: linear-gradient(135deg, #f0f2ff 0%, #a8b5e0 100%);
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
  letter-spacing: -0.5px;
  margin: 0;
}
.header-badge {
  background: rgba(139, 92, 246, 0.18);
  color: #b6a7f0;
  font-size: 0.7rem;
  font-weight: 600;
  padding: 4px 14px;
  border-radius: 100px;
  border: 1px solid rgba(139, 92, 246, 0.15);
}
.date-display {
  background: rgba(255, 255, 255, 0.04);
  padding: 8px 18px;
  border-radius: 100px;
  border: 1px solid rgba(255, 255, 255, 0.06);
  color: #b0b8d4;
  font-size: 0.85rem;
  font-weight: 500;
  display: flex;
  align-items: center;
  gap: 10px;
  backdrop-filter: blur(4px);
}
.date-icon { display: flex; }
.date-icon svg { width: 15px; height: 15px; }

/* ─── Stats Cards ──────────────────────────────────── */
.stats-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 20px;
  margin-bottom: 32px;
}
.stat-card {
  position: relative;
  background: rgba(255, 255, 255, 0.03);
  border-radius: 20px;
  padding: 24px 26px;
  border: 1px solid rgba(255, 255, 255, 0.05);
  backdrop-filter: blur(8px);
  display: flex;
  align-items: center;
  gap: 18px;
  transition: all 0.35s cubic-bezier(0.25, 0.46, 0.45, 0.94);
  overflow: hidden;
  cursor: default;
}
.stat-card:hover {
  transform: translateY(-4px);
  border-color: rgba(255, 255, 255, 0.12);
  box-shadow: 0 20px 40px -12px rgba(0, 0, 0, 0.6);
}
.stat-card__glow {
  position: absolute;
  top: -50%;
  right: -30%;
  width: 150px;
  height: 150px;
  border-radius: 50%;
  filter: blur(80px);
  opacity: 0.15;
  transition: opacity 0.5s ease;
  pointer-events: none;
}
.stat-card:hover .stat-card__glow { opacity: 0.3; }
.stat-card--blue .stat-card__glow { background: #4f8cf7; }
.stat-card--green .stat-card__glow { background: #34d399; }
.stat-card--amber .stat-card__glow { background: #fbbf24; }

.stat-card__icon-wrapper {
  width: 52px;
  height: 52px;
  border-radius: 14px;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}
.stat-card--blue .stat-card__icon-wrapper { background: rgba(79, 140, 247, 0.15); color: #6d9cfa; }
.stat-card--green .stat-card__icon-wrapper { background: rgba(52, 211, 153, 0.15); color: #4ade80; }
.stat-card--amber .stat-card__icon-wrapper { background: rgba(251, 191, 36, 0.15); color: #fbbf24; }

.stat-card__icon { width: 26px; height: 26px; stroke-width: 1.8; }
.stat-card__content { flex: 1; min-width: 0; }
.stat-card__label {
  font-size: 0.75rem;
  text-transform: uppercase;
  letter-spacing: 0.5px;
  color: #8891b0;
  margin: 0 0 4px 0;
  font-weight: 600;
}
.stat-card__value {
  font-family: 'Sora', 'Inter', sans-serif;
  font-size: 2rem;
  font-weight: 700;
  color: #f0f2ff;
  margin: 0;
  line-height: 1.2;
  letter-spacing: -0.5px;
}
.stat-card__value--small {
  font-size: 1rem;
  font-weight: 500;
  color: #c8cee8;
}
.stat-card__trend {
  font-size: 0.7rem;
  font-weight: 700;
  padding: 4px 12px;
  border-radius: 100px;
  background: rgba(255, 255, 255, 0.04);
  border: 1px solid rgba(255, 255, 255, 0.06);
  flex-shrink: 0;
  align-self: flex-start;
  margin-top: 4px;
}
.stat-card__trend--up {
  color: #4ade80;
  background: rgba(74, 222, 128, 0.08);
  border-color: rgba(74, 222, 128, 0.12);
}
.stat-card__trend--neutral {
  color: #fbbf24;
  background: rgba(251, 191, 36, 0.08);
  border-color: rgba(251, 191, 36, 0.12);
}

/* ─── Phonebook Preview (3 lines in corner) ───────── */
.phonebook-preview {
  position: fixed;
  bottom: 30px;
  right: 30px;
  width: 260px;
  background: rgba(20, 25, 45, 0.85);
  backdrop-filter: blur(16px);
  -webkit-backdrop-filter: blur(16px);
  border: 1px solid rgba(255, 255, 255, 0.08);
  border-radius: 16px;
  padding: 14px 16px;
  box-shadow: 0 20px 40px -10px rgba(0, 0, 0, 0.7);
  cursor: pointer;
  transition: all 0.3s ease;
  z-index: 10;
  user-select: none;
}
.phonebook-preview:hover {
  transform: scale(1.02) translateY(-4px);
  border-color: rgba(139, 92, 246, 0.3);
  box-shadow: 0 24px 50px -8px rgba(0, 0, 0, 0.9);
}

.preview-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 8px;
  font-weight: 600;
  color: #d4daea;
  font-size: 0.85rem;
}
.preview-badge {
  background: rgba(139, 92, 246, 0.2);
  color: #b6a7f0;
  font-size: 0.65rem;
  padding: 2px 10px;
  border-radius: 100px;
}

.preview-rows {
  display: flex;
  flex-direction: column;
  gap: 4px;
}
.preview-row {
  display: flex;
  justify-content: space-between;
  font-size: 0.75rem;
  color: #c8cee8;
  padding: 4px 0;
  border-bottom: 1px solid rgba(255, 255, 255, 0.04);
}
.preview-row:last-child {
  border-bottom: none;
}
.preview-name {
  font-weight: 500;
  color: #e2e6f5;
}
.preview-phone {
  color: #8891b0;
}
.preview-empty {
  color: #6f7a9e;
  font-size: 0.75rem;
  padding: 6px 0;
  text-align: center;
}
.preview-more {
  color: #6d9cfa;
  font-size: 0.7rem;
  font-weight: 500;
  text-align: center;
  margin-top: 2px;
  border-top: 1px dashed rgba(255, 255, 255, 0.06);
  padding-top: 6px;
}

/* ─── Modal / Full Phonebook ───────────────────────── */
.modal-overlay {
  position: fixed;
  top: 0;
  left: 0;
  width: 100vw;
  height: 100vh;
  background: rgba(0, 0, 0, 0.6);
  backdrop-filter: blur(8px);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
  animation: fadeIn 0.25s ease;
}

.modal-content {
  background: rgba(15, 20, 40, 0.95);
  backdrop-filter: blur(24px);
  -webkit-backdrop-filter: blur(24px);
  border: 1px solid rgba(255, 255, 255, 0.08);
  border-radius: 28px;
  padding: 28px 32px;
  max-width: 900px;
  width: 90%;
  max-height: 80vh;
  overflow-y: auto;
  box-shadow: 0 40px 80px -20px rgba(0, 0, 0, 0.8);
  animation: slideUp 0.3s ease;
}
.modal-content::-webkit-scrollbar { width: 4px; }
.modal-content::-webkit-scrollbar-thumb { background: rgba(255, 255, 255, 0.15); border-radius: 10px; }

.modal-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 20px;
}
.modal-header h3 {
  font-family: 'Sora', 'Inter', sans-serif;
  color: #d4daea;
  font-size: 1.1rem;
  font-weight: 600;
  margin: 0;
}
.modal-close {
  background: rgba(255, 255, 255, 0.04);
  border: 1px solid rgba(255, 255, 255, 0.06);
  color: #b0b8d4;
  width: 36px;
  height: 36px;
  border-radius: 50%;
  cursor: pointer;
  transition: all 0.2s ease;
  display: flex;
  align-items: center;
  justify-content: center;
}
.modal-close svg { width: 16px; height: 16px; }
.modal-close:hover {
  background: rgba(255, 70, 70, 0.15);
  border-color: rgba(255, 70, 70, 0.2);
  color: #ff6b6b;
}

/* ─── Table (same as Contacts page) ────────────────── */
.table-responsive {
  overflow-x: auto;
  border-radius: 12px;
}
.contacts-table {
  width: 100%;
  border-collapse: collapse;
  font-size: 0.85rem;
  color: #e2e6f5;
}
.contacts-table thead {
  background: rgba(255, 255, 255, 0.03);
  border-bottom: 1px solid rgba(255, 255, 255, 0.06);
}
.contacts-table th {
  text-align: left;
  padding: 14px 16px;
  font-weight: 600;
  font-size: 0.7rem;
  text-transform: uppercase;
  letter-spacing: 0.5px;
  color: #8891b0;
}
.contacts-table td {
  padding: 14px 16px;
  border-bottom: 1px solid rgba(255, 255, 255, 0.03);
}
.contacts-table tbody tr:hover {
  background: rgba(255, 255, 255, 0.03);
}
.contacts-table .empty-state {
  text-align: center;
  padding: 40px 16px;
  color: #6f7a9e;
  font-style: italic;
}

/* ─── Animations ───────────────────────────────────── */
@keyframes fadeIn {
  from { opacity: 0; }
  to { opacity: 1; }
}
@keyframes slideUp {
  from { transform: translateY(30px) scale(0.96); opacity: 0; }
  to { transform: translateY(0) scale(1); opacity: 1; }
}

/* ─── Responsive ───────────────────────────────────── */
@media (max-width: 1200px) {
  .stats-grid { grid-template-columns: repeat(2, 1fr); }
}

@media (min-width: 768px) and (max-width: 1023.98px) {
  .main-content { margin-left: 320px; padding: 26px 22px 50px; }
}

@media (max-width: 767.98px) {
  .main-content {
    margin-left: 0;
    padding: 88px 18px 50px;
  }
  .stats-grid { grid-template-columns: 1fr; }
  .dashboard-header { flex-direction: column; align-items: stretch; gap: 12px; }
  .header-left { flex-wrap: wrap; }
  .page-title { font-size: 1.4rem; }
  .stat-card { padding: 18px 20px; }
  .stat-card__value { font-size: 1.5rem; }
  .phonebook-preview {
    width: 200px;
    bottom: 16px;
    right: 16px;
    padding: 12px 14px;
  }
  .modal-content {
    padding: 20px 16px;
    max-height: 90vh;
    width: 95%;
  }
  .contacts-table th,
  .contacts-table td { padding: 10px 12px; font-size: 0.75rem; }
}

@media (max-width: 480px) {
  .main-content { padding: 80px 12px 40px; }
  .stat-card { flex-wrap: wrap; gap: 12px; }
  .stat-card__icon-wrapper { width: 44px; height: 44px; }
  .stat-card__icon { width: 22px; height: 22px; }
  .date-display { font-size: 0.75rem; padding: 6px 14px; }
  .phonebook-preview { width: 160px; bottom: 12px; right: 12px; padding: 10px 12px; }
  .preview-row { font-size: 0.65rem; }
}
</style>