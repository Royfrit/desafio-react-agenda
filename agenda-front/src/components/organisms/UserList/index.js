import { Table, Empty } from 'antd';
import { DeleteOutlined } from '@ant-design/icons';

/**
 * Table-based UserList
 * @param users        array of { id, name, description }
 * @param onPageChange callback(page)
 * @param currentPage  number
 * @param pageSize     number
 * @param total        number
 * @param onDelete     optional callback(id) when delete icon clicked
 */
const UserList = ({ users, onPageChange, currentPage, pageSize, total, onDelete }) => {
  const paginatedUsers = users.slice((currentPage - 1) * pageSize, currentPage * pageSize);

  const dataSource = paginatedUsers.map((u) => ({ ...u, key: u.id }));

  const columns = [
    {
      title: 'Nombre',
      dataIndex: 'name',
      key: 'name',
      render: (text) => <strong>{text}</strong>,
    },
    {
      title: 'Descripción',
      dataIndex: 'description',
      key: 'description',
      ellipsis: true,
    },
    {
      title: 'Acciones',
      key: 'actions',
      width: 100,
      align: 'center',
      render: (_, record) => (
        <DeleteOutlined
          onClick={() => onDelete && onDelete(record.id)}
          style={{ color: 'red', cursor: 'pointer' }}
        />
      ),
    },
  ];

  return (
    <div>
      <Table
        columns={columns}
        dataSource={dataSource}
        pagination={{ current: currentPage, pageSize, total, onChange: onPageChange }}
        locale={{ emptyText: <Empty description="No hay contactos" /> }}
        size="middle"
      />
    </div>
  );
};

export default UserList;