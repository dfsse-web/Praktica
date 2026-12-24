import { useState } from 'react';
import { Text, Pressable } from 'react-native';
import Screen from '../components/Screen';
import AppCard from '../components/ui/AppCard';
import AppButton from '../components/ui/AppButton';
import AppInput from '../components/ui/AppInput';
import AppBottomSheet from '../components/ui/AppBottomSheet';
import { useMusicStore } from '../store/useMusicStore';
import { colors } from '../constants/colors';

export default function PlaylistScreen({ route, navigation }) {
  const playlist = useMusicStore((s) => s.playlists.find((p) => p.id === route.params.id));
  const { saveTrack, removeTrack } = useMusicStore.getState();
  const [form, setForm] = useState(null);

  if (!playlist) return null;

  const change = (key) => (value) => setForm({ ...form, [key]: value });
  const save = async () => {
    const track = { ...form, artist: form.artist || 'VOLNA', duration: form.duration || '3:00' };
    if (await saveTrack(track)) setForm(null);
  };
  const remove = async () => {
    if (await removeTrack(form.id)) setForm(null);
  };

  return (
    <Screen>
      <Pressable onPress={navigation.goBack} style={{ marginBottom: 16 }}>
        <Text style={{ color: colors.PRIMARY, fontWeight: '600' }}>‹ Назад</Text>
      </Pressable>
      <Text style={{ fontSize: 24, fontWeight: '800', marginBottom: 16 }}>{playlist.title}</Text>
      <AppButton title="Добавить трек" style={{ marginBottom: 16 }}
        onPress={() => setForm({ playlist_id: playlist.id, title: '', artist: '', duration: '' })} />

      {playlist.tracks.map((t) => (
        <AppCard key={t.id} onPress={() => setForm(t)}>
          <Text style={{ fontWeight: '600' }}>{t.title}</Text>
          <Text style={{ color: colors.TEXT_MUTED }}>{t.artist} · {t.duration}</Text>
        </AppCard>
      ))}

      <AppBottomSheet visible={!!form} title={form?.id ? 'Изменить трек' : 'Новый трек'}
        onClose={() => setForm(null)}>
        <AppInput label="Название" value={form?.title} onChangeText={change('title')} />
        <AppInput label="Исполнитель" value={form?.artist} onChangeText={change('artist')} />
        <AppInput label="Длительность" value={form?.duration} onChangeText={change('duration')} />
        <AppButton title="Сохранить" disabled={!form?.title?.trim()} onPress={save} />
        {form?.id && <AppButton title="Удалить" variant="danger" style={{ marginTop: 10 }} onPress={remove} />}
      </AppBottomSheet>
    </Screen>
  );
}