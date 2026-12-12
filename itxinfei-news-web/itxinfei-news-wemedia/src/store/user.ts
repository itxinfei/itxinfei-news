import { defineStore } from 'pinia'
import { ref } from 'vue'

export const useUserStore = defineStore('user', () => {
  const name = ref<string>(localStorage.getItem('itxinfei-news-wm-name') || '')
  const isAuthenticated = ref<boolean>(!!localStorage.getItem('itxinfei-news-wm-token'))

  function applyLogin(token: string, userName: string): void {
    localStorage.setItem('itxinfei-news-wm-token', token)
    localStorage.setItem('itxinfei-news-wm-name', userName)
    name.value = userName
    isAuthenticated.value = true
  }

  function logout(): void {
    localStorage.removeItem('itxinfei-news-wm-token')
    localStorage.removeItem('itxinfei-news-wm-name')
    name.value = ''
    isAuthenticated.value = false
  }

  return { name, isAuthenticated, applyLogin, logout }
})
