import { promises as fs } from 'node:fs'
import path from 'node:path'
import sharp from 'sharp'

const rootDir = process.cwd()
const imagesRoot = path.join(rootDir, 'src', 'assets', 'pics')

const allowedExtensions = new Set(['.jpg', '.jpeg', '.png', '.webp'])

const MAX_WIDTH = 2200
const JPEG_QUALITY = 82
const PNG_QUALITY = 82
const WEBP_QUALITY = 82

async function walkFiles(dir) {
  const dirents = await fs.readdir(dir, { withFileTypes: true })
  const all = []

  for (const entry of dirents) {
    const fullPath = path.join(dir, entry.name)
    if (entry.isDirectory()) {
      all.push(...(await walkFiles(fullPath)))
      continue
    }

    if (!entry.isFile()) {
      continue
    }

    const ext = path.extname(entry.name).toLowerCase()
    if (allowedExtensions.has(ext)) {
      all.push(fullPath)
    }
  }

  return all
}

function bytesToMb(bytes) {
  return (bytes / (1024 * 1024)).toFixed(2)
}

async function optimizeImage(filePath) {
  const ext = path.extname(filePath).toLowerCase()
  const before = await fs.stat(filePath)

  const sourceBuffer = await fs.readFile(filePath)
  const image = sharp(sourceBuffer, { failOn: 'none' })
  const metadata = await image.metadata()

  let pipeline = image.rotate()

  if (metadata.width && metadata.width > MAX_WIDTH) {
    pipeline = pipeline.resize({ width: MAX_WIDTH, withoutEnlargement: true })
  }

  if (ext === '.jpg' || ext === '.jpeg') {
    pipeline = pipeline.jpeg({ quality: JPEG_QUALITY, mozjpeg: true })
  } else if (ext === '.png') {
    pipeline = pipeline.png({ quality: PNG_QUALITY, compressionLevel: 9, adaptiveFiltering: true })
  } else if (ext === '.webp') {
    pipeline = pipeline.webp({ quality: WEBP_QUALITY })
  }

  const optimizedBuffer = await pipeline.toBuffer()

  if (optimizedBuffer.byteLength < before.size) {
    await fs.writeFile(filePath, optimizedBuffer)
    const after = await fs.stat(filePath)
    return { changed: true, before: before.size, after: after.size }
  }

  return { changed: false, before: before.size, after: before.size }
}

async function main() {
  try {
    const imageFiles = await walkFiles(imagesRoot)

    if (imageFiles.length === 0) {
      console.log('No images found under src/assets/pics')
      return
    }

    let totalBefore = 0
    let totalAfter = 0
    let changedCount = 0

    for (const filePath of imageFiles) {
      try {
        const result = await optimizeImage(filePath)
        totalBefore += result.before
        totalAfter += result.after
        if (result.changed) {
          changedCount += 1
        }
      } catch (error) {
        console.warn(`Skipped ${filePath}:`, error.message)
      }
    }

    const saved = totalBefore - totalAfter

    console.log(`Processed: ${imageFiles.length} files`)
    console.log(`Updated: ${changedCount} files`)
    console.log(`Before: ${bytesToMb(totalBefore)} MB`)
    console.log(`After: ${bytesToMb(totalAfter)} MB`)
    console.log(`Saved: ${bytesToMb(saved)} MB`)    
  } catch (error) {
    console.error('Image optimization failed:', error)
    process.exitCode = 1
  }
}

await main()
