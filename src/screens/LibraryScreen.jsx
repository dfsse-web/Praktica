// src/screens/LibraryScreen.jsx
import Screen from '../components/Screen';
import PlaylistList from '../components/PlaylistList';
import AppButton from '../components/ui/AppButton';

export default function LibraryScreen({ navigation }) {
  return (
    <Screen title="Медиатека">
      <AppButton title="Создать плейлист" style={{ marginBottom: 16 }} onPress={() => navigation.navigate('CreatePlaylist')} />
      <PlaylistList navigation={navigation} />
    </Screen>
  );
}