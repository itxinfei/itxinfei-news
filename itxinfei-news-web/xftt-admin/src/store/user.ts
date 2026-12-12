import { defineStore } from 'pinia'
import { ref } from 'vue'

export const useUserStore = defineStore('user', () => {
  const name = ref<string>(localStorage.getItem('itxinfei-news-admin-name') || '')
  const isAuthenticated = ref<boolean>(!!localStorage.getItem('itxinfei-news-admin-token'))

  function applyLogin(token: string, userName: string): void {
    localStorage.setItem('itxinfei-news-admin-token', token)
    localStorage.setItem('itxinfei-news-admin-name', userName)
    name.value = userName
    isAuthenticated.value = true
  }

  function logout(): void {
    localStorage.removeItem('itxinfei-news-admin-token')
    localStorage.removeItem('itxinfei-news-admin-name')
    name.value = ''
    isAuthenticated.value = false
  }

  return { name, isAuthenticated, applyLogin, logout }
})
