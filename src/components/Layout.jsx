import { NavLink, Outlet } from 'react-router-dom';

function Layout() {
  const navItems = [
    { to: '/', label: 'Home' },
    { to: '/blog', label: 'Blog' },
    { to: '/about', label: 'About' },
    { to: '/contact', label: 'Contact' },
  ];

  return (
    <div className="site-shell">
      <header className="topbar">
        <NavLink to="/" className="brand">
          <span className="brand-mark">TH</span>
          <span>Tech Horizon</span>
        </NavLink>
        <nav className="nav-links" aria-label="Primary navigation">
          {navItems.map((item) => (
            <NavLink key={item.to} to={item.to} className="nav-link">
              {item.label}
            </NavLink>
          ))}
        </nav>
      </header>

      <main>
        <Outlet />
      </main>

      <footer className="footer">
        <p className="footer-copy">© 2026 Tech Horizon Blog. Built for modern technology readers.</p>
      </footer>
    </div>
  );
}

export default Layout;
