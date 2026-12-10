import { Search, X } from 'lucide-react';
import { useDispatch, useSelector } from 'react-redux';
import { setSearchQuery } from '../../store/slices/menuSlice';

function MenuSearch() {
  const dispatch = useDispatch();
  const searchQuery = useSelector((state) => state.menu.searchQuery);

  return (
    <div className="menu-search">
      <Search size={18} className="menu-search-icon" />
      <input
        type="text"
        value={searchQuery}
        onChange={(e) => dispatch(setSearchQuery(e.target.value))}
        placeholder="İçki və ya şirniyyat axtar..."
        className="menu-search-input"
      />
      {searchQuery && (
        <button
          type="button"
          className="menu-search-clear"
          onClick={() => dispatch(setSearchQuery(''))}
          aria-label="Axtarışı təmizlə"
        >
          <X size={16} />
        </button>
      )}
    </div>
  );
}

export default MenuSearch;
