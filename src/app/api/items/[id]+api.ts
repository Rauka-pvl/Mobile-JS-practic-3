import { itemStore } from '../../../lib/db.ts';
import { errorResponse, HttpError, TodoError } from '../../../lib/http.ts';

// P03-API: GET /api/items/D-101
export async function GET(_request: Request, { id }: Record<string, string>) {
  try {
    // TODO P03-API: одна находка по номеру id из адреса.
    // Найдите её через store.get(id). Нет такой: throw new HttpError(404, 'Находка не найдена').
    // Есть: Response.json({ item, store: store.kind }).
    throw new TodoError('P03-API');
  } catch (error) {
    return errorResponse(error);
  }
}
