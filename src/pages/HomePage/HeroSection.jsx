import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

function HeroSection({ info }) {
  return (
    <section className="hero-section">
      <div className="container hero-grid">
        <div className="hero-content">
          <span className="hero-badge">Specialty Coffee House</span>
          <h1 className="hero-title">
            {info?.tagline || 'Hər fincanda təbii aroma və sakitlik'}
          </h1>
          <p className="hero-text">
            {info?.description ||
              'Xüsusi seçilmiş dənələrdən hazırlanan qəhvələr və gündəlik təzə şirniyyatlarla gününüzə zövq qatın.'}
          </p>
          <div className="hero-actions">
            <Link to="/menu" className="btn-primary">
              Menyuya Bax <ArrowRight size={18} />
            </Link>
            <Link to="/contact" className="btn-outline">
              Ünvan və Saatlar
            </Link>
          </div>
        </div>

        <div className="hero-image-card">
          <img
            src="https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=1000&q=80"
            alt="Roast & Bloom qəhvə"
            className="hero-image"
          />
        </div>
      </div>
    </section>
  );
}

export default HeroSection;
