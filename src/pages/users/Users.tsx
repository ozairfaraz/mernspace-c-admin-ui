import { Breadcrumb, Space, Table } from "antd";
import type { TableProps } from "antd";
import { RightOutlined } from "@ant-design/icons";
import { Link, Navigate } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { getUsers } from "../../http/api";
import type { User } from "../../types";
import { useAuthStore } from "../../store";
import UserFilter from "./UserFilter";

const columns: TableProps<User>["columns"] = [
  { title: "ID", dataIndex: "id", key: "id" },
  {
    title: "Name",
    key: "name",
    render: (_, record) => `${record.firstName} ${record.lastName}`,
  },
  { title: "Email", dataIndex: "email", key: "email" },
  { title: "Role", dataIndex: "role", key: "role" },
];

const Users = () => {
  const {
    data: users,
    isLoading,
    error,
  } = useQuery({
    queryKey: ["users"],
    queryFn: async () => getUsers().then((res) => res.data),
  });

  const { user } = useAuthStore();
  if (user?.role !== "admin") return <Navigate to="/" replace={true} />;

  return (
    <>
      <Space orientation="vertical" size="large" style={{ width: "100%" }}>
        <Breadcrumb
          separator={<RightOutlined />}
          items={[{ title: <Link to="/">Dashboard</Link> }, { title: "Users" }]}
        />
        {isLoading && <div>Loading...</div>}
        {error && <div>{error.message}</div>}
        <UserFilter
          onFilterChange={(filterName: string, filterValue: string) => {
            console.log(filterName, filterValue);
          }}
        />
        <Table columns={columns} dataSource={users} rowKey="id" />
      </Space>
    </>
  );
};

export default Users;
