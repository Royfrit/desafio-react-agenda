import Button from '../components/atoms/Button';
import Input from '../components/atoms/Input';
import UserList from '../components/organisms/UserList';
import NewContactDrawer from '../components/organisms/NewContactDrawer';
import { PlusOutlined, SearchOutlined } from '@ant-design/icons';
import { useContactsContext } from '../context/ContactsContext';
import {
  APP_TITLE,
  APP_DESCRIPTION,
  ADD_CONTACT_BUTTON,
  SEARCH_PLACEHOLDER,
} from '../constants/texts';
import '../pages/ContactsPage.css';
import { FC } from 'react';

const ContactsPage: FC = () => {
  const {
    users,
    total,
    currentPage,
    pageSize,
    drawerOpen,
    setCurrentPage,
    handleDelete,
    handleAddSuccess,
    openDrawer,
    closeDrawer,
    handleSearch,
  } = useContactsContext();

  return (
    <div className="app-container">
      <div className="app-header">
        <h1 className="app-title">{APP_TITLE}</h1>
      </div>

      <div className="app-description">{APP_DESCRIPTION}</div>
      <Button color="blue" size="large" onClick={openDrawer} icon={<PlusOutlined />}>
        {ADD_CONTACT_BUTTON}
      </Button>
      <div className="app-controls">
        <Input className="search-input" placeholder={SEARCH_PLACEHOLDER} suffix={<SearchOutlined />} onChange={(e) => handleSearch(e.target.value)} />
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
        onClose={closeDrawer}
        onSuccess={handleAddSuccess}
      />
    </div>
  );
};

export default ContactsPage;
