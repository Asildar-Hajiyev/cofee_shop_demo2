import { useState } from 'react';
import { Coffee } from 'lucide-react';

function MenuCardImage({ image, name, isNew, featured }) {
  const [imgError, setImgError] = useState(false);

  return (
    <div className="menu-card-image-wrap">
      {!imgError && image ? (
        <img
          src={image}
          alt={name}
          className="menu-card-image"
          loading="lazy"
          onError={() => setImgError(true)}
        />
      ) : (
        <div className="menu-card-fallback">
          <Coffee size={36} />
        </div>
      )}
      <div className="menu-card-badges">
        {isNew && <span className="badge badge-new">Yeni</span>}
        {featured && <span className="badge badge-featured">Seçilmiş</span>}
      </div>
    </div>
  );
}

export default MenuCardImage;
