import { useState } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import Sidebar from '../components/Sidebar';
import Header from '../components/Header';

export default function DashboardLayout() {
    const [collapsed, setCollapsed] = useState(false);
    const location = useLocation();

    const getBreadcrumb = () => {
        const path = location.pathname;
        const parts = path.split('/').filter(Boolean);
        return parts.map(p => p.replace(/-/g, ' ').replace(/\b\w/g, c => c.toUpperCase()));
    };

    return (
        <div className="app-layout">
            <Sidebar collapsed={collapsed} onToggle={() => setCollapsed(!collapsed)} />
            <div className={`main-wrapper ${collapsed ? 'collapsed' : ''}`}>
                <Header breadcrumb={getBreadcrumb()} />
                <main className="main-content">
                    <Outlet />
                </main>
            </div>
        </div>
    );
}
