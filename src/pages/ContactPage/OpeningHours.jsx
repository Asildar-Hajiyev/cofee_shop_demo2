import { Clock } from 'lucide-react';

function OpeningHours({ hours = [] }) {
  return (
    <div className="contact-card">
      <h2>
        <Clock size={20} /> İş Saatları
      </h2>
      <ul className="hours-list">
        {hours.map((item) => (
          <li key={item.days}>
            <span>{item.days}</span>
            <strong>{item.time}</strong>
          </li>
        ))}
      </ul>
      <p className="hours-note">
        Qeyd: Onlayn sifariş və çatdırılma xidmətimiz yoxdur. Sizi kafemizdə gözləyirik!
      </p>
    </div>
  );
}

export default OpeningHours;
