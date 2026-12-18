type Runtime = import('@astrojs/cloudflare').Runtime<{
  SUPABASE_URL?: string;
  SUPABASE_SERVICE_KEY?: string;
}>;

declare namespace App {
  interface Locals extends Runtime {}
}
