import React, { useEffect, useState } from 'react';
import Button from './components/atoms/Button';
import Input from './components/atoms/Input';
import UserList from './components/organisms/UserList';
import { getUsers, deleteUser } from './services/users';
import {
  APP_TITLE,
  APP_DESCRIPTION,
  ADD_CONTACT_BUTTON,
  SEARCH_PLACEHOLDER,
} from './constants/texts';
import './App.css';

interface User {
  id: number;
  name: string;
  description?: string;
}

function App() {
  const [users, setUsers] = useState<User[]>([]);
  const [currentPage, setCurrentPage] = useState<number>(1);
  const pageSize = 10;

  useEffect(() => {
    const load = async () => {
      try {
        const data = await getUsers(currentPage, pageSize);
        setUsers(data);
      } catch (err) {
        console.error('Error fetching users:', err);
      }
    };

    load();
  }, [currentPage]);

  const handleDelete = async (id: number) => {
    try {
      await deleteUser(id);
      setUsers((prev) => prev.filter((u) => u.id !== id));
    } catch (err) {
      console.error('Error deleting user:', err);
    }
  };

  return (
    <div className="app-container">
      <div className="app-header">
        <h1 className="app-title">{APP_TITLE}</h1>
      </div>

      <div className="app-description">{APP_DESCRIPTION}</div>
      <Button color="blue">{ADD_CONTACT_BUTTON}</Button>
      <div className="app-controls">
        <Input className="search-input" placeholder={SEARCH_PLACEHOLDER} />
      </div>

      <UserList
        users={users}
        currentPage={currentPage}
        pageSize={pageSize}
        total={users.length}
        onPageChange={setCurrentPage}
        onDelete={handleDelete}
      />
    </div>
  );
}

export default App;
