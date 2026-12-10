import { useSelector } from 'react-redux';
import HeroSection from './HeroSection';
import FeaturedSection from './FeaturedSection';
import StorySection from './StorySection';
import './HomePage.css';

function HomePage() {
  const { items, loading } = useSelector((state) => state.menu);
  const info = useSelector((state) => state.shop.info);

  return (
    <div className="home-page">
      <HeroSection info={info} />
      <FeaturedSection items={items} loading={loading} />
      <StorySection features={info?.features} />
    </div>
  );
}

export default HomePage;
