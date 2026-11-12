import { MongoClient, type Filter } from 'mongodb';
import { requireVariant, TodoError } from './http.ts';
import { memoryStore } from './memoryStore.ts';
import type { Item, ItemStore } from './types.ts';

const uri = process.env.MONGODB_URI;

// Сервер разработки заново выполняет этот модуль на каждый запрос.
// Клиент MongoDB хранится в globalThis, чтобы не открывать новые подключения.
const shared = globalThis as typeof globalThis & { lostFoundClient?: MongoClient };

// Символы регулярного выражения из запроса ищутся буквально.
export function escapeRegex(text: string): string {
  return text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

export async function itemStore(): Promise<ItemStore> {
  const variant = requireVariant();
  if (!uri) return memoryStore(variant.items);

  // TODO P03-ATLAS: хранилище в MongoDB.
  // 1. Возьмите клиент из shared.lostFoundClient или создайте new MongoClient(uri) и сохраните его там.
  // 2. Получите коллекцию: client.db('lostfound').collection<Item>('items').
  // 3. Верните объект ItemStore: kind 'mongodb', list(query) и get(id).
  //    list: фильтр по category; поиск q без учёта регистра в title или description
  //    ($regex с escapeRegex(q) и $options 'i'); сортировка foundAt по убыванию, затем _id.
  //    get: один документ по _id или null.
  throw new TodoError('P03-ATLAS');
}
