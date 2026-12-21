<script setup lang="ts">
import { onLaunch } from '@dcloudio/uni-app'
import './styles/global.scss'

/**
 * 应用根组件。
 * 迁移自 weex 项目 src/main.vue：原 created 里 initIconFont 加载 FontAwesome，
 * 现改为 global.scss 里的 @font-face，无需 JS 初始化。
 * 首屏路由由 pages/load-screen 负责（启动闪屏后按登录态跳登录或主页）。
 */
onLaunch(() => {
  // 全局启动钩子：预留给将来的初始化逻辑（主题、登录态预检等）
})
</script>

<style>
/* 页面级样式统一放在 styles/global.scss，这里只保留 uni-app 必需的根样式 */
</style>
