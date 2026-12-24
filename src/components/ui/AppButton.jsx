// src/components/ui/AppButton.jsx
import { Pressable, Text, ActivityIndicator, StyleSheet } from 'react-native';
import { colors } from '../../constants/colors';

const variants = {
  primary: { bg: colors.PRIMARY, text: '#fff', border: colors.PRIMARY },
  secondary: { bg: colors.PRIMARY_SOFT, text: colors.PRIMARY_DARK, border: colors.PRIMARY_SOFT },
  outline: { bg: 'transparent', text: colors.PRIMARY, border: colors.PRIMARY },
  danger: { bg: colors.ERROR, text: '#fff', border: colors.ERROR },
};
const sizes = { sm: 36, md: 44, lg: 52 };

export default function AppButton({ title, onPress, variant = 'primary', size = 'md', loading, disabled, leftIcon, style }) {
  const v = variants[variant];
  return (
    <Pressable
      onPress={onPress}
      disabled={disabled || loading}
      style={({ pressed }) => [
        s.base,
        { height: sizes[size], backgroundColor: v.bg, borderColor: v.border },
        pressed && { opacity: 0.8 },
        disabled && { opacity: 0.5 },
        style,
      ]}
    >
      {loading ? <ActivityIndicator color={v.text} /> : (
        <>
          {leftIcon}
          <Text style={[s.text, { color: v.text }]}>{title}</Text>
        </>
      )}
    </Pressable>
  );
}

const s = StyleSheet.create({
  base: { flexDirection: 'row', gap: 8, alignItems: 'center', justifyContent: 'center', borderRadius: 10, borderWidth: 1, paddingHorizontal: 16 },
  text: { fontWeight: '600' },
});