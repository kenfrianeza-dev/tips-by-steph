import { createClient } from "@supabase/supabase-js";
import { PROOF_URL_TTL_SECONDS } from "@/lib/booking-rules";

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

export async function uploadProof(path: string, body: Uint8Array, contentType: string) {
  const store = storage();
  if (!store) return { error: "Supabase storage is not configured." as const };
  const { error } = await store.client.storage.from(store.bucket).upload(path, body, {
    contentType,
    upsert: false,
    cacheControl: "0",
  });
  if (error) return { error: error.message };
  return { path };
}

export async function removeProof(path: string) {
  const store = storage();
  if (!store) return;
  await store.client.storage.from(store.bucket).remove([path]);
}

export async function signProofUrl(path: string) {
  const store = storage();
  if (!store) return null;
  const { data, error } = await store.client.storage
    .from(store.bucket)
    .createSignedUrl(path, PROOF_URL_TTL_SECONDS);
  if (error || !data?.signedUrl) return null;
  return data.signedUrl;
}
