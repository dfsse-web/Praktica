import { useState } from 'react';
import AppBottomSheet from '../components/ui/AppBottomSheet';
import AppInput from '../components/ui/AppInput';
import AppButton from '../components/ui/AppButton';
import { useMusicStore } from '../store/useMusicStore';

export default function CreatePlaylistScreen({ navigation }) {
  const [name, setName] = useState('');
  const [saving, setSaving] = useState(false);
  const addPlaylist = useMusicStore((s) => s.addPlaylist);

  const create = async () => {
    setSaving(true);
    await addPlaylist(name.trim());
    navigation.goBack();
  };

  return (
    <AppBottomSheet visible title="Новый плейлист" onClose={navigation.goBack}>
      <AppInput label="Название" value={name} onChangeText={setName} />
      <AppButton title="Создать" loading={saving} disabled={!name.trim()} onPress={create} />
    </AppBottomSheet>
  );
}