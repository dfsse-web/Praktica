import { useEffect, useState } from 'react';
import { Text } from 'react-native';
import Screen from '../components/Screen';
import AppInput from '../components/ui/AppInput';
import AppCard from '../components/ui/AppCard';
import { useMusicStore } from '../store/useMusicStore';

export default function SearchScreen({ route }) {
  const playlists = useMusicStore((s) => s.playlists);
  const [query, setQuery] = useState('');
  useEffect(() => { if (route.params?.query != null) setQuery(route.params.query); }, [route.params]);
  const found = playlists.flatMap((p) => p.tracks)
    .filter((t) => t.title.toLowerCase().includes(query.toLowerCase()));

  return (
    <Screen title="Поиск">
      <AppInput icon="search" placeholder="Поиск музыки" value={query} onChangeText={setQuery} />
      {found.map((t) => <AppCard key={t.id}><Text>{t.title}</Text></AppCard>)}
      {!found.length && <Text>Ничего не найдено</Text>}
    </Screen>
  );
}