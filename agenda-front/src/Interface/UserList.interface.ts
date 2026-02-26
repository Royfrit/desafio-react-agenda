import { UserServices } from './Services.interface';

export interface UserListProps {
  users: UserServices[];
  onPageChange: (page: number) => void;
  currentPage: number;
  pageSize: number;
  total: number;
  onDelete?: (id: number) => void;
}