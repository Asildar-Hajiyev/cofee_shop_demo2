import { useSelector } from 'react-redux';
import ContactDetails from './ContactDetails';
import OpeningHours from './OpeningHours';
import LocationCard from './LocationCard';
import './ContactPage.css';

function ContactPage() {
  const info = useSelector((state) => state.shop.info);

  return (
    <section className="contact-page">
      <div className="container">
        <div className="contact-header">
          <h1 className="section-heading">Bizi Ziyarət Edin</h1>
          <p className="section-subtitle">
            Sualınız varsa və ya masalar haqqında məlumat almaq istəyirsinizsə, bizimlə əlaqə saxlayın.
          </p>
        </div>

        <div className="contact-grid">
          <ContactDetails info={info} />
          <OpeningHours hours={info?.hours} />
        </div>

        <LocationCard address={info?.address} />
      </div>
    </section>
  );
}

export default ContactPage;
