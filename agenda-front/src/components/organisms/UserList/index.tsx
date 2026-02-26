import React from 'react';
import { Table, Empty, Avatar, Popconfirm } from 'antd';
import { DeleteOutlined, UserOutlined } from '@ant-design/icons';
import { UserListProps } from '../../../Interface/UserList.interface';
import { UserServices } from '../../../Interface/Services.interface';
import {
  COLUMN_NAME,
  COLUMN_DESCRIPTION,
  COLUMN_ACTIONS,
  EMPTY_LIST_TEXT,
  DELETE_CONFIRM_TITLE,
  DELETE_CONFIRM_OK,
  DELETE_CONFIRM_CANCEL,
} from '../../../constants/texts';
import './UserList.css';

const UserList: React.FC<UserListProps> = ({
  users,
  onPageChange,
  currentPage,
  pageSize,
  total,
  onDelete,
}) => {
  const dataSource = users.map((u) => ({ ...u, key: u.id }));

  const columns = [
    {
      title: COLUMN_NAME,
      dataIndex: 'name',
      key: 'name',
      render: (text: string, record: UserServices) => (
        <div className="user-cell">
          <Avatar src={record.photo} icon={<UserOutlined />} size={40} />
          <strong>{text}</strong>
        </div>
      ),
    },
    {
      title: COLUMN_DESCRIPTION,
      dataIndex: 'description',
      key: 'description',
      ellipsis: true,
    },
    {
      title: COLUMN_ACTIONS,
      key: 'actions',
      width: 100,
      align: 'center' as const,
      render: (_: unknown, record: UserServices) => (
        <Popconfirm
          title={DELETE_CONFIRM_TITLE}
          onConfirm={() => onDelete && onDelete(record.id)}
          okText={DELETE_CONFIRM_OK}
          cancelText={DELETE_CONFIRM_CANCEL}
        >
          <DeleteOutlined className="delete-icon" />
        </Popconfirm>
      ),
    },
  ];

  return (
    <Table
      columns={columns}
      dataSource={dataSource}
      pagination={{ current: currentPage, pageSize, total, onChange: onPageChange }}
      locale={{ emptyText: <Empty description={EMPTY_LIST_TEXT} /> }}
      size="middle"
    />
  );
};

export default UserList;
