import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { X } from 'lucide-react';
import { setSelectedItem } from '../../store/slices/menuSlice';
import MenuModalDetails from './MenuModalDetails';
import './MenuModal.css';

function MenuModal() {
  const dispatch = useDispatch();
  const item = useSelector((state) => state.menu.selectedItem);

  useEffect(() => {
    if (!item) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') dispatch(setSelectedItem(null));
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [item, dispatch]);

  if (!item) return null;

  const closeModal = () => dispatch(setSelectedItem(null));

  return (
    <div className="modal-backdrop" onClick={closeModal} role="dialog" aria-modal="true">
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <button
          type="button"
          className="modal-close"
          onClick={closeModal}
          aria-label="Bağla"
        >
          <X size={20} />
        </button>

        <div className="modal-image-wrap">
          <img src={item.image} alt={item.name} className="modal-image" />
        </div>

        <MenuModalDetails item={item} />
      </div>
    </div>
  );
}

export default MenuModal;
