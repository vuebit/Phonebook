<template>
  <!-- Hamburger sits OUTSIDE the sidebar's transform context so it never
       gets carried off-screen when the drawer is closed on mobile. -->
  <button
    class="hamburger-btn"
    type="button"
    @click="toggleSidebar"
    :class="{ 'is-active': isOpen }"
    :aria-expanded="isOpen"
    aria-label="Toggle navigation"
  >
    <span class="hamburger-line"></span>
    <span class="hamburger-line"></span>
    <span class="hamburger-line"></span>
  </button>

  <nav class="sidebar" :class="{ 'sidebar-open': isOpen }">
    <div class="sidebar-inner">
      <div class="brand">
        <span class="brand-mark">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/>
          </svg>
        </span>
        <div class="brand-text">
          <span class="brand-title">Phonebook</span>
          <span class="brand-subtitle">Contact Manager</span>
        </div>
      </div>

      <ul class="nav-list">
        <li>
          <router-link to="/" class="nav-link" @click="closeSidebar">
            <span class="nav-icon">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <rect x="3" y="3" width="7" height="7" rx="1.5"/>
                <rect x="14" y="3" width="7" height="7" rx="1.5"/>
                <rect x="3" y="14" width="7" height="7" rx="1.5"/>
                <rect x="14" y="14" width="7" height="7" rx="1.5"/>
              </svg>
            </span>
            <span class="nav-label">Dashboard</span>
          </router-link>
        </li>
        <li>
          <router-link to="/contacts" class="nav-link" @click="closeSidebar">
            <span class="nav-icon">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/>
                <circle cx="9" cy="7" r="4"/>
                <path d="M23 21v-2a4 4 0 0 0-3-3.87"/>
                <path d="M16 3.13a4 4 0 0 1 0 7.75"/>
              </svg>
            </span>
            <span class="nav-label">Contacts</span>
          </router-link>
        </li>
      </ul>

      <div class="sidebar-footer">
        <a href="#" class="nav-link nav-link--logout" @click.prevent="handleLogout">
          <span class="nav-icon">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/>
              <polyline points="16 17 21 12 16 7"/>
              <line x1="21" y1="12" x2="9" y2="12"/>
            </svg>
          </span>
          <span class="nav-label">Log out</span>
        </a>
      </div>
    </div>
  </nav>

  <div v-if="isOpen && isMobile" class="sidebar-overlay" @click="closeSidebar"></div>
</template>

<script setup lang="ts">
import { ref, onMounted, onBeforeUnmount } from 'vue'

const isOpen = ref(false)
const isMobile = ref(false)

const checkDevice = () => {
  const width = window.innerWidth
  const wasMobile = isMobile.value
  isMobile.value = width < 768

  // Sidebar is always visible on tablet/desktop, off-canvas on mobile.
  if (!isMobile.value) {
    isOpen.value = false
  } else if (!wasMobile && isMobile.value) {
    isOpen.value = false
  }
}

const toggleSidebar = () => {
  isOpen.value = !isOpen.value
}

const closeSidebar = () => {
  if (isMobile.value) {
    isOpen.value = false
  }
}

const handleLogout = () => {
  console.log('Logging out')
  if (isMobile.value) {
    isOpen.value = false
  }
}

onMounted(() => {
  checkDevice()
  window.addEventListener('resize', checkDevice)
})

onBeforeUnmount(() => {
  window.removeEventListener('resize', checkDevice)
})
</script>

<style scoped>
@import url('https://fonts.googleapis.com/css2?family=Sora:wght@600;700&family=Inter:wght@400;500;600&display=swap');

.sidebar,
.sidebar * {
  font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
  box-sizing: border-box;
}

/* ─── Sidebar shell ─────────────────────────────── */
.sidebar {
  position: fixed;
  top: 20px;
  left: 20px;
  bottom: 20px;
  width: 280px;
  z-index: 100;
  border-radius: 28px;
  background: rgba(255, 255, 255, 0.03);
  backdrop-filter: blur(24px);
  -webkit-backdrop-filter: blur(24px);
  border: 1px solid rgba(255, 255, 255, 0.06);
  box-shadow: 0 25px 60px -15px rgba(0, 0, 0, 0.8), inset 0 1px 0 rgba(255, 255, 255, 0.04);
  transition: transform 0.35s cubic-bezier(0.4, 0, 0.2, 1);
  overflow: hidden;
}

.sidebar-inner {
  display: flex;
  flex-direction: column;
  height: 100%;
  padding: 26px 18px;
  overflow-y: auto;
}

/* ─── Brand ─────────────────────────────────────── */
.brand {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 4px 8px 24px 8px;
  margin-bottom: 12px;
  border-bottom: 1px solid rgba(255, 255, 255, 0.06);
}
.brand-mark {
  width: 40px;
  height: 40px;
  flex-shrink: 0;
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: linear-gradient(135deg, rgba(139, 92, 246, 0.25), rgba(79, 140, 247, 0.2));
  color: #b6a7f0;
  border: 1px solid rgba(139, 92, 246, 0.2);
}
.brand-mark svg { width: 20px; height: 20px; }
.brand-text { display: flex; flex-direction: column; min-width: 0; }
.brand-title {
  font-family: 'Sora', 'Inter', sans-serif;
  font-weight: 700;
  font-size: 1.02rem;
  color: #f0f2ff;
  letter-spacing: -0.2px;
}
.brand-subtitle {
  font-size: 0.7rem;
  color: #6f7a9e;
  font-weight: 500;
}

/* ─── Nav links ─────────────────────────────────── */
.nav-list {
  list-style: none;
  margin: 0;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: 4px;
  flex: 1;
}

.nav-link {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 11px 14px;
  border-radius: 14px;
  color: #b0b8d4;
  text-decoration: none;
  font-weight: 500;
  font-size: 0.88rem;
  position: relative;
  transition: background 0.2s ease, color 0.2s ease;
}

.nav-icon {
  width: 20px;
  height: 20px;
  flex-shrink: 0;
  display: flex;
  align-items: center;
  justify-content: center;
}
.nav-icon svg { width: 100%; height: 100%; stroke-width: 1.8; }

.nav-link:hover {
  background: rgba(255, 255, 255, 0.05);
  color: #f0f2ff;
}

.nav-link.router-link-active {
  background: rgba(139, 92, 246, 0.14);
  color: #ded7fb;
}
.nav-link.router-link-active::before {
  content: '';
  position: absolute;
  left: -18px;
  top: 50%;
  transform: translateY(-50%);
  width: 4px;
  height: 22px;
  border-radius: 0 4px 4px 0;
  background: linear-gradient(180deg, #8b5cf6, #4f8cf7);
  box-shadow: 0 0 12px rgba(139, 92, 246, 0.6);
}

.sidebar-footer {
  padding-top: 16px;
  margin-top: 8px;
  border-top: 1px solid rgba(255, 255, 255, 0.06);
}
.nav-link--logout:hover {
  background: rgba(248, 113, 113, 0.1);
  color: #f8a8a8;
}

/* ─── Hamburger (independent of sidebar transform) ── */
.hamburger-btn {
  position: fixed;
  top: 22px;
  left: 22px;
  width: 44px;
  height: 44px;
  background: rgba(15, 20, 40, 0.85);
  backdrop-filter: blur(16px);
  -webkit-backdrop-filter: blur(16px);
  border: 1px solid rgba(255, 255, 255, 0.08);
  border-radius: 14px;
  cursor: pointer;
  display: none;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 5px;
  z-index: 200;
  box-shadow: 0 12px 30px -8px rgba(0, 0, 0, 0.6);
  transition: background 0.2s ease, border-color 0.2s ease;
}
.hamburger-btn:hover {
  border-color: rgba(139, 92, 246, 0.3);
}

.hamburger-line {
  display: block;
  width: 20px;
  height: 2px;
  background: #e2e6f5;
  border-radius: 2px;
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  transform-origin: center;
}

.hamburger-btn.is-active .hamburger-line:nth-child(1) {
  transform: translateY(7px) rotate(45deg);
}
.hamburger-btn.is-active .hamburger-line:nth-child(2) {
  opacity: 0;
  transform: scaleX(0);
}
.hamburger-btn.is-active .hamburger-line:nth-child(3) {
  transform: translateY(-7px) rotate(-45deg);
}

/* ─── Overlay ───────────────────────────────────── */
.sidebar-overlay {
  position: fixed;
  inset: 0;
  background: rgba(2, 4, 10, 0.6);
  backdrop-filter: blur(2px);
  z-index: 99;
  animation: fadeIn 0.25s ease;
}
@keyframes fadeIn {
  from { opacity: 0; }
  to { opacity: 1; }
}

/* ─── Desktop / tablet (>=768px): docked, always visible ── */
@media (min-width: 768px) {
  .sidebar {
    transform: translateX(0) !important;
  }
  .hamburger-btn,
  .sidebar-overlay {
    display: none !important;
  }
}

/* ─── Mobile (<768px): off-canvas drawer ───────────── */
@media (max-width: 767.98px) {
  .sidebar {
    top: 0;
    bottom: 0;
    left: 0;
    width: 84%;
    max-width: 300px;
    border-radius: 0 28px 28px 0;
    transform: translateX(-100%);
  }
  .sidebar.sidebar-open {
    transform: translateX(0);
  }
  .hamburger-btn {
    display: flex;
  }
}
</style>