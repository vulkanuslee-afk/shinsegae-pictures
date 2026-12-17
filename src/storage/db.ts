import { openDB, type DBSchema, type IDBPDatabase } from 'idb';
import type { AssetRef, Project } from '../types/project';
import { INITIAL_PROJECTS } from '../data/initialProjects';

interface ShinsegaeDB extends DBSchema {
  projects: {
    key: string;
    value: Project;
  };
  blobs: {
    key: string;
    value: {
      key: string;
      blob: Blob;
      mimeType: string;
      fileName: string;
      createdAt: string;
    };
  };
}

const DB_NAME = 'shinsegae-pictures-pwa-db';
const DB_VERSION = 1;
const SEED_VERSION = '2026-12-18-final-v3';
const SEED_VERSION_KEY = 'shinsegae_seed_version';

let dbPromise: Promise<IDBPDatabase<ShinsegaeDB>> | null = null;
const objectUrlCache = new Map<string, string>();

function getDB(): Promise<IDBPDatabase<ShinsegaeDB>> {
  if (!dbPromise) {
    dbPromise = openDB<ShinsegaeDB>(DB_NAME, DB_VERSION, {
      upgrade(db) {
        if (!db.objectStoreNames.contains('projects')) {
          db.createObjectStore('projects', { keyPath: 'id' });
        }
        if (!db.objectStoreNames.contains('blobs')) {
          db.createObjectStore('blobs', { keyPath: 'key' });
        }
      },
    });
  }
  return dbPromise;
}

export async function loadAllProjects(): Promise<Project[]> {
  try {
    const db = await getDB();
    const stored = await db.getAll('projects');
    const savedSeedVersion = localStorage.getItem(SEED_VERSION_KEY);

    if (stored.length === 0 || savedSeedVersion !== SEED_VERSION) {
      const tx = db.transaction('projects', 'readwrite');
      await tx.store.clear();
      for (const proj of INITIAL_PROJECTS) {
        await tx.store.put(proj);
      }
      await tx.done;
      localStorage.setItem(SEED_VERSION_KEY, SEED_VERSION);
      const refreshed = await db.getAll('projects');
      return refreshed.sort((a, b) => {
        if (a.isSeeded && !b.isSeeded) return -1;
        if (!a.isSeeded && b.isSeeded) return 1;
        return b.updatedAt.localeCompare(a.updatedAt);
      });
    }

    const byId = new Map(stored.map((p) => [p.id, p]));
    const result = Array.from(byId.values()).sort((a, b) => {
      if (a.isSeeded && !b.isSeeded) return -1;
      if (!a.isSeeded && b.isSeeded) return 1;
      return b.updatedAt.localeCompare(a.updatedAt);
    });
    return result;
  } catch (err) {
    console.warn('IndexedDB unavailable, falling back to seeded projects:', err);
    return INITIAL_PROJECTS;
  }
}

export async function saveProject(project: Project): Promise<void> {
  const db = await getDB();
  await db.put('projects', {
    ...project,
    updatedAt: new Date().toISOString(),
  });
}

export async function deleteProject(project: Project): Promise<void> {
  const db = await getDB();
  // Clean up any IndexedDB blobs belonging to this project
  const blobKeys: string[] = [];
  if (project.logoAsset?.source === 'idb') blobKeys.push(project.logoAsset.blobKey);
  if (project.darkLogoAsset?.source === 'idb') blobKeys.push(project.darkLogoAsset.blobKey);
  for (const doc of project.pdfDocuments) {
    if (doc.asset.source === 'idb') blobKeys.push(doc.asset.blobKey);
  }
  for (const vid of project.sampleVideos) {
    if (vid.asset.source === 'idb') blobKeys.push(vid.asset.blobKey);
  }
  for (const img of project.referenceImages) {
    if (img.asset.source === 'idb') blobKeys.push(img.asset.blobKey);
  }

  const tx = db.transaction(['projects', 'blobs'], 'readwrite');
  await tx.objectStore('projects').delete(project.id);
  for (const key of blobKeys) {
    await tx.objectStore('blobs').delete(key);
    const cached = objectUrlCache.get(key);
    if (cached) {
      URL.revokeObjectURL(cached);
      objectUrlCache.delete(key);
    }
  }
  await tx.done;
}

export async function resetSeededProject(): Promise<Project> {
  const seeded = INITIAL_PROJECTS[0];
  await saveProject(seeded);
  return seeded;
}

export async function storeBlobFile(file: File): Promise<AssetRef> {
  const db = await getDB();
  const key = `blob_${Date.now()}_${Math.random().toString(36).slice(2, 9)}`;
  await db.put('blobs', {
    key,
    blob: file,
    mimeType: file.type || 'application/octet-stream',
    fileName: file.name,
    createdAt: new Date().toISOString(),
  });
  return {
    source: 'idb',
    blobKey: key,
    mimeType: file.type || 'application/octet-stream',
    originalName: file.name,
  };
}

export async function deleteBlobByKey(blobKey: string): Promise<void> {
  const db = await getDB();
  await db.delete('blobs', blobKey);
  const cached = objectUrlCache.get(blobKey);
  if (cached) {
    URL.revokeObjectURL(cached);
    objectUrlCache.delete(blobKey);
  }
}

export async function resolveAssetUrl(asset?: AssetRef): Promise<string | null> {
  if (!asset) return null;
  if (asset.source === 'static') {
    return asset.url;
  }
  const existing = objectUrlCache.get(asset.blobKey);
  if (existing) return existing;

  const db = await getDB();
  const record = await db.get('blobs', asset.blobKey);
  if (!record) return null;

  const url = URL.createObjectURL(record.blob);
  objectUrlCache.set(asset.blobKey, url);
  return url;
}

export async function resolveAssetArrayBuffer(asset: AssetRef): Promise<ArrayBuffer> {
  if (asset.source === 'static') {
    const res = await fetch(asset.url);
    if (!res.ok) {
      throw new Error(`파일을 불러올 수 없습니다 (${res.status}): ${asset.url}`);
    }
    return await res.arrayBuffer();
  }

  const db = await getDB();
  const record = await db.get('blobs', asset.blobKey);
  if (!record) {
    throw new Error('저장된 로컬 파일을 찾을 수 없습니다.');
  }
  return await record.blob.arrayBuffer();
}

export function formatBytes(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  const kb = bytes / 1024;
  if (kb < 1024) return `${kb.toFixed(1)} KB`;
  return `${(kb / 1024).toFixed(2)} MB`;
}

export function stripExtension(fileName: string): string {
  return fileName.replace(/\.[^/.]+$/, '');
}
