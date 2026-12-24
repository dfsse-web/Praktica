// src/components/ui/AppCard.jsx
import { View, TouchableOpacity, StyleSheet } from 'react-native';
import { colors } from '../../constants/colors';

export default function AppCard({ children, onPress, style }) {
  const Box = onPress ? TouchableOpacity : View;
  return <Box onPress={onPress} style={[s.card, style]}>{children}</Box>;
}

const s = StyleSheet.create({
  card: { backgroundColor: colors.SURFACE, borderRadius: 14, padding: 14, marginBottom: 10,
    shadowColor: '#000', shadowOpacity: 0.06, shadowRadius: 8, shadowOffset: { width: 0, height: 2 }, elevation: 2 },
});