export interface User {
  id: number;
  name: string;
  description?: string;
}

export interface UserListProps {
  users: User[];
  onPageChange: (page: number) => void;
  currentPage: number;
  pageSize: number;
  total: number;
  onDelete?: (id: number) => void;
}