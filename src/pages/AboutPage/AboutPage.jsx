import { useSelector } from 'react-redux';
import AboutHero from './AboutHero';
import ValuesGrid from './ValuesGrid';
import RoasteryInfo from './RoasteryInfo';
import './AboutPage.css';

function AboutPage() {
  const info = useSelector((state) => state.shop.info);

  return (
    <section className="about-page">
      <div className="container">
        <AboutHero info={info} />
        <ValuesGrid features={info?.features} />
        <RoasteryInfo />
      </div>
    </section>
  );
}

export default AboutPage;
