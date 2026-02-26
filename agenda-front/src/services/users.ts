import { UserServices } from "../Interface/Services.interface";

export async function getUsers(
  page = 1,
  limit = 10
): Promise<{ data: UserServices[]; total: number }> {
  const url = `http://localhost:9000/api/users?_page=${page}&_limit=${limit}&_sort=id&_order=desc`;
  const res = await fetch(url);
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  const total = parseInt(res.headers.get('X-Total-Count') || '0', 10);
  const data: UserServices[] = await res.json();
  return { data, total };
}

export async function createUser(data: { name: string; description: string; photo: string }): Promise<UserServices> {
  const url = `http://localhost:9000/api/users`;
  const res = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  return res.json();
}

export async function deleteUser(id: number): Promise<boolean> {
  const url = `http://localhost:9000/api/users/${id}`;
  const res = await fetch(url, { method: 'DELETE' });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  return true;
}
