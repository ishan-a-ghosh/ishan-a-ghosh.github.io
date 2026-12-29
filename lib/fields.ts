// Read the actual layout so the transition follows the same breakpoints,
// type sizes, viewport units and scrollbars as the page itself.
export function readFieldInsets(): [string, string] {
  const rects = Array.from(document.querySelectorAll('main [data-field]'))
    .map((field) => field.getBoundingClientRect())
    .filter((rect) => rect.width && rect.height)

  const inset = (rect?: DOMRect) => {
    if (!rect) return 'inset(0px 0px 100% 0px)'
    const right = Math.max(0, document.documentElement.clientWidth - rect.right)
    const bottom = Math.max(0, window.innerHeight - rect.bottom)
    return `inset(${Math.max(0, rect.top)}px ${right}px ${bottom}px ${rect.left}px)`
  }
  return [inset(rects[0]), inset(rects[1] ?? rects[0])]
}
