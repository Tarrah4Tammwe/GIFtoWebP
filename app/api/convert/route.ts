import { convertGifToWebP, convertWebPToGif } from '@/lib/converters/gif-webp-converter';
import { NextRequest, NextResponse } from 'next/server';

export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData();
    const file = formData.get('file') as File;
    const toFormat = formData.get('toFormat') as string;
    const quality = parseInt(formData.get('quality') as string) || 80;

    if (!file) return NextResponse.json({ error: 'No file' }, { status: 400 });

    let converted;
    if (toFormat === 'webp') {
      converted = await convertGifToWebP(file, { quality, method: 6, lossless: false });
    } else if (toFormat === 'gif') {
      converted = await convertWebPToGif(file);
    } else {
      throw new Error('Invalid format');
    }

    return new NextResponse(converted, {
      headers: { 'Content-Disposition': `attachment; filename="converted.${toFormat}"` },
    });
  } catch (error) {
    return NextResponse.json({ error: 'Conversion failed' }, { status: 500 });
  }
}
