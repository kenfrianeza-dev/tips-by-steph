import { access, mkdir, readFile, unlink, writeFile } from "node:fs/promises";
import path from "node:path";
import { createClient } from "@supabase/supabase-js";
import { PROOF_URL_TTL_SECONDS } from "@/lib/booking-rules";

const LOCAL_PROOF_DIR = path.join(process.cwd(), ".data", "proofs");
const PROOF_FILENAME =
  /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}\.(png|jpg)$/i;

function storage() {
  const url = process.env.SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  const bucket = process.env.SUPABASE_PROOF_BUCKET;
  if (!url || !key || !bucket) return null;
  return {
    bucket,
    client: createClient(url, key, {
      auth: { persistSession: false, autoRefreshToken: false },
    }),
  };
}

function useLocalProofs() {
  return !storage() && process.env.NODE_ENV !== "production";
}

export function isProofFilename(name: string) {
  return PROOF_FILENAME.test(name);
}

function localProofPath(filename: string) {
  return path.join(LOCAL_PROOF_DIR, filename);
}

export async function uploadProof(proofPath: string, body: Uint8Array, contentType: string) {
  if (useLocalProofs()) {
    if (!isProofFilename(proofPath)) return { error: "Invalid proof path." as const };
    await mkdir(LOCAL_PROOF_DIR, { recursive: true });
    await writeFile(localProofPath(proofPath), body);
    return { path: proofPath };
  }

  const store = storage();
  if (!store) return { error: "Supabase storage is not configured." as const };
  const { error } = await store.client.storage.from(store.bucket).upload(proofPath, body, {
    contentType,
    upsert: false,
    cacheControl: "0",
  });
  if (error) return { error: error.message };
  return { path: proofPath };
}

export async function removeProof(proofPath: string) {
  if (useLocalProofs()) {
    if (!isProofFilename(proofPath)) return;
    await unlink(localProofPath(proofPath)).catch(() => {});
    return;
  }

  const store = storage();
  if (!store) return;
  await store.client.storage.from(store.bucket).remove([proofPath]);
}

export async function signProofUrl(proofPath: string) {
  if (useLocalProofs()) {
    if (!isProofFilename(proofPath)) return null;
    try {
      await access(localProofPath(proofPath));
    } catch {
      return null;
    }
    return `/api/admin/proofs/${proofPath}`;
  }

  const store = storage();
  if (!store) return null;
  const { data, error } = await store.client.storage
    .from(store.bucket)
    .createSignedUrl(proofPath, PROOF_URL_TTL_SECONDS);
  if (error || !data?.signedUrl) return null;
  return data.signedUrl;
}

export async function readLocalProof(filename: string) {
  if (!useLocalProofs() || !isProofFilename(filename)) return null;
  try {
    const bytes = await readFile(localProofPath(filename));
    return {
      bytes,
      contentType: filename.toLowerCase().endsWith(".png") ? "image/png" : "image/jpeg",
    };
  } catch {
    return null;
  }
}
