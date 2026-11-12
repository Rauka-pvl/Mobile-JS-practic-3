import { ActivityIndicator, Pressable, StyleSheet, Text, View } from 'react-native';
import type { DetailState } from '../hooks/useItem.ts';
import { categoryLabel, variant } from '../lib/variant.ts';
import { TodoNote } from './TodoNote.tsx';
import { colors, common } from './theme.ts';

type Props = { state: DetailState; onRetry: () => void; onBack: () => void };

// P03-STATES: загрузка, «не найдено», ошибка с повтором, карточка.
export function ItemDetails({ state, onRetry, onBack }: Props) {
  // TODO P03-STATES: состояния экрана одной находки.
  // 'loading': ActivityIndicator.
  // 'not-found': «Находка не найдена», пояснение и кнопка «К списку» (onBack).
  // 'error': как в списке: TodoNote при state.todo, текст и кнопка «Повторить».
  // 'ready': название, категория (categoryLabel), поле варианта (variant?.extraLabel: item.extra),
  //          дата, описание и статус «Хранится в бюро» или «Выдано владельцу».
  return <TodoNote code="P03-STATES">
    <Text selectable>{JSON.stringify(state).slice(0, 400)}</Text>
  </TodoNote>;
}

const styles = StyleSheet.create({
  card: { margin: 12, padding: 16, gap: 8, backgroundColor: '#fff', borderRadius: 10, borderColor: colors.line, borderWidth: 1 },
  title: { color: colors.ink, fontSize: 22, fontWeight: '700', textAlign: 'center' },
  line: { color: colors.ink, fontSize: 16 },
  status: { color: colors.accent, fontSize: 16, fontWeight: '600' },
  returned: { color: colors.muted },
});
