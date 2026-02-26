import { useState, useEffect, useCallback } from 'react';
import { message } from 'antd';
import { getUsers, deleteUser } from '../services/users';
import { UserServices } from '../Interface/Services.interface';
import { DELETE_ERROR_MESSAGE, USER_ERROR_MESSAGE } from '../constants/texts';

const PAGE_SIZE = 10;

export function useContacts() {
  const [users, setUsers] = useState<UserServices[]>([]);
  const [total, setTotal] = useState(0);
  const [currentPage, setCurrentPage] = useState(1);

  const fetchUsers = useCallback(async (page: number) => {
    try {
      const { data, total: count } = await getUsers(page, PAGE_SIZE);
      setUsers(data);
      setTotal(count);
    } catch (err) {
      console.error(USER_ERROR_MESSAGE, err);
    }
  }, []);

  useEffect(() => {
    fetchUsers(currentPage);
  }, [currentPage, fetchUsers]);

  const handleDelete = async (id: number) => {
    try {
      await deleteUser(id);
      setUsers((prev) => prev.filter((u) => u.id !== id));
      setTotal((prev) => prev - 1);
    } catch (err) {
      message.error(DELETE_ERROR_MESSAGE);
    }
  };

  const handleAddSuccess = () => {
    setCurrentPage(1);
    fetchUsers(1);
  };

  return {
    users,
    total,
    currentPage,
    pageSize: PAGE_SIZE,
    setCurrentPage,
    handleDelete,
    handleAddSuccess,
  };
}
