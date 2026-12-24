// src/components/Screen.jsx
import { ScrollView, Text } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { colors } from '../constants/colors';

export default function Screen({ title, children }) {
  return (
    <SafeAreaView edges={['top']} style={{ flex: 1, backgroundColor: colors.BACKGROUND }}>
      <ScrollView contentContainerStyle={{ padding: 16 }} keyboardShouldPersistTaps="handled">
        {title && <Text style={{ fontSize: 24, fontWeight: '800', color: colors.TEXT, marginBottom: 16 }}>{title}</Text>}
        {children}
      </ScrollView>
    </SafeAreaView>
  );
}