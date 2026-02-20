export default function Header({ breadcrumb = [] }) {
    return (
        <header className="header">
            <div className="header-left">
                <div className="header-breadcrumb">
                    {breadcrumb.map((part, i) => (
                        <span key={i}>
                            {i > 0 && <span className="separator"> / </span>}
                            <span className={`crumb ${i === breadcrumb.length - 1 ? 'current' : ''}`}>
                                {part}
                            </span>
                        </span>
                    ))}
                </div>
            </div>

            <div className="header-right">
                <div className="header-search">
                    <span className="search-icon">🔍</span>
                    <input type="text" placeholder="Search anything..." />
                </div>

                <button className="header-btn" title="Notifications">
                    🔔
                    <span className="badge-dot-notif"></span>
                </button>

                <button className="header-btn" title="Help">
                    ❓
                </button>

                <div className="header-avatar" title="Admin User">
                    AU
                </div>
            </div>
        </header>
    );
}
