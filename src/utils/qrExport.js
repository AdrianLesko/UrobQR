

function triggerDownload (href, filename) {
  const link = document.createElement('a')
  link.href = href
  link.download = filename
  link.click()
}

function createSvgUrl(svgElement)  {
  const svgData = new XMLSerializer().serializeToString(svgElement)
  const blob = new Blob([svgData], {type: "image/svg+xml;charset=utf-8"})
  return URL.createObjectURL(blob)
}

export function downloadQrAsSvg (svgElement, filename = 'urobqr.svg') {
  if (!svgElement) return
  const url = createSvgUrl(svgElement)
  triggerDownload(url, filename)
  URL.revokeObjectURL(url)
}

export function downloadQrAsPng (svgElement, filename = 'urobqr.png', size = 1024) {
  if (!svgElement) return
  const url = createSvgUrl(svgElement)
  const img = new Image()
  img.onload = () => {
    const canvas = document.createElement('canvas')
    canvas.width = size
    canvas.height = size

    const ctx = canvas.getContext('2d')
    ctx.drawImage(img, 0,0, size, size)

    const pngUrl = canvas.toDataURL('image/png')
    triggerDownload(pngUrl, filename)
    URL.revokeObjectURL(url)
  }
  img.src = url
}