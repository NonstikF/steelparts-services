import crypto from 'node:crypto';
import fs from 'node:fs/promises';
import path from 'node:path';
import {
  ALLOWED_EXTENSIONS,
  MAX_FILE_SIZE_BYTES,
  MAX_TOTAL_FILES,
  type BriefPayload,
  type BriefSubmission,
  type UploadedAsset,
} from './briefTypes';

const ID_PATTERN = /^SP-\d{8}-[A-Z0-9]{4,8}$/;
const SAFE_FILENAME_PATTERN = /^[a-zA-Z0-9._-]+$/;

const MIME_BY_EXT: Record<string, string> = {
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.pdf': 'application/pdf',
  '.ai': 'application/postscript',
  '.eps': 'application/postscript',
  '.zip': 'application/zip',
};

export function getDataDir(): string {
  return process.env.BRIEF_DATA_DIR
    ? path.resolve(process.env.BRIEF_DATA_DIR)
    : path.resolve(process.cwd(), '.data/briefs');
}

export function getAdminKey(): string {
  return (process.env.BRIEF_ADMIN_KEY || 'steelparts2026').trim();
}

export function verifyAdminKey(provided: string | null | undefined): boolean {
  if (!provided) return false;
  const expected = getAdminKey();
  const a = Buffer.from(provided.trim(), 'utf8');
  const b = Buffer.from(expected, 'utf8');
  if (a.length !== b.length) return false;
  return crypto.timingSafeEqual(a, b);
}

function generateId(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  const suffix = crypto.randomBytes(3).toString('hex').toUpperCase().slice(0, 6);
  return `SP-${y}${m}${d}-${suffix}`;
}

function sanitizeFilename(original: string, prefix: string, index: number): string {
  const ext = path.extname(original).toLowerCase();
  const base = path
    .basename(original, ext)
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-zA-Z0-9_-]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 48) || 'archivo';
  return `${prefix}-${index + 1}-${base}${ext}`;
}

export interface IncomingFile {
  role: 'logo' | 'photo';
  file: File;
}

export async function saveBrief(
  payload: BriefPayload,
  incomingFiles: IncomingFile[]
): Promise<BriefSubmission> {
  if (incomingFiles.length > MAX_TOTAL_FILES) {
    throw new Error(`Máximo ${MAX_TOTAL_FILES} archivos permitidos por envío.`);
  }

  const dataDir = getDataDir();
  const id = generateId();
  const entryDir = path.join(dataDir, id);
  const filesDir = path.join(entryDir, 'files');

  await fs.mkdir(filesDir, { recursive: true });

  const assets: UploadedAsset[] = [];

  for (let i = 0; i < incomingFiles.length; i++) {
    const { role, file } = incomingFiles[i];
    if (!file || file.size === 0) continue;

    if (file.size > MAX_FILE_SIZE_BYTES) {
      await fs.rm(entryDir, { recursive: true, force: true });
      throw new Error(`El archivo "${file.name}" supera el límite de 15 MB.`);
    }

    const ext = path.extname(file.name).toLowerCase();
    if (!ALLOWED_EXTENSIONS.has(ext)) {
      await fs.rm(entryDir, { recursive: true, force: true });
      throw new Error(
        `Formato no permitido (${ext || 'sin extensión'}) en "${file.name}". Usa SVG, PNG, JPG, WEBP, PDF, AI, EPS o ZIP.`
      );
    }

    const storedName = sanitizeFilename(file.name, role, i);
    const buffer = Buffer.from(await file.arrayBuffer());
    await fs.writeFile(path.join(filesDir, storedName), buffer);

    assets.push({
      role,
      originalName: file.name,
      storedName,
      mimeType: file.type || MIME_BY_EXT[ext] || 'application/octet-stream',
      size: file.size,
    });
  }

  const submission: BriefSubmission = {
    id,
    submittedAt: new Date().toISOString(),
    designChosen: 'Opción 1 · Industrial',
    payload,
    assets,
  };

  await fs.writeFile(
    path.join(entryDir, 'submission.json'),
    JSON.stringify(submission, null, 2),
    'utf8'
  );

  return submission;
}

export async function listBriefs(): Promise<BriefSubmission[]> {
  const dataDir = getDataDir();
  let entries: string[] = [];
  try {
    entries = await fs.readdir(dataDir);
  } catch (err: unknown) {
    if ((err as NodeJS.ErrnoException).code === 'ENOENT') {
      return [];
    }
    throw err;
  }

  const results: BriefSubmission[] = [];
  for (const name of entries) {
    if (!ID_PATTERN.test(name)) continue;
    const jsonPath = path.join(dataDir, name, 'submission.json');
    try {
      const raw = await fs.readFile(jsonPath, 'utf8');
      const parsed = JSON.parse(raw) as BriefSubmission;
      results.push(parsed);
    } catch {
      // Skip incomplete or corrupt directory
    }
  }

  results.sort((a, b) => b.submittedAt.localeCompare(a.submittedAt));
  return results;
}

export async function deleteBrief(id: string): Promise<boolean> {
  if (!ID_PATTERN.test(id)) return false;
  const entryDir = path.join(getDataDir(), id);
  try {
    await fs.access(entryDir);
    await fs.rm(entryDir, { recursive: true, force: true });
    return true;
  } catch {
    return false;
  }
}

export async function readBriefFile(
  id: string,
  storedName: string
): Promise<{ buffer: Buffer; contentType: string; fileName: string } | null> {
  if (!ID_PATTERN.test(id) || !SAFE_FILENAME_PATTERN.test(storedName)) {
    return null;
  }
  const safeBase = path.basename(storedName);
  if (safeBase !== storedName) return null;

  const filePath = path.join(getDataDir(), id, 'files', safeBase);
  try {
    const buffer = await fs.readFile(filePath);
    const ext = path.extname(safeBase).toLowerCase();
    return {
      buffer,
      contentType: MIME_BY_EXT[ext] || 'application/octet-stream',
      fileName: safeBase,
    };
  } catch {
    return null;
  }
}
