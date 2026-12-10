import { useState } from 'react';
import { useSelector } from 'react-redux';
import { Menu, X } from 'lucide-react';
import NavbarBrand from './NavbarBrand';
import NavbarLinks from './NavbarLinks';
import './Navbar.css';

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const shopName = useSelector((state) => state.shop.info?.name || 'Roast & Bloom');

  return (
    <header className="navbar">
      <div className="container navbar-inner">
        <NavbarBrand name={shopName} />

        <button
          type="button"
          className="navbar-toggle"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-label={menuOpen ? 'Menyunu bağla' : 'Menyunu aç'}
        >
          {menuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>

        <NavbarLinks isOpen={menuOpen} onClose={() => setMenuOpen(false)} />
      </div>
    </header>
  );
}

export default Navbar;
