import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import MenuCard from '../../components/MenuCard/MenuCard';
import Loader from '../../components/Loader/Loader';

function FeaturedSection({ items, loading }) {
  const featuredItems = items.filter((item) => item.featured).slice(0, 4);

  return (
    <section className="featured-section">
      <div className="container">
        <div className="featured-header">
          <div>
            <h2 className="section-heading">Seçilmiş Dadlar</h2>
            <p className="section-subtitle">
              Baristalarımızın ən çox tövsiyə etdiyi içkilər və şirniyyatlar.
            </p>
          </div>
          <Link to="/menu" className="featured-all-link">
            Bütün menyu <ArrowRight size={17} />
          </Link>
        </div>

        {loading ? (
          <Loader text="Seçilmişlər yüklənir..." />
        ) : (
          <div className="featured-grid">
            {featuredItems.map((item) => (
              <MenuCard key={item.id} item={item} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

export default FeaturedSection;
