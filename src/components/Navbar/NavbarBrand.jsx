import { Coffee } from 'lucide-react';
import { Link } from 'react-router-dom';

function NavbarBrand({ name }) {
  return (
    <Link to="/" className="navbar-brand">
      <span className="navbar-logo-icon">
        <Coffee size={20} strokeWidth={2.2} />
      </span>
      <span className="navbar-brand-text">{name}</span>
    </Link>
  );
}

export default NavbarBrand;
