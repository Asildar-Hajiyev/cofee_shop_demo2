import { AtSign, Coffee, MapPin, Phone } from 'lucide-react';

function FooterInfo({ info }) {
  return (
    <div className="footer-col">
      <div className="footer-brand">
        <Coffee size={20} />
        <span>{info?.name || 'Roast & Bloom'}</span>
      </div>
      <p className="footer-desc">
        {info?.description ||
          'Xüsusi seçilmiş dənələrdən hazırlanan qəhvələr və təzə şirniyyatlar.'}
      </p>
      <ul className="footer-contact-list">
        {info?.address && (
          <li>
            <MapPin size={16} />
            <span>{info.address}</span>
          </li>
        )}
        {info?.phone && (
          <li>
            <Phone size={16} />
            <span>{info.phone}</span>
          </li>
        )}
        {info?.instagram && (
          <li>
            <AtSign size={16} />
            <span>{info.instagram}</span>
          </li>
        )}
      </ul>
    </div>
  );
}

export default FooterInfo;
