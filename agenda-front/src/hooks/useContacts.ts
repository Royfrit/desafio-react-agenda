import { useState, useEffect, useCallback, useRef } from 'react';
import { message } from 'antd';
import { getUsers, deleteUser } from '../services/users';
import { UserServices } from '../Interface/Services.interface';
import { DELETE_ERROR_MESSAGE, USER_ERROR_MESSAGE } from '../constants/texts';

const PAGE_SIZE = 10;

export function useContacts() {
  const [users, setUsers] = useState<UserServices[]>([]);
  const [total, setTotal] = useState(0);
  const [currentPage, setCurrentPage] = useState(1);
  const [searchTick, setSearchTick] = useState(0);
  // ref instead of state to avoid recreating fetchUsers on every search
  const queryRef = useRef('');
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const fetchUsers = useCallback(async (page: number) => {
    try {
      const { data, total: count } = await getUsers(page, PAGE_SIZE, queryRef.current);
      setUsers(data);
      setTotal(count);
    } catch (err) {
      console.error(USER_ERROR_MESSAGE, err);
    }
  }, []);

  useEffect(() => {
    fetchUsers(currentPage);
  }, [currentPage, searchTick, fetchUsers]);

  // 400ms debounce to avoid hitting the API on every keystroke
  const handleSearch = (value: string) => {
    queryRef.current = value;
    if (timerRef.current) clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => {
      // React 18 batches both setState calls into one render → one fetch
      setCurrentPage(1);
      setSearchTick((t) => t + 1);
    }, 400);
  };

  const handleDelete = async (id: number) => {
    try {
      await deleteUser(id);
      // optimistic update: no refetch, just filter locally
      setUsers((prev) => prev.filter((u) => u.id !== id));
      setTotal((prev) => prev - 1);
    } catch (err) {
      message.error(DELETE_ERROR_MESSAGE);
    }
  };

  const handleAddSuccess = () => {
    // new contacts have a higher id and show up first (desc order)
    setCurrentPage(1);
    setSearchTick((t) => t + 1);
  };

  return {
    users,
    total,
    currentPage,
    pageSize: PAGE_SIZE,
    setCurrentPage,
    handleDelete,
    handleAddSuccess,
    handleSearch,
  };
}
