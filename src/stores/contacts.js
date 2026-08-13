// stores/contacts.js
import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

export const useContactsStore = defineStore('contacts', () => {
  // ============ STATE ============
  
  // List of contacts
  const contacts = ref([])
  
  // Next ID for new contact
  const nextId = ref(1)
  
  // Form data
  const formData = ref({
    firstName: '',
    lastName: '',
    phone: '',
    email: '',
    address: ''
  })
  
  // Validation errors
  const errors = ref({})
  
  // ID of the contact being edited
  const editingId = ref(null)
  
  // Notification
  const notification = ref({
    message: '',
    type: 'success',
    show: false
  })
  
  // Search query
  const searchQuery = ref('')

  // ============ GETTERS (COMPUTED) ============
  
  // Sorted contacts
  const sortedContacts = computed(() => {
    return [...contacts.value].sort((a, b) => 
      a.firstName.localeCompare(b.firstName)
    )
  })
  
  // Filtered contacts based on search
  const filteredContacts = computed(() => {
    if (!searchQuery.value) return sortedContacts.value
    
    const query = searchQuery.value.toLowerCase().trim()
    return sortedContacts.value.filter(contact =>
      contact.firstName.toLowerCase().includes(query) ||
      contact.lastName.toLowerCase().includes(query) ||
      contact.phone.includes(query) ||
      (contact.email && contact.email.toLowerCase().includes(query)) ||
      (contact.address && contact.address.toLowerCase().includes(query))
    )
  })
  
  // Total number of contacts
  const totalContacts = computed(() => contacts.value.length)
  console.log(totalContacts)
  
  // Check if in edit mode
  const isEditing = computed(() => editingId.value !== null)
  
  // Submit button text
  const submitButtonText = computed(() => 
    isEditing.value ? 'Update' : 'Save'
  )
  
  // Currently editing contact
  const currentEditingContact = computed(() => {
    if (!isEditing.value) return null
    return contacts.value.find(c => c.id === editingId.value)
  })

  // ============ ACTIONS ============
  
  // Validate form
  const validateForm = () => {
    const newErrors = {}
    
    if (!formData.value.firstName.trim()) {
      newErrors.firstName = 'First name is required'
    }
    
    if (!formData.value.lastName.trim()) {
      newErrors.lastName = 'Last name is required'
    }
    
    if (!formData.value.phone.trim()) {
      newErrors.phone = 'Phone number is required'
    } else if (!/^09\d{9}$/.test(formData.value.phone)) {
      newErrors.phone = 'Phone number must be 11 digits and start with 09'
    }
    
    // Check for duplicate phone number
    const existingContact = contacts.value.find(c => 
      c.phone === formData.value.phone && c.id !== editingId.value
    )
    if (existingContact) {
      newErrors.phone = 'This phone number is already registered'
    }
    
    if (formData.value.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.value.email)) {
      newErrors.email = 'Invalid email address'
    }
    
    errors.value = newErrors
    return Object.keys(newErrors).length === 0
  }
  
  // Reset form
  const resetForm = () => {
    formData.value = {
      firstName: '',
      lastName: '',
      phone: '',
      email: '',
      address: ''
    }
    errors.value = {}
    editingId.value = null
  }
  
  // Add new contact
  const addContact = () => {
    if (!validateForm()) return false
    
    const newContact = {
      id: nextId.value++,
      ...formData.value,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    }
    
    contacts.value.push(newContact)
    resetForm()
    saveToStorage()
    showNotification('Contact added successfully', 'success')
    return true
  }
  
  // Start editing a contact
  const startEdit = (id) => {
    const contact = contacts.value.find(c => c.id === id)
    if (contact) {
      formData.value = {
        firstName: contact.firstName,
        lastName: contact.lastName,
        phone: contact.phone,
        email: contact.email || '',
        address: contact.address || ''
      }
      editingId.value = id
      errors.value = {}
    }
  }
  
  // Update contact
  const updateContact = () => {
    if (!validateForm()) return false
    
    const index = contacts.value.findIndex(c => c.id === editingId.value)
    if (index !== -1) {
      contacts.value[index] = {
        ...contacts.value[index],
        ...formData.value,
        updatedAt: new Date().toISOString()
      }
      resetForm()
      saveToStorage()
      showNotification('Contact updated successfully', 'success')
      return true
    }
    return false
  }
  
  // Delete contact
  const deleteContact = (id) => {
    if (confirm('Are you sure you want to delete this contact?')) {
      const contact = contacts.value.find(c => c.id === id)
      contacts.value = contacts.value.filter(c => c.id !== id)
      saveToStorage()
      
      // If the contact being edited was deleted, reset the form
      if (editingId.value === id) {
        resetForm()
      }
      
      showNotification(`Contact ${contact.firstName} ${contact.lastName} deleted successfully`, 'danger')
      return true
    }
    return false
  }
  
  // Delete all contacts
  const deleteAllContacts = () => {
    if (confirm('Are you sure you want to delete all contacts?')) {
      contacts.value = []
      nextId.value = 1
      resetForm()
      saveToStorage()
      showNotification('All contacts deleted', 'warning')
      return true
    }
    return false
  }
  
  // Show notification
  const showNotification = (message, type = 'success') => {
    notification.value = {
      message,
      type,
      show: true
    }
    
    setTimeout(() => {
      notification.value.show = false
    }, 3000)
  }
  
  // Hide notification
  const hideNotification = () => {
    notification.value.show = false
  }
  
  // ============ LocalStorage Operations ============
  
  const saveToStorage = () => {
    try {
      localStorage.setItem('contacts', JSON.stringify(contacts.value))
      localStorage.setItem('nextId', String(nextId.value))
    } catch (error) {
      console.error('Error saving to localStorage:', error)
    }
  }
  
  const loadFromStorage = () => {
    try {
      const savedContacts = localStorage.getItem('contacts')
      const savedNextId = localStorage.getItem('nextId')
      
      if (savedContacts) {
        contacts.value = JSON.parse(savedContacts)
      }
      if (savedNextId) {
        nextId.value = parseInt(savedNextId)
      }
    } catch (error) {
      console.error('Error loading from localStorage:', error)
    }
  }
  
  // ============ Initialization ============
  const init = () => {
    loadFromStorage()
  }
  
  // ============ Return ============
  return {
    // State
    contacts,
    nextId,
    formData,
    errors,
    editingId,
    notification,
    searchQuery,
    
    // Getters
    sortedContacts,
    filteredContacts,
    totalContacts,
    isEditing,
    submitButtonText,
    currentEditingContact,
    
    // Actions
    validateForm,
    resetForm,
    addContact,
    startEdit,
    updateContact,
    deleteContact,
    deleteAllContacts,
    showNotification,
    hideNotification,
    saveToStorage,
    loadFromStorage,
    init
  }
})