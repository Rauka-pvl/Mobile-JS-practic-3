import { useEffect, useState } from 'react';
import { ApiError, getItems, messageOf } from '../api/client.ts';
import type { Item, ItemQuery } from '../lib/types.ts';

export type ListState =
  | { status: 'loading' }
  | { status: 'ready'; items: Item[]; q: string }
  | { status: 'error'; message: string; todo?: string };

function errorState(error: unknown): ListState {
  return { status: 'error', message: messageOf(error), todo: error instanceof ApiError ? error.todo : undefined };
}

export function useItems(query: ItemQuery): { state: ListState; retry: () => void; todo?: string } {
  const [state, setState] = useState<ListState>({ status: 'loading' });
  const [attempt, setAttempt] = useState(0);

  // TODO P03-STALE: ответ на старый запрос не должен заменять ответ на новый.
  // Сейчас каждый ответ записывается в состояние, даже если запрос уже устарел.
  // Создайте в эффекте AbortController, передайте controller.signal в getItems,
  // в очистке эффекта вызовите controller.abort(), а ошибку отменённого запроса не показывайте.
  // Затем удалите todo из возвращаемого объекта.
  useEffect(() => {
    setState({ status: 'loading' });
    getItems(query)
      .then(({ items }) => setState({ status: 'ready', items, q: query.q ?? '' }))
      .catch((error) => setState(errorState(error)));
  }, [query.q, query.category, attempt]);

  return { state, retry: () => setAttempt((count) => count + 1), todo: 'P03-STALE' };
}
