import { createClient } from '@supabase/supabase-js';

let _serverClient = null;

export function getServerSupabaseClient() {
  if (!_serverClient) {
    const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
    const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

    if (!url || !serviceKey) {
      throw new Error('NEXT_PUBLIC_SUPABASE_URL dan SUPABASE_SERVICE_ROLE_KEY wajib diset di server.');
    }

    _serverClient = createClient(url, serviceKey);
  }
  return _serverClient;
}
