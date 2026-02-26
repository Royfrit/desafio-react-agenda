import { useEffect, useState } from 'react';
import { message } from 'antd';
import Button from './components/atoms/Button';
import Input from './components/atoms/Input';
import UserList from './components/organisms/UserList';
import NewContactDrawer from './components/organisms/NewContactDrawer';
import { PlusOutlined } from '@ant-design/icons';
import { getUsers, deleteUser } from './services/users';
import {
  APP_TITLE,
  APP_DESCRIPTION,
  ADD_CONTACT_BUTTON,
  SEARCH_PLACEHOLDER,
  DELETE_ERROR_MESSAGE,
} from './constants/texts';
import './App.css';

interface User {
  id: number;
  name: string;
  description?: string;
  photo?: string;
}

function App() {
  const [users, setUsers] = useState<User[]>([]);
  const [total, setTotal] = useState(0);
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const pageSize = 10;

  const loadUsers = async (page: number) => {
    try {
      const { data, total: count } = await getUsers(page, pageSize);
      setUsers(data);
      setTotal(count);
    } catch (err) {
      console.error('Error fetching users:', err);
    }
  };

  useEffect(() => {
    loadUsers(currentPage);
  }, [currentPage]);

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
    loadUsers(1);
  };

  return (
    <div className="app-container">
      <div className="app-header">
        <h1 className="app-title">{APP_TITLE}</h1>
      </div>

      <div className="app-description">{APP_DESCRIPTION}</div>
      <Button color="blue" onClick={() => setDrawerOpen(true)} icon={<PlusOutlined />}>{ADD_CONTACT_BUTTON}</Button>
      <div className="app-controls">
        <Input className="search-input" placeholder={SEARCH_PLACEHOLDER} />
      </div>

      <UserList
        users={users}
        currentPage={currentPage}
        pageSize={pageSize}
        total={total}
        onPageChange={setCurrentPage}
        onDelete={handleDelete}
      />

      <NewContactDrawer
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        onSuccess={handleAddSuccess}
      />
    </div>
  );
}

export default App;
