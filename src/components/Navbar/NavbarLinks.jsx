import { NavLink } from 'react-router-dom';

const NAV_ITEMS = [
  { to: '/', label: 'Ana Səhifə' },
  { to: '/menu', label: 'Menyu' },
  { to: '/about', label: 'Haqqımızda' },
  { to: '/contact', label: 'Əlaqə' },
];

function NavbarLinks({ isOpen, onClose }) {
  return (
    <nav className={`navbar-links ${isOpen ? 'is-open' : ''}`}>
      {NAV_ITEMS.map((item) => (
        <NavLink
          key={item.to}
          to={item.to}
          onClick={onClose}
          className={({ isActive }) =>
            `navbar-link ${isActive ? 'active' : ''}`
          }
          end={item.to === '/'}
        >
          {item.label}
        </NavLink>
      ))}
    </nav>
  );
}

export default NavbarLinks;
