import { Text } from 'react-native';
import AppCard from './ui/AppCard';
import { useMusicStore } from '../store/useMusicStore';
import { colors } from '../constants/colors';

export default function PlaylistList({ navigation }) {
  const playlists = useMusicStore((s) => s.playlists);
  return playlists.map((p) => (
    <AppCard key={p.id} onPress={() => navigation.navigate('Playlist', { id: p.id })}>
      <Text style={{ fontWeight: '600', color: colors.TEXT }}>{p.title}</Text>
      <Text style={{ color: colors.TEXT_MUTED }}>Треков: {p.tracks.length}</Text>
    </AppCard>
  ));
}