/**
 * 作者：心飞为你飞
 * 主页：https://gitee.com/itxinfei
 * 仓库：https://gitee.com/itxinfei/itxinfei-news
 * 描述：第三方依赖与静态资源类型补全（json-bigint / nprogress 无官方类型，静态资源默认导出路径）
 */
// vite 客户端类型：提供 import.meta.env 与 *.css / *.scss 副作用导入声明
/// <reference types="vite/client" />

declare module '*.png' {
  const src: string
  export default src
}

declare module '*.jpg' {
  const src: string
  export default src
}

declare module '*.jpeg' {
  const src: string
  export default src
}

declare module '*.gif' {
  const src: string
  export default src
}

declare module '*.svg' {
  const src: string
  export default src
}

declare module 'json-bigint' {
  interface BigNumber {
    toString(radix?: number): string
    valueOf(): string
    toNumber(): number
  }

  interface JSONBig {
    parse(text: string, reviver?: (this: unknown, key: string, value: unknown) => unknown): unknown
    stringify(value: unknown, replacer?: unknown, space?: string | number): string
  }

  interface BigIntConstructor {
    (options?: unknown): JSONBig
    parse(text: string, reviver?: (this: unknown, key: string, value: unknown) => unknown): unknown
    stringify(value: unknown, replacer?: unknown, space?: string | number): string
  }

  const BigInt: BigIntConstructor
  export = BigInt
}

declare module 'nprogress' {
  interface NProgressSettings {
    minimum?: number
    easing?: string
    speed?: number
    trickle?: boolean
    trickleSpeed?: number
    showSpinner?: boolean
    barTemplate?: string
  }

  interface NProgress {
    set(n: number): NProgress
    incr(): NProgress
    decr(): NProgress
    start(): NProgress
    done(): NProgress
    configure(settings: NProgressSettings): NProgress
    remove(): void
  }

  const NProgress: NProgress
  export default NProgress
}
