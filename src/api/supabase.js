import 'react-native-url-polyfill/auto';
import { createClient } from '@supabase/supabase-js';

const retryFetch = async (url, options = {}) => {
  // повторяем только чтение, чтобы не создавать дубли
  const attempts = (options.method || 'GET') === 'GET' ? 5 : 1;
  for (let i = 1; ; i++) {
    try {
      return await fetch(url, options);
    } catch (e) {
      if (i >= attempts) throw e;
      await new Promise((resolve) => setTimeout(resolve, 1000 * i));
    }
  }
};

export const supabase = createClient(
  'https://zkvmfrtorexxrvupoxmx.supabase.co',
  'sb_publishable_HwTUrRKHHFS9rn-L7rzVVw_J1Ql3PCc',
  { global: { fetch: retryFetch } }
);