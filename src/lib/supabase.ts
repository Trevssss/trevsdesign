/**
 * Supabase client (browser + server).
 *
 * Secrets (service-role key) never leave the server. The browser only gets the
 * public anon key. If NEXT_PUBLIC_SUPABASE_URL / ANON_KEY are missing, calls
 * fall back gracefully so the static site still renders and forms post to
 * SplitForms instead.
 */

import { createBrowserClient, createServerClient as createSupabaseServerClient } from '@supabase/ssr';

export function isSupabaseConfigured(): boolean {
  return Boolean(process.env.NEXT_PUBLIC_SUPABASE_URL && process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY);
}

export function createClient() {
  return createBrowserClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL ?? '',
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ?? ''
  );
}

export function createServerClient() {
  return createSupabaseServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL ?? '',
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ?? '',
    { cookies: { getAll: () => [] } }
  );
}

/**
 * Client-side helpers used only when Supabase is connected. Admin edit/delete
 * routes use the service-role key in server actions instead.
 */

export async function fetchTable(table: string, select = '*', order = 'order asc') {
  if (!isSupabaseConfigured()) return { data: null, error: null };
  const sb = createClient();
  const { data, error } = await sb.from(table).select(select).order(order.split(' ')[0], { ascending: order.endsWith('asc') });
  return { data, error };
}

export async function upsertRow(table: string, row: Record<string, unknown>) {
  if (!isSupabaseConfigured()) return { error: new Error('supabase_not_configured') };
  const sb = createClient();
  return sb.from(table).upsert(row, { onConflict: 'slug' }).select().single();
}

export async function deleteRow(table: string, id: string | number) {
  if (!isSupabaseConfigured()) return { error: new Error('supabase_not_configured') };
  const sb = createClient();
  return sb.from(table).delete().eq('id', id);
}

/**
 * Storage uploads for project images, logos, before/after images.
 * Only called in browser; the bucket is public-readable, writeable by admin.
 */

export async function uploadFile(bucket: string, path: string, file: File) {
  if (!isSupabaseConfigured()) return { error: new Error('supabase_not_configured') };
  const sb = createClient();
  return sb.storage.from(bucket).upload(path, file, { cacheControl: '3600', upsert: true });
}

export function getPublicUrl(bucket: string, path: string) {
  if (!isSupabaseConfigured()) return null;
  const sb = createClient();
  const { data } = sb.storage.from(bucket).getPublicUrl(path);
  return data?.publicUrl ?? null;
}
