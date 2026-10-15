declare module 'chroma-js' {
  interface Color {
    hex(): string
    brighten(value?: number): Color
    darken(value?: number): Color
    set(mode: string, value: number): Color
  }
  interface ChromaStatic {
    (color: string | number): Color
    valid(color: string | number): boolean
  }
  const chroma: ChromaStatic
  export default chroma
}
