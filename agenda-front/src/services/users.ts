import { UserServices } from "../Interface/Services.interface";
import { JSON_HEADERS, TOTAL_COUNT_HEADER, httpError } from "../constants/api";
import { API_URL } from "../config/config";

export async function getUsers(page = 1, limit = 10): Promise<{ data: UserServices[]; total: number }> {
  const url = `${API_URL}?_page=${page}&_limit=${limit}&_sort=id&_order=desc`;
  const res = await fetch(url);
  if (!res.ok) throw new Error(httpError(res.status));
  const total = parseInt(res.headers.get(TOTAL_COUNT_HEADER) || '0', 10);
  const data: UserServices[] = await res.json();
  return { data, total };
}

export async function createUser(data: { name: string; description: string; photo: string }): Promise<UserServices> {
  const res = await fetch(API_URL, {
    method: 'POST',
    headers: JSON_HEADERS,
    body: JSON.stringify(data),
  });
  if (!res.ok) throw new Error(httpError(res.status));
  return res.json();
}

export async function deleteUser(id: number): Promise<boolean> {
  const res = await fetch(`${API_URL}/${id}`, { method: 'DELETE' });
  if (!res.ok) throw new Error(httpError(res.status));
  return true;
}
