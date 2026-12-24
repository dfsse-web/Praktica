// src/components/ui/AppInput.jsx
import { useRef, useState } from 'react';
import { View, Text, TextInput, Pressable, Animated, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '../../constants/colors';

export default function AppInput({ label, error, icon, isPassword, multiline, numberOfLines = 4, onFocus, onBlur, ...rest }) {
  const [isFocused, setFocused] = useState(false);
  const [secure, setSecure] = useState(true);
  const anim = useRef(new Animated.Value(0)).current;

  const focus = (on) => {
    setFocused(on);
    Animated.timing(anim, { toValue: on ? 1 : 0, duration: 200, useNativeDriver: false }).start();
  };
  const borderColor = error ? colors.ERROR
    : anim.interpolate({ inputRange: [0, 1], outputRange: [colors.BORDER, colors.PRIMARY] });

  return (
    <View style={s.wrap}>
      {label && <Text style={s.label}>{label}</Text>}
      <Animated.View style={[s.box, { borderColor }]}>
        {icon && <Ionicons name={icon} size={18} color={isFocused ? colors.PRIMARY : colors.TEXT_MUTED} />}
        <TextInput
          {...rest}
          style={[s.input, multiline && { height: numberOfLines * 22, textAlignVertical: 'top' }]}
          placeholderTextColor={colors.TEXT_MUTED}
          multiline={multiline}
          numberOfLines={multiline ? numberOfLines : 1}
          secureTextEntry={isPassword && secure}
          onFocus={(e) => { focus(true); onFocus?.(e); }}
          onBlur={(e) => { focus(false); onBlur?.(e); }}
        />
        {isPassword && (
          <Pressable onPress={() => setSecure(!secure)}>
            <Ionicons name={secure ? 'eye-outline' : 'eye-off-outline'} size={20} color={colors.TEXT_MUTED} />
          </Pressable>
        )}
      </Animated.View>
      {!!error && <Text style={s.error}>{error}</Text>}
    </View>
  );
}

const s = StyleSheet.create({
  wrap: { marginBottom: 12 },
  label: { marginBottom: 6, color: colors.TEXT_SECONDARY, fontSize: 13 },
  box: { flexDirection: 'row', alignItems: 'center', gap: 8, borderWidth: 1, borderRadius: 10, paddingHorizontal: 12, backgroundColor: colors.SURFACE },
  input: { flex: 1, paddingVertical: 11, color: colors.TEXT },
  error: { marginTop: 4, color: colors.ERROR, fontSize: 12 },
});