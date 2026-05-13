import { create } from 'zustand'

export const useAuthStore = create((set) => ({
  token: localStorage.getItem('snipvault_token'),
  setToken: (token) => {
    localStorage.setItem('snipvault_token', token)
    set({ token })
  },
  logout: () => {
    localStorage.removeItem('snipvault_token')
    set({ token: null })
  },
}))
