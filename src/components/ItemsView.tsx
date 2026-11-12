import { ActivityIndicator, FlatList, Pressable, StyleSheet, Text, View } from 'react-native';
import type { ListState } from '../hooks/useItems.ts';
import { ItemCard } from './ItemCard.tsx';
import { TodoNote } from './TodoNote.tsx';
import { common } from './theme.ts';

type Props = { state: ListState; filtered: boolean; onRetry: () => void; onOpen: (id: string) => void };

// P03-STATES: загрузка, ошибка с повтором, пустой список, список.
export function ItemsView({ state, filtered, onRetry, onOpen }: Props) {
  // TODO P03-STATES: покажите отдельный экран для каждого state.status.
  // 'loading': ActivityIndicator и текст «Загружаем находки…».
  // 'error': TodoNote, если есть state.todo; текст state.message; кнопка «Повторить» вызывает onRetry.
  // 'ready' без находок: «Ничего не найдено…» при filtered, иначе «Находок пока нет.».
  // 'ready' с находками: над списком строка «По запросу «{state.q}»: N» (если q не пустой),
  //   затем FlatList из ItemCard; нажатие вызывает onOpen(item._id).
  return <TodoNote code="P03-STATES">
    <Text selectable>{JSON.stringify(state).slice(0, 400)}</Text>
  </TodoNote>;
}

const styles = StyleSheet.create({
  list: { padding: 12, gap: 10 },
});
