// Dev-only ambient stub so `tsc --noEmit` can resolve `@docusaurus/types`
// without installing it. NOT published (excluded from "files"). In a consumer's
// project the real `@docusaurus/types` applies.
declare module '@docusaurus/types' {
  export type LoadContext = Record<string, any>
  export interface Plugin<Content = unknown> {
    name: string
    [key: string]: any
  }
}
