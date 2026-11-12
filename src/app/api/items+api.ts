import { itemStore } from '../../lib/db.ts';
import { errorResponse, HttpError, requireVariant } from '../../lib/http.ts';

const MAX_QUERY_LENGTH = 50;

// P03-API: GET /api/items?q=...&category=...
export async function GET(request: Request) {
  try {
    const params = new URL(request.url).searchParams;
    const q = params.get('q')?.trim() ?? '';
    const category = params.get('category') ?? '';

    if (q.length > MAX_QUERY_LENGTH) {
      throw new HttpError(400, `Запрос длиннее ${MAX_QUERY_LENGTH} символов`);
    }
    if (category && !requireVariant().categories.some((known) => known.id === category)) {
      throw new HttpError(400, `Неизвестная категория: ${category}`);
    }

    const store = await itemStore();
    const items = await store.list({ q: q || undefined, category: category || undefined });
    return Response.json({ items, store: store.kind });
  } catch (error) {
    return errorResponse(error);
  }
}
