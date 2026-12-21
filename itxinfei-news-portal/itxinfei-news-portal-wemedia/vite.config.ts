/**
 * 作者：心飞为你飞
 * 主页：https://gitee.com/itxinfei
 * 仓库：https://gitee.com/itxinfei/itxinfei-news
 * 描述：Vite 构建配置（dev 代理沿用原 webpack proxyTable：/wemedia → 本地 9006 后端）
 */
import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import { resolve } from 'path'

export default defineConfig({
  plugins: [vue()],
  resolve: {
    alias: {
      '@': resolve(__dirname, 'src')
    }
  },
  css: {
    preprocessorOptions: {
      scss: {
        loadPaths: [resolve(__dirname, 'src/styles')],
        additionalData: (source: string, filename: string) => {
          const normalized = filename.replace(/\\/g, '/')
          if (normalized.includes('variables.scss') || normalized.includes('mixins.scss')) {
            return source
          }
          return `@use "variables.scss" as *;\n@use "mixins.scss" as *;\n` + source
        }
      }
    }
  },
  server: {
    host: '0.0.0.0',
    port: 8080,
    open: false,
    proxy: {
      // 与原 webpack proxyTable 等价：/wemedia/MEDIA/* → http://localhost:9006/*
      '/wemedia': {
        target: 'http://localhost:9006',
        changeOrigin: true,
        rewrite: (path: string) => path.replace(/^\/wemedia/, '')
      }
    }
  },
  build: {
    outDir: 'dist',
    sourcemap: true
  }
})
