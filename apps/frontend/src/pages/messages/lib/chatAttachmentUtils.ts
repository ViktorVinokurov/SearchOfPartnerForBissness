const IMAGE_EXT = new Set(['jpg', 'jpeg', 'png', 'gif', 'webp', 'svg', 'bmp', 'avif']);

export function resolvePublicFileUrl(path: string): string {
  if (/^https?:\/\//i.test(path)) {
    return path;
  }
  if (path.startsWith('/api/')) {
    return path;
  }
  if (path.startsWith('/uploads/')) {
    return `/api${path}`;
  }
  return path;
}

export function getDisplayFileName(originalName: string | null | undefined, fallbackPath: string): string {
  if (typeof originalName === 'string' && originalName.trim()) {
    return originalName.trim();
  }
  const normalized = fallbackPath.split('?')[0].split('#')[0];
  return normalized.split('/').pop() || 'Файл';
}

export function getFileExtensionLabel(fileName: string): string {
  const base = fileName.split('?')[0].split('#')[0];
  const ext = base.split('.').pop();
  return (ext || 'file').toUpperCase();
}

export function isImageAttachment(
  mimeType: string | null | undefined,
  fileName: string,
): boolean {
  if (mimeType?.toLowerCase().startsWith('image/')) {
    return true;
  }
  const ext = fileName.split('.').pop()?.toLowerCase();
  return ext ? IMAGE_EXT.has(ext) : false;
}
