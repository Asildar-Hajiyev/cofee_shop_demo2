import { useSelector } from 'react-redux';
import FooterInfo from './FooterInfo';
import FooterHours from './FooterHours';
import './Footer.css';

function Footer() {
  const info = useSelector((state) => state.shop.info);

  return (
    <footer className="footer">
      <div className="container footer-grid">
        <FooterInfo info={info} />
        <FooterHours hours={info?.hours} />
      </div>
      <div className="footer-bottom">
        <div className="container footer-bottom-inner">
          <p>© {new Date().getFullYear()} {info?.name || 'Roast & Bloom'}. Bütün hüquqlar qorunur.</p>
          <p className="footer-note">Onlayn satış yoxdur — yalnız menyu təqdimatı</p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
