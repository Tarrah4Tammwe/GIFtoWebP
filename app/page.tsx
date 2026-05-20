'use client';

import { useState, useRef } from 'react';
import styles from './page.module.css';

export default function GIFtoWebPPage() {
  const [file, setFile] = useState<File | null>(null);
  const [toFormat, setToFormat] = useState('webp');
  const [quality, setQuality] = useState(80);
  const [loading, setLoading] = useState(false);
  const fileRef = useRef<HTMLInputElement>(null);

  const handleConvert = async () => {
    if (!file) return alert('Select a file');
    setLoading(true);

    const formData = new FormData();
    formData.append('file', file);
    formData.append('toFormat', toFormat);
    formData.append('quality', String(quality));

    try {
      const res = await fetch('/api/convert', { method: 'POST', body: formData });
      if (!res.ok) throw new Error('Failed');

      const blob = await res.blob();
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `converted.${toFormat}`;
      a.click();
    } catch (err) {
      alert('Error: ' + (err instanceof Error ? err.message : 'Unknown'));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <h1>GIF ↔ WebP Converter</h1>
        <p>Convert between GIF and WebP with animation preservation</p>
      </div>

      <div className={styles.card}>
        <input type="file" accept="image/gif,image/webp" onChange={(e) => setFile(e.target.files?.[0] || null)} ref={fileRef} />
        {file && <p>Selected: {file.name} ({(file.size / 1024).toFixed(2)} KB)</p>}

        <select value={toFormat} onChange={(e) => setToFormat(e.target.value)}>
          <option value="webp">WebP</option>
          <option value="gif">GIF</option>
        </select>

        <div>
          <label>Quality: {quality}%</label>
          <input type="range" min="10" max="100" value={quality} onChange={(e) => setQuality(Number(e.target.value))} />
        </div>

        <button onClick={handleConvert} disabled={!file || loading} className={styles.button}>
          {loading ? 'Converting...' : 'Convert'}
        </button>
      </div>
    </div>
  );
}
