/**
 * 心飞头条移动端入口。
 * 迁移自 weex 项目 src/entry.js：原 Vue 原型挂载 $date/$lang/$config/$store/$request，
 * 现统一改为组合式 API + pinia，工具与配置按需 import，不再挂全局原型。
 */
import { createSSRApp } from 'vue'
import { createPinia } from 'pinia'
import App from './App.vue'

export function createApp() {
  const app = createSSRApp(App)
  app.use(createPinia())
  return { app }
}
