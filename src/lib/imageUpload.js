// Image optimizer + direct Edge Media upload (max 1400px JPEG @ 0.82 quality)
// Uploads directly to the fast Edge Media CDN and returns a lightweight public URL

import { halconApi } from './api'

function compressToDataUrl(file, maxDimension = 1400, quality = 0.82) {
  return new Promise((resolve, reject) => {
    if (!file || !file.type.startsWith('image/')) {
      reject(new Error('Please select a valid image file.'))
      return
    }
    const reader = new FileReader()
    reader.onerror = () => reject(new Error('Could not read the selected image.'))
    reader.onload = () => {
      const img = new Image()
      img.onerror = () => reject(new Error('Could not decode the selected image.'))
      img.onload = () => {
        let { width, height } = img
        if (width > maxDimension || height > maxDimension) {
          if (width >= height) {
            height = Math.round((height * maxDimension) / width)
            width = maxDimension
          } else {
            width = Math.round((width * maxDimension) / height)
            height = maxDimension
          }
        }
        const canvas = document.createElement('canvas')
        canvas.width = width
        canvas.height = height
        const ctx = canvas.getContext('2d')
        ctx.drawImage(img, 0, 0, width, height)
        resolve(canvas.toDataURL('image/jpeg', quality))
      }
      img.src = reader.result
    }
    reader.readAsDataURL(file)
  })
}

export async function processUploadedImage(file, maxDimension = 1400, quality = 0.82) {
  const dataUrl = await compressToDataUrl(file, maxDimension, quality)
  try {
    const res = await halconApi.uploadMedia(dataUrl)
    if (res?.url) return res.url
  } catch {
    // Graceful fallback if offline
  }
  return dataUrl
}

export async function deleteUploadedMediaIfManaged(url) {
  if (!url || typeof url !== 'string') return
  const match = url.match(/\/media\/(img-[a-zA-Z0-9._-]+)$/)
  if (match && match[1]) {
    try {
      await halconApi.deleteMedia(match[1])
    } catch {
      // non-fatal
    }
  }
}
