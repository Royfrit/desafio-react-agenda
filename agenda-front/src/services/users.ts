import { UserServices } from "../Interface/Services.interface";

export async function getUsers(page = 1, limit = 10): Promise<UserServices[]> {
  const url = `http://localhost:9000/api/users?_page=${page}&_limit=${limit}`;
  const res = await fetch(url);
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  return res.json();
}

export async function deleteUser(id: number): Promise<boolean> {
  const url = `http://localhost:9000/api/users/${id}`;
  const res = await fetch(url, { method: 'DELETE' });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  return true;
}
