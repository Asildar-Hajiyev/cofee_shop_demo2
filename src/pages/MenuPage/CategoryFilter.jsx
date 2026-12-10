import { useDispatch, useSelector } from 'react-redux';
import { setSelectedCategory } from '../../store/slices/menuSlice';

function CategoryFilter() {
  const dispatch = useDispatch();
  const { categories, selectedCategory } = useSelector((state) => state.menu);

  return (
    <div className="category-filter" role="tablist" aria-label="Menyu kateqoriyaları">
      {categories.map((cat) => (
        <button
          key={cat.id}
          type="button"
          role="tab"
          aria-selected={selectedCategory === cat.id}
          className={`category-btn ${selectedCategory === cat.id ? 'active' : ''}`}
          onClick={() => dispatch(setSelectedCategory(cat.id))}
        >
          {cat.name}
        </button>
      ))}
    </div>
  );
}

export default CategoryFilter;
