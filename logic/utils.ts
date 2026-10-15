import chroma from 'chroma-js'



/**
 * 根据输入的十六进制颜色值，生成从浅到深的5个相匹配的颜色值。
 * @param hexColor - 输入的十六进制颜色值
 * @returns string[] - 返回5个颜色值，第1个最浅，第3个为输入颜色，第5个最深
 */
export function generateColorShades(hexColor: string): string[] {
  if (!hexColor || !chroma.valid(hexColor))
    return []
  // 将输入颜色调整为中间亮度 (L=50) 的颜色
  const middleColor = chroma(hexColor).set('lab.l', 50)

  // 基于中间色生成浅色和深色
  return [
    middleColor.brighten(2).hex(),
    middleColor.brighten(1).hex(),
    middleColor.hex(),
    middleColor.darken(1).hex(),
    middleColor.darken(2).hex(),
  ]
}

