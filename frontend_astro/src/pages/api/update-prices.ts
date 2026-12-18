import type { APIRoute } from 'astro';
import { createClient } from '@supabase/supabase-js';
import { updateDataFromMinistry } from '../../lib/fuel';

export const GET: APIRoute = async ({ locals }) => {
  try {
    // Endpoint for syncing fuel prices from Ministry API to Supabase
    // Called hourly by GitHub Actions workflow
    // Writes need a service key: the public anon key is blocked by RLS on servicestations/price_history
    const { SUPABASE_URL, SUPABASE_SERVICE_KEY } = locals.runtime?.env ?? {};
    if (!SUPABASE_URL || !SUPABASE_SERVICE_KEY) {
      throw new Error('SUPABASE_URL and SUPABASE_SERVICE_KEY must be set as Cloudflare Pages secrets');
    }
    console.log('[update-prices] Starting fuel price synchronization');
    const result = await updateDataFromMinistry(createClient(SUPABASE_URL, SUPABASE_SERVICE_KEY));
    console.log('[update-prices] Sync completed:', result);
    return new Response(JSON.stringify(result), {
      status: 200,
      headers: { 'Content-Type': 'application/json' }
    });
  } catch (error: any) {
    console.error('[update-prices] Error during sync:', error);
    return new Response(JSON.stringify({ error: error.message, stack: error.stack }), {
      status: 500,
      headers: { 'Content-Type': 'application/json' }
    });
  }
};
