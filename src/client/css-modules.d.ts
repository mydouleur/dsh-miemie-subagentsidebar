declare module '*.module.css' {
  export const rawCss: string
  const classes: { readonly [key: string]: string }
  export default classes
}
