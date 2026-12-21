/**
 * 作者：心飞为你飞
 * 主页：https://gitee.com/itxinfei
 * 仓库：https://gitee.com/itxinfei/itxinfei-news
 * 描述：应用状态 store（侧边栏开合、设备类型）
 */
import { reactive, ref } from 'vue'
import { defineStore } from 'pinia'
import { getSidebarStatus, setSidebarStatus } from '@/utils/cookies'

export enum DeviceType {
  Mobile,
  Desktop
}

interface SidebarState {
  opened: boolean
  withoutAnimation: boolean
}

export const useAppStore = defineStore('app', () => {
  const sidebar = reactive<SidebarState>({
    opened: getSidebarStatus() !== 'closed',
    withoutAnimation: false
  })
  const device = ref<DeviceType>(DeviceType.Desktop)

  function toggleSidebar(withoutAnimation: boolean): void {
    sidebar.opened = !sidebar.opened
    sidebar.withoutAnimation = withoutAnimation
    setSidebarStatus(sidebar.opened ? 'opened' : 'closed')
  }

  function closeSidebar(withoutAnimation: boolean): void {
    sidebar.opened = false
    sidebar.withoutAnimation = withoutAnimation
    setSidebarStatus('closed')
  }

  function toggleDevice(d: DeviceType): void {
    device.value = d
  }

  return { sidebar, device, toggleSidebar, closeSidebar, toggleDevice }
})
