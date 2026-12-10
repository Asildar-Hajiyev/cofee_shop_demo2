import { Clock } from 'lucide-react';
import { Link } from 'react-router-dom';

function FooterHours({ hours = [] }) {
  return (
    <div className="footer-right-cols">
      <div className="footer-col">
        <h4 className="footer-heading">
          <Clock size={16} /> İş Saatları
        </h4>
        <ul className="footer-hours-list">
          {hours.map((row) => (
            <li key={row.days}>
              <span>{row.days}</span>
              <strong>{row.time}</strong>
            </li>
          ))}
        </ul>
      </div>

      <div className="footer-col">
        <h4 className="footer-heading">Səhifələr</h4>
        <ul className="footer-nav-list">
          <li>
            <Link to="/">Ana Səhifə</Link>
          </li>
          <li>
            <Link to="/menu">Menyu</Link>
          </li>
          <li>
            <Link to="/about">Haqqımızda</Link>
          </li>
          <li>
            <Link to="/contact">Əlaqə</Link>
          </li>
        </ul>
      </div>
    </div>
  );
}

export default FooterHours;
