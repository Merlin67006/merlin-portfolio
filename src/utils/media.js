/**
 * Asset verification utilities
 * Ensures missing files in `public/` (which Vite dev server serves as index.html)
 * are detected accurately rather than rendering broken previews or downloading HTML.
 */

export async function checkAssetExists(url, expectedType = 'any') {
  if (!url || typeof url !== 'string') return false;

  // External links cannot reliably be checked via CORS HEAD in browser
  if (url.startsWith('http://') || url.startsWith('https://')) {
    return true;
  }

  try {
    const response = await fetch(url, { method: 'HEAD', cache: 'no-store' });
    if (!response.ok) return false;

    const contentType = (response.headers.get('content-type') || '').toLowerCase();

    // Vite SPA fallback serves text/html for missing static files
    if (contentType.includes('text/html')) {
      return false;
    }

    if (expectedType === 'pdf') {
      return contentType.includes('application/pdf');
    }

    if (expectedType === 'image') {
      return contentType.startsWith('image/');
    }

    return true;
  } catch {
    return false;
  }
}

export function triggerFileDownload(url, fileName) {
  const link = document.createElement('a');
  link.href = url;
  if (fileName) {
    link.download = fileName;
  }
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}
