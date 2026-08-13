import { defineStore } from 'pinia'
import type { Contact } from '../types/index.ts'

export const useContactsStore = defineStore('contacts', {
  state: () => ({
    contacts: [] as Contact[],
    loading: false,
    error: null as string | null,
    selectedContact: null as Contact | null
  }),

  
  getters: {
    // دانشجو باید این گترها رو پیاده‌سازی کنه
    // totalContacts(), getContactById(), searchContacts()
  },
  actions: {
    // دانشجو باید این اکشن‌ها رو پیاده‌سازی کنه
    // fetchContacts(), addContact(), updateContact(), deleteContact()
  }
})