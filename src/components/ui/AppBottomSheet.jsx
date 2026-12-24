// src/components/ui/AppBottomSheet.jsx
import { useEffect, useRef } from 'react';
import { Modal, View, Text, Pressable, Animated, KeyboardAvoidingView, Platform, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '../../constants/colors';

export default function AppBottomSheet({ visible, onClose, title, children }) {
  const anim = useRef(new Animated.Value(0)).current;
  const run = (toValue, done) =>
    Animated.timing(anim, { toValue, duration: 250, useNativeDriver: true }).start(done);

  useEffect(() => { if (visible) run(1); }, [visible]);
  const close = () => run(0, onClose);

  return (
    <Modal visible={visible} transparent animationType="none" onRequestClose={close}>
      <KeyboardAvoidingView style={s.root} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
        <Animated.View style={[StyleSheet.absoluteFill, { opacity: anim }]}>
          <Pressable style={s.backdrop} onPress={close} />
        </Animated.View>
        <Animated.View style={[s.sheet, { transform: [{ translateY: anim.interpolate({ inputRange: [0, 1], outputRange: [500, 0] }) }] }]}>
          <View style={s.handle} />
          <View style={s.head}>
            <Text style={s.title}>{title}</Text>
            <Pressable onPress={close}><Ionicons name="close" size={22} color={colors.TEXT} /></Pressable>
          </View>
          {children}
        </Animated.View>
      </KeyboardAvoidingView>
    </Modal>
  );
}

const s = StyleSheet.create({
  root: { flex: 1, justifyContent: 'flex-end' },
  backdrop: { flex: 1, backgroundColor: 'rgba(0,0,0,0.5)' },
  sheet: { backgroundColor: colors.SURFACE, borderTopLeftRadius: 20, borderTopRightRadius: 20, padding: 20, paddingBottom: 32 },
  handle: { alignSelf: 'center', width: 40, height: 4, borderRadius: 2, backgroundColor: colors.BORDER, marginBottom: 12 },
  head: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 16 },
  title: { fontSize: 18, fontWeight: '700', color: colors.TEXT },
});