import { NavLink, useLocation } from 'react-router-dom';

const navSections = [
    {
        label: 'Lending CRM',
        items: [
            { to: '/los', icon: '📊', label: 'Dashboard', exact: true },
            { to: '/los/applications', icon: '📋', label: 'Applications' },
            { to: '/los/customers', icon: '👥', label: 'Customers' },
            { to: '/los/intermediaries', icon: '🏢', label: 'Intermediaries' },
            { to: '/los/tasks', icon: '✅', label: 'Tasks' },
            { to: '/los/communications', icon: '💬', label: 'Communications' },
            { to: '/los/docs', icon: '📁', label: 'Documents' },
            { to: '/los/products', icon: '📦', label: 'Products' },
            { to: '/los/templates', icon: '📄', label: 'Templates' },
        ],
    },
    {
        label: 'Decision Engine',
        items: [
            { to: '/decision/strategies', icon: '⚙️', label: 'Strategies' },
            { to: '/decision/variables', icon: '🔢', label: 'Variables' },
            { to: '/decision/processing', icon: '▶️', label: 'Processing' },
        ],
    },
    {
        label: 'Analytics & AI',
        items: [
            { to: '/ml/models', icon: '🧠', label: 'ML Models' },
            { to: '/simulation', icon: '🧪', label: 'Simulations' },
            { to: '/optimization', icon: '📈', label: 'Optimization' },
            { to: '/ocr/templates', icon: '🔍', label: 'OCR Templates' },
        ],
    },
    {
        label: 'Settings',
        items: [
            { to: '/settings/company', icon: '🏗️', label: 'Company' },
            { to: '/settings/account', icon: '👤', label: 'Account' },
        ],
    },
];

export default function Sidebar({ collapsed, onToggle }) {
    const location = useLocation();

    const isActive = (to, exact) => {
        if (exact) return location.pathname === to;
        return location.pathname.startsWith(to);
    };

    return (
        <aside className={`sidebar ${collapsed ? 'collapsed' : ''}`}>
            <div className="sidebar-brand">
                <div className="brand-icon">D</div>
                <span className="brand-name">CubeLoan360</span>
            </div>

            <nav className="sidebar-nav">
                {navSections.map((section) => (
                    <div key={section.label}>
                        <div className="nav-section-title">{section.label}</div>
                        {section.items.map((item) => (
                            <NavLink
                                key={item.to}
                                to={item.to}
                                end={item.exact}
                                className={`nav-item ${isActive(item.to, item.exact) ? 'active' : ''}`}
                                title={collapsed ? item.label : undefined}
                            >
                                <span className="nav-icon">{item.icon}</span>
                                <span className="nav-label">{item.label}</span>
                            </NavLink>
                        ))}
                    </div>
                ))}
            </nav>

            <div className="sidebar-footer">
                <button className="nav-item" onClick={onToggle}>
                    <span className="nav-icon">{collapsed ? '→' : '←'}</span>
                    <span className="collapse-text">Collapse</span>
                </button>
            </div>
        </aside>
    );
}
