import { Alert } from 'react-native';
import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { supabase } from '../api/supabase';

export const useMusicStore = create(persist((set, get) => ({
  playlists: [],

  load: async () => {
    const { data, error } = await supabase.from('playlists')
      .select('*, tracks(*)')
      .order('id')
      .order('id', { referencedTable: 'tracks' });
    Alert.alert('Проверка', error ? error.message : 'Плейлистов: ' + data.length);
if (error) return;
    set({ playlists: data });
  },

  run: async (query) => {
    const { error } = await query;
    await get().load();
    if (error) Alert.alert('Ошибка связи', 'Проверь, появилась ли запись, прежде чем повторять');
    return !error;
  },
  removeTrack: (id) => get().run(supabase.from('tracks').delete().eq('id', id)),
}), {
  name: 'volna',
  storage: createJSONStorage(() => AsyncStorage),
  partialize: (s) => ({ playlists: s.playlists }),
}));