import { useMemo } from 'react';
import { useSelector } from 'react-redux';
import Loader from '../../components/Loader/Loader';
import MenuHeader from './MenuHeader';
import CategoryFilter from './CategoryFilter';
import MenuSearch from './MenuSearch';
import MenuGrid from './MenuGrid';
import './MenuPage.css';

function MenuPage() {
  const { items, selectedCategory, searchQuery, loading, error } = useSelector(
    (state) => state.menu
  );

  const filteredItems = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return items.filter((item) => {
      const matchesCategory =
        selectedCategory === 'all' || item.category === selectedCategory;
      const matchesQuery =
        !query ||
        item.name.toLowerCase().includes(query) ||
        item.description.toLowerCase().includes(query);
      return matchesCategory && matchesQuery;
    });
  }, [items, selectedCategory, searchQuery]);

  return (
    <section className="menu-page">
      <div className="container">
        <MenuHeader totalCount={filteredItems.length} />

        <div className="menu-controls">
          <CategoryFilter />
          <MenuSearch />
        </div>

        {loading && <Loader text="Menyu yüklənir..." />}

        {error && (
          <div className="menu-error">
            <p>Xəta baş verdi: {error}</p>
          </div>
        )}

        {!loading && !error && <MenuGrid items={filteredItems} />}
      </div>
    </section>
  );
}

export default MenuPage;
