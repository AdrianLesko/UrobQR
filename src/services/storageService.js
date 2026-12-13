import { supabase } from '../lib/supabase'
import { validateFile } from '../utils/validators'

const BUCKET_NAME = 'uploads'

export async function uploadFileAndGetUrl(file) {
  if (!file) return

  const check = validateFile(file)

  if (!check.valid) {
    throw new Error(check.error)
  }

  const extension = file.name.split('.').pop()?.toLowerCase() || 'bin'
  const filepath = `${crypto.randomUUID()}.${extension}`

  const { error: uploadError } = await supabase.storage
    .from(BUCKET_NAME)
    .upload(filepath, file, {
      contentType: file.type,
      upsert: false
    })


  if (uploadError) {
    throw new Error('Súbor sa nepodarilo nahrať. Vyskúšaj to znova')
  }

  const { data } = supabase.storage
    .from(BUCKET_NAME)
    .getPublicUrl(filepath)

  return data.publicUrl
}
