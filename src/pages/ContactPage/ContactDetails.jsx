import { AtSign, Mail, MapPin, Phone } from 'lucide-react';

function ContactDetails({ info }) {
  return (
    <div className="contact-card">
      <h2>Əlaqə Məlumatları</h2>
      <ul className="contact-list">
        <li>
          <MapPin size={18} />
          <div>
            <span>Ünvan</span>
            <strong>{info?.address || 'Nizami küçəsi 84, Bakı'}</strong>
          </div>
        </li>
        <li>
          <Phone size={18} />
          <div>
            <span>Telefon</span>
            <strong>{info?.phone || '+994 12 490 25 18'}</strong>
          </div>
        </li>
        <li>
          <Mail size={18} />
          <div>
            <span>E-poçt</span>
            <strong>{info?.email || 'salam@roastandbloom.az'}</strong>
          </div>
        </li>
        <li>
          <AtSign size={18} />
          <div>
            <span>Instagram</span>
            <strong>{info?.instagram || '@roastandbloom.baku'}</strong>
          </div>
        </li>
      </ul>
    </div>
  );
}

export default ContactDetails;
