import { createClient } from '@supabase/supabase-js';
const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
// Guard so the app builds/runs locally before keys are set (auth features disabled).
export const supabase = url && key ? createClient(url, key) : {
  auth: {
    getUser: async () => ({ data: { user: null } }),
    onAuthStateChange: () => ({ data: { subscription: { unsubscribe() {} } } }),
    signOut: async () => {}, signInWithOAuth: async () => ({ error: new Error('Auth not configured') }),
    signUp: async () => ({ error: new Error('Auth not configured') }),
    signInWithPassword: async () => ({ error: new Error('Auth not configured') }),
    getSession: async () => ({ data: { session: null } }),
  },
  rpc: async () => ({ data: null, error: new Error('Auth not configured') }),
};
