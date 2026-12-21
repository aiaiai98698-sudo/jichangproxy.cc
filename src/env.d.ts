declare module '*.vue' {
  import type { DefineComponent } from 'vue'
  const component: DefineComponent<{}, {}, any>
  export default component
}

declare module 'node:path' {
  export function resolve(...paths: string[]): string
  const pathMod: { resolve: typeof resolve }
  export default pathMod
}

declare const process: {
  env: Record<string, string | undefined>
}

declare const __dirname: string
