import { defineStore } from 'pinia'
import { ref } from 'vue'

// 应用级全局状态：侧边栏折叠、当前登录用户
export const useAppStore = defineStore('app', () => {
  const collapsed = ref(false)
  const user = ref({ id: 'U1001', name: '客服-小张', role: 'agent' })

  function toggleSidebar() {
    collapsed.value = !collapsed.value
  }

  function setUser(payload) {
    user.value = { ...user.value, ...payload }
  }

  return { collapsed, user, toggleSidebar, setUser }
})
