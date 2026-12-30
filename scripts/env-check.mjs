import fs from 'node:fs';
import path from 'node:path';

const root = path.resolve(path.dirname(new URL(import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, '$1')), '..');
const envPath = path.join(root, '.env.local');
const env = {};
if (fs.existsSync(envPath)) {
  for (const line of fs.readFileSync(envPath, 'utf8').split(/\r?\n/)) {
    const m = line.match(/^\s*([A-Z0-9_]+)\s*=\s*(.*)\s*$/);
    if (m && !line.trim().startsWith('#')) env[m[1]] = m[2].trim();
  }
}

const has = (k) => Boolean(env[k]);
const supabase = has('NEXT_PUBLIC_SUPABASE_URL') && has('NEXT_PUBLIC_SUPABASE_ANON_KEY') && has('SUPABASE_SERVICE_ROLE_KEY');
const paystack = env.PAYSTACK_ENABLED === 'true' && has('PAYSTACK_SECRET_KEY') && has('NEXT_PUBLIC_PAYSTACK_PUBLIC_KEY');

console.log(`.env.local: ${fs.existsSync(envPath) ? 'found' : 'missing (copy .env.example to .env.local)'}`);
console.log(`Public site + SplitForms: ready (key already embedded)`);
console.log(`Client room + Studio desk (Supabase): ${supabase ? 'configured' : 'off — add URL, anon key, service_role key, ADMIN_EMAILS'}`);
console.log(`Paystack card payments: ${paystack ? 'configured' : 'off — current bank transfer + booking flow stays'}`);
console.log(`Follow-up emails (Resend): ${has('RESEND_API_KEY') ? 'configured' : 'off — drafts never auto-sent'}`);
