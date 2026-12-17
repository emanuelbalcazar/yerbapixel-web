import { createClient } from '@/lib/supabase/client';

const MAX_BYTES = 5 * 1024 * 1024;

/** Sube una imagen al bucket game-assets y devuelve la URL pública. */
export async function uploadGameAsset(
  folder: string,
  file: File,
): Promise<string> {
  if (file.size > MAX_BYTES) {
    throw new Error('La imagen supera 5 MB.');
  }
  if (!file.type.startsWith('image/')) {
    throw new Error('Solo se permiten imágenes.');
  }

  const ext = (file.name.split('.').pop() || 'jpg').toLowerCase();
  const path = `${folder}/${Date.now()}-${Math.random().toString(36).slice(2, 8)}.${ext}`;
  const supabase = createClient();
  const { error } = await supabase.storage.from('game-assets').upload(path, file, {
    upsert: false,
    contentType: file.type,
    cacheControl: '3600',
  });
  if (error) throw error;

  const { data } = supabase.storage.from('game-assets').getPublicUrl(path);
  return data.publicUrl;
}
