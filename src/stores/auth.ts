import { defineStore } from 'pinia'
import type { User } from '../types'

export const useAuthStore = defineStore('auth', {
  state: () => ({
    user: null as User | null,
    token: null as string | null,
    isAuthenticated: false
  }),
  getters: {
    // دانشجو باید این گترها رو پیاده‌سازی کنه
  },
  actions: {
    // دانشجو باید این اکشن‌ها رو پیاده‌سازی کنه
    // login(), logout(), checkAuth()
  }
})