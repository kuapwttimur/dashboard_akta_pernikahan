import React from "react";
import { useQuery } from "@tanstack/react-query";
import { Table, Spin, Alert } from "antd";
import { readUsersProfile } from "../services/users/read";


const Users = () => {
  const { data, isLoading, isError, error } = useQuery({
    queryKey: ['users'],
    queryFn: readUsersProfile,
  });

  // Kolom tabel Ant Design
  const columns = [
    {
      title: "Nama",
      dataIndex: "nama",
      key: "nama",
    },
    {
      title: "Jabatan",
      dataIndex: "jabatan",
      key: "jabatan",
    },
    {
      title: "Email",
      dataIndex: ["auth_user", "email"], // nested object dari join
      key: "email",
    },
  ];

  if (isLoading) return <Spin tip="Loading..." />;
  if (isError) return <Alert message="Error" description={error.message} type="error" />;

  return <Table dataSource={data.data} columns={columns} rowKey="user_id" />;
};

export default Users;
