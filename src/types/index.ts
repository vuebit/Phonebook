// نوع داده مخاطب
export interface Contact {
  id: number
  firstName: string
  lastName: string
  phone: string
  email: string
  address?: string
  createdAt?: string
  updatedAt?: string
}

// نوع داده کاربر
export interface User {
  id: number
  username: string
  email: string
  role: 'admin' | 'user'
}

// نوع داده پاسخ API
export interface ApiResponse<T> {
  success: boolean
  data: T
  message?: string
}



