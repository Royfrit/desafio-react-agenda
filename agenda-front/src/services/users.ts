import { UserServices } from "../Interface/Services.interface";
import { JSON_HEADERS, TOTAL_COUNT_HEADER, httpError } from "../constants/api";
import { API_URL } from "../config/config";

// returns a paginated list of users, optionally filtered by text
export async function getUsers(page = 1, limit = 10, query = ''): Promise<{ data: UserServices[]; total: number }> {
  let url = `${API_URL}?_page=${page}&_limit=${limit}&_sort=id&_order=desc`; // desc to show newest first
  if (query) url += `&q=${encodeURIComponent(query)}`; // the API supports text search with ?q=
  const res = await fetch(url);
  if (!res.ok) throw new Error(httpError(res.status));
  const total = parseInt(res.headers.get(TOTAL_COUNT_HEADER) || '0', 10); // total comes in the header, not the body
  const data: UserServices[] = await res.json();
  return { data, total };
}

// creates a new user
export async function createUser(data: { name: string; description: string; photo: string }): Promise<UserServices> {
  const res = await fetch(API_URL, {
    method: 'POST',
    headers: JSON_HEADERS,
    body: JSON.stringify(data),
  });
  if (!res.ok) throw new Error(httpError(res.status));
  return res.json();
}

// deletes a user by id
export async function deleteUser(id: number): Promise<boolean> {
  const res = await fetch(`${API_URL}/${id}`, { method: 'DELETE' });
  if (!res.ok) throw new Error(httpError(res.status));
  return true;
}
