// src/components/ui/StatusBadge.jsx
import { View, Text } from 'react-native';
import { colors } from '../../constants/colors';

const getStatusConfig = (status) => ({
  pending: { label: 'В очереди', color: colors.WARNING, bg: '#FEF3C7' },
  in_progress: { label: 'Играет', color: colors.PRIMARY, bg: colors.PRIMARY_SOFT },
  completed: { label: 'Прослушано', color: colors.SUCCESS, bg: '#DCFCE7' },
  cancelled: { label: 'Пропущено', color: colors.ERROR, bg: '#FEE2E2' },
}[status] ?? { label: status, color: colors.TEXT_SECONDARY, bg: colors.BORDER });

export default function StatusBadge({ status }) {
  const c = getStatusConfig(status);
  return (
    <View style={{ alignSelf: 'flex-start', borderRadius: 100, paddingHorizontal: 10, paddingVertical: 4, backgroundColor: c.bg }}>
      <Text style={{ color: c.color, fontSize: 11, fontWeight: '700' }}>{c.label}</Text>
    </View>
  );
}