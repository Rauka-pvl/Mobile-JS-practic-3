import { itemStore } from '../../lib/db.ts';
import { errorResponse, HttpError, requireVariant, TodoError } from '../../lib/http.ts';

// P03-API: GET /api/items?q=...&category=...
export async function GET(request: Request) {
  try {
    // TODO P03-API: список находок.
    // 1. Прочитайте q и category из new URL(request.url).searchParams; у q уберите пробелы по краям.
    // 2. q длиннее 50 символов: throw new HttpError(400, '...').
    //    category, которой нет в requireVariant().categories: тоже 400.
    // 3. const store = await itemStore(); найдите находки через store.list({ q, category })
    //    (пустые значения передайте как undefined).
    // 4. Верните Response.json({ items, store: store.kind }).
    throw new TodoError('P03-API');
  } catch (error) {
    return errorResponse(error);
  }
}
