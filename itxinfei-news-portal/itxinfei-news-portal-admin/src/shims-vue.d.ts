/// <reference types="vite/client" />

declare module '*.vue' {
  import type { DefineComponent } from 'vue'
  const component: DefineComponent<Record<string, unknown>, Record<string, unknown>, unknown>
  export default component
}

declare module 'json-bigint' {
  interface JSONBig {
    parse(text: string): unknown
    stringify(value: unknown): string
  }
  const JSONBig: JSONBig
  export default JSONBig
}

declare module 'echarts/map/js/world'

declare module 'nprogress' {
  interface NProgress {
    configure(options: { showSpinner?: boolean }): void
    start(): void
    done(): void
  }
  const NProgress: NProgress
  export default NProgress
}
