import { useDispatch } from 'react-redux';
import { setSelectedItem } from '../../store/slices/menuSlice';
import MenuCardImage from './MenuCardImage';
import MenuCardBody from './MenuCardBody';
import './MenuCard.css';

function MenuCard({ item }) {
  const dispatch = useDispatch();

  return (
    <article
      className="menu-card"
      onClick={() => dispatch(setSelectedItem(item))}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          dispatch(setSelectedItem(item));
        }
      }}
    >
      <MenuCardImage
        image={item.image}
        name={item.name}
        isNew={item.isNew}
        featured={item.featured}
      />
      <MenuCardBody item={item} />
    </article>
  );
}

export default MenuCard;
