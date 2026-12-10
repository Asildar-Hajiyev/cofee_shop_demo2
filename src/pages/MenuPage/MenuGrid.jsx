import { useDispatch } from 'react-redux';
import { clearFilters } from '../../store/slices/menuSlice';
import MenuCard from '../../components/MenuCard/MenuCard';

function MenuGrid({ items }) {
  const dispatch = useDispatch();

  if (items.length === 0) {
    return (
      <div className="menu-empty">
        <p>Axtarışınıza uyğun məhsul tapılmadı.</p>
        <button
          type="button"
          className="btn-outline"
          onClick={() => dispatch(clearFilters())}
        >
          Filtrləri sıfırla
        </button>
      </div>
    );
  }

  return (
    <div className="menu-grid">
      {items.map((item) => (
        <MenuCard key={item.id} item={item} />
      ))}
    </div>
  );
}

export default MenuGrid;
