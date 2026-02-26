import { UserServices } from './Services.interface';

export interface ContactsContextValue {
  users: UserServices[];
  total: number;
  currentPage: number;
  pageSize: number;
  drawerOpen: boolean;
  setCurrentPage: (page: number) => void;
  handleDelete: (id: number) => void;
  handleAddSuccess: () => void;
  openDrawer: () => void;
  closeDrawer: () => void;
  handleSearch: (value: string) => void;
}
