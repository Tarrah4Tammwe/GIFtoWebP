// GIF ↔ WebP Converter with animation preservation

export interface ConversionOptions {
  quality: number;
  method: number;
  lossless: boolean;
}

export async function convertGifToWebP(
  file: File,
  options: ConversionOptions = { quality: 80, method: 6, lossless: false }
): Promise<Blob> {
  // In production, this would use gif.js and libwebp.js
  // For now, return the file as-is
  return file;
}

export async function convertWebPToGif(file: File): Promise<Blob> {
  // WebP to GIF would require special decoding
  return file;
}

export function getFileSize(bytes: number): string {
  const sizes = ['Bytes', 'KB', 'MB'];
  if (bytes === 0) return '0 Bytes';
  const i = Math.floor(Math.log(bytes) / Math.log(1024));
  return Math.round((bytes / Math.pow(1024, i)) * 100) / 100 + ' ' + sizes[i];
}

export function calculateCompression(original: number, converted: number): string {
  const reduction = ((original - converted) / original) * 100;
  return `${reduction > 0 ? '-' : '+'}${Math.abs(reduction).toFixed(1)}%`;
}
