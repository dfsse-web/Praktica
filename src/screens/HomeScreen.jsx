import { useEffect, useState } from 'react';
import { Text } from 'react-native';
import Screen from '../components/Screen';
import PlaylistList from '../components/PlaylistList';
import AppButton from '../components/ui/AppButton';
import { supabase } from '../api/supabase';
import { useMusicStore } from '../store/useMusicStore';

export default function HomeScreen({ navigation }) {
  const [status, setStatus] = useState('Загрузка...');

  const check = async () => {
    setStatus('Загрузка...');
    const { data, error } = await supabase.from('playlists').select('*, tracks(*)');
    setStatus(error ? 'Ошибка: ' + error.message : 'Плейлистов в базе: ' + data.length);
    useMusicStore.getState().load();
  };

  useEffect(() => { check(); }, []);

  return (
    <Screen title="Моя музыка">
      <Text style={{ marginBottom: 12, color: 'red' }}>{status}</Text>
      <PlaylistList navigation={navigation} />
      <AppButton title="Проверить базу" onPress={check} />
    </Screen>
  );
}