import {getDownloadURL, ref, uploadBytes} from 'firebase/storage';
import {storage} from './firebase';

const MAX_IMAGE_BYTES = 5 * 1024 * 1024;
const MAX_CERT_BYTES = 10 * 1024 * 1024;

const ALLOWED_IMAGE_TYPES = new Set([
  'image/jpeg',
  'image/png',
  'image/webp',
]);

const ALLOWED_CERT_TYPES = new Set([
  'image/jpeg',
  'image/png',
  'image/webp',
  'application/pdf',
]);

function sanitizeFilename(name: string): string {
  return name
    .toLowerCase()
    .replace(/[^a-z0-9.\-_]/g, '_')
    .replace(/_+/g, '_')
    .slice(0, 80);
}

function mapStorageError(error: unknown): Error {
  const raw = error instanceof Error ? error.message : String(error);
  if (
    raw.includes('storage/unauthorized') ||
    raw.includes('storage/bucket-not-found') ||
    raw.includes('storage/unknown') ||
    raw.includes('404')
  ) {
    return new Error(
      'Firebase Storage upload failed. Ensure Firebase Storage is enabled in your Firebase Console and storage.rules is published, or paste an image/PDF URL instead.',
    );
  }
  return error instanceof Error ? error : new Error(raw);
}

export async function uploadProjectImage(file: File): Promise<string> {
  if (!ALLOWED_IMAGE_TYPES.has(file.type)) {
    throw new Error('Only JPG, PNG, or WebP images are allowed for projects.');
  }
  if (file.size > MAX_IMAGE_BYTES) {
    throw new Error('Project image must be 5 MB or smaller.');
  }

  const safeName = sanitizeFilename(file.name || 'project_image.jpg');
  const storageRef = ref(storage, `projects/${Date.now()}_${safeName}`);

  try {
    const snapshot = await uploadBytes(storageRef, file, {
      contentType: file.type,
    });
    return await getDownloadURL(snapshot.ref);
  } catch (error) {
    throw mapStorageError(error);
  }
}

export async function uploadCertificationAsset(file: File): Promise<{
  url: string;
  assetType: 'image' | 'pdf';
}> {
  if (!ALLOWED_CERT_TYPES.has(file.type)) {
    throw new Error(
      'Only JPG, PNG, WebP images or PDF files are allowed for certificates.',
    );
  }
  if (file.size > MAX_CERT_BYTES) {
    throw new Error('Certificate file must be 10 MB or smaller.');
  }

  const safeName = sanitizeFilename(file.name || 'certificate');
  const storageRef = ref(storage, `certifications/${Date.now()}_${safeName}`);

  try {
    const snapshot = await uploadBytes(storageRef, file, {
      contentType: file.type,
    });
    const url = await getDownloadURL(snapshot.ref);
    return {
      url,
      assetType: file.type === 'application/pdf' ? 'pdf' : 'image',
    };
  } catch (error) {
    throw mapStorageError(error);
  }
}
