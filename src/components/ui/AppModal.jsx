// src/components/ui/AppModal.jsx
import { Modal, Pressable, Text, StyleSheet } from 'react-native';
import { colors } from '../../constants/colors';

export default function AppModal({ visible, onClose, title, children }) {
  return (
    <Modal visible={visible} transparent animationType="fade" onRequestClose={onClose}>
      <Pressable style={s.backdrop} onPress={onClose}>
        <Pressable style={s.box}>
          <Text style={s.title}>{title}</Text>
          {children}
        </Pressable>
      </Pressable>
    </Modal>
  );
}

const s = StyleSheet.create({
  backdrop: { flex: 1, justifyContent: 'center', padding: 24, backgroundColor: 'rgba(0,0,0,0.5)' },
  box: { backgroundColor: colors.SURFACE, borderRadius: 16, padding: 20 },
  title: { fontSize: 18, fontWeight: '700', marginBottom: 12, color: colors.TEXT },
});