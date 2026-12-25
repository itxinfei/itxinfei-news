import { defineConfig, loadEnv } from 'vite'
import uni from '@dcloudio/vite-plugin-uni'
import { fileURLToPath, URL } from 'node:url'
import { readFileSync } from 'node:fs'

const pkg = JSON.parse(readFileSync(fileURLToPath(new URL('./package.json', import.meta.url)), 'utf8'))

// 统一走网关 10000：请求路径 /{service}/api/{version}/... 与生产一致。
// 地址可用 .env.local 覆盖：VITE_GATEWAY_URL，默认 http://localhost:10000
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '')
  const gateway = env.VITE_GATEWAY_URL || 'http://localhost:10000'
  return {
    plugins: [uni()],
    // 版本号从 package.json 注入，避免在源码里直接 import JSON（Vite 8/rolldown
    // 对 Vue SFC 内联脚本引用的 JSON 模块导出解析不一致）。
    define: {
      __APP_VERSION__: JSON.stringify(pkg.version),
    },
    server: {
      proxy: {
        '/itxinfei-news-': {
          target: gateway,
          changeOrigin: true,
        },
        '/api': {
          target: gateway,
          changeOrigin: true,
        },
      },
    },
  }
})
