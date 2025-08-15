import React, { useState, useEffect } from 'react';
import {
    MenuFoldOutlined,
    MenuUnfoldOutlined,
    UserOutlined,
    VideoCameraOutlined,
    LogoutOutlined,
} from '@ant-design/icons';
import { Button, Layout, Menu, theme, Dropdown, Avatar, message } from 'antd';
import logo_kua from "./../assets/logo_kua.png"; // sesuaikan path
import { Outlet, useLocation, useNavigate } from 'react-router-dom';
import { supabase } from '../supabaseClient'; // pastikan path benar

const { Header, Sider, Content } = Layout;

export default function DashboardLayouts() {
    const [collapsed, setCollapsed] = useState(false);
    const [userEmail, setUserEmail] = useState('');
    const {
        token: { colorBgContainer, borderRadiusLG },
    } = theme.useToken();

    const navigate = useNavigate();
    const location = useLocation();

    const siderWidth = collapsed ? 80 : 200;

    // ambil info user
    useEffect(() => {
        const getUser = async () => {
            const { data } = await supabase.auth.getUser();
            if (data?.user?.email) {
                setUserEmail(data.user.email);
            }
        };
        getUser();
    }, []);

    // logout function
    const handleLogout = async () => {
        await supabase.auth.signOut();
        localStorage.removeItem('isAuthenticated');
        message.success('Logout berhasil!');
        navigate('/login', { replace: true });
    };

    // menu dropdown user
    const userMenu = (
        <Menu>
            <Menu.Item key="logout" icon={<LogoutOutlined />} onClick={handleLogout}>
                Logout
            </Menu.Item>
        </Menu>
    );

    return (
        <Layout>
            {/* Sidebar */}
            <Sider
                trigger={null}
                collapsible
                collapsed={collapsed}
                style={{
                    position: 'fixed',
                    top: 0,
                    left: 0,
                    height: '100vh',
                    overflowY: 'hidden',
                    zIndex: 1000,
                }}
            >
                <div
                    style={{
                        height: collapsed ? 30 : 82,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        background: 'rgba(255,255,255,0.1)',
                        marginBottom: 8,
                    }}
                >
                    {!collapsed && <img src={logo_kua} alt="Logo" style={{ height: 64 }} />}
                </div>

                <Menu
                    theme="dark"
                    mode="inline"
                    selectedKeys={[location.pathname]}
                    onClick={({ key }) => navigate(key)}
                    style={{ overflowY: 'auto' }}
                    items={[
                        { key: '/', icon: <UserOutlined />, label: 'Dashboard' },
                        { key: '/data-pernikahan', icon: <VideoCameraOutlined />, label: 'Data Pernikahan' },
                    ]}
                />
            </Sider>

            {/* Konten utama */}
            <Layout style={{ marginLeft: siderWidth, minHeight: '100vh' }}>
                <Header
                    style={{
                        padding: '0 24px',
                        background: colorBgContainer,
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                    }}
                >
                    <Button
                        type="text"
                        icon={collapsed ? <MenuUnfoldOutlined /> : <MenuFoldOutlined />}
                        onClick={() => setCollapsed(!collapsed)}
                        style={{ fontSize: '16px', width: 64, height: 64 }}
                    />

                    {/* Info user dengan dropdown */}
                    <Dropdown overlay={userMenu} placement="bottomRight" arrow>
                        <div style={{ display: 'flex', alignItems: 'center', cursor: 'pointer' }}>
                            <Avatar style={{ backgroundColor: '#1890ff', marginRight: 8 }} icon={<UserOutlined />} />
                            <span>{userEmail}</span>
                        </div>
                    </Dropdown>
                </Header>

                <Content
                    style={{
                        margin: '24px 16px',
                        padding: 24,
                        background: colorBgContainer,
                        borderRadius: borderRadiusLG,
                        minHeight: 'calc(100vh - 64px - 48px)',
                        overflow: 'auto',
                    }}
                >
                    <Outlet />
                </Content>
            </Layout>
        </Layout>
    );
}
