import { Flame, Scale } from 'lucide-react';

function MenuModalDetails({ item }) {
  return (
    <div className="modal-details">
      <div className="modal-header-row">
        <h2 className="modal-title">{item.name}</h2>
        <span className="modal-price">{item.price.toFixed(2)} ₼</span>
      </div>

      <p className="modal-description">{item.description}</p>

      <div className="modal-meta">
        <div className="modal-meta-item">
          <Scale size={16} />
          <span>Porsiya: {item.size}</span>
        </div>
        {item.calories && (
          <div className="modal-meta-item">
            <Flame size={16} />
            <span>Kalori: {item.calories}</span>
          </div>
        )}
      </div>

      {item.ingredients?.length > 0 && (
        <div className="modal-ingredients">
          <h4>Tərkibi</h4>
          <ul>
            {item.ingredients.map((ing) => (
              <li key={ing}>{ing}</li>
            ))}
          </ul>
        </div>
      )}

      <p className="modal-order-note">
        Bu məhsul yalnız kafemizdə yerində təqdim olunur.
      </p>
    </div>
  );
}

export default MenuModalDetails;
