import React, { useEffect, useState } from "react";
import { Button, Form, Input, Typography, Card } from "antd";
import { supabase } from "../supabaseClient"; // sesuaikan path
import { useNavigate } from "react-router-dom";
import toast, { Toaster } from "react-hot-toast";
import logo from "./../assets/logo_kua.png"; // sesuaikan path

const { Title, Text } = Typography;

export default function Login() {
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const isAuthenticated = localStorage.getItem("isAuthenticated") === "true";

  useEffect(() => {
    if (isAuthenticated) {
      navigate("/", { replace: true });
    }
  }, [isAuthenticated, navigate]);

  const onFinish = async (values) => {
    setLoading(true);
    const { email, password } = values;

    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    setLoading(false);

    if (error || !data.session) {
      toast.error(error?.message || "Email atau password salah!");
    } else {
      toast.success("Login berhasil!");
      localStorage.setItem("isAuthenticated", "true");
      navigate("/", { replace: true });
    }
  };

  return (
    <div className="w-screen h-screen flex justify-center items-center bg-gradient-to-r from-slate-200 to-slate-200">
      <Card
        className="shadow-xl w-full max-w-md p-6"
        bordered={false}
        style={{ borderRadius: 16 }}
      >
        <div className="flex flex-col items-center mb-4">
          <img src={logo} alt="Logo SIANDI" className="h-20 mb-3" />
          <Title level={3} className="text-center">
            SIANDI
          </Title>
          <Text type="secondary" className="text-center">
            Sistem Informasi Akta Nikah Digital
          </Text>
        </div>

        <Form
          layout="vertical"
          name="login-form"
          onFinish={onFinish}
          autoComplete="off"
        >
          <Form.Item
            label="Email"
            name="email"
            rules={[{ required: true, message: "Masukkan email Anda!" }]}
          >
            <Input placeholder="Enter your email" />
          </Form.Item>

          <Form.Item
            label="Password"
            name="password"
            rules={[{ required: true, message: "Masukkan password Anda!" }]}
          >
            <Input.Password placeholder="Enter your password" />
          </Form.Item>

          <Form.Item className="mb-0">
            <Button
              type="primary"
              htmlType="submit"
              block
              loading={loading}
              style={{ borderRadius: 8 }}
            >
              Login
            </Button>
          </Form.Item>
        </Form>
      </Card>
      <Toaster position="top-center" />
    </div>
  );
}
