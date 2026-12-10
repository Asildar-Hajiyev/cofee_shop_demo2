function LocationCard({ address }) {
  return (
    <div className="location-card">
      <div className="location-card-info">
        <h3>Məkanımız</h3>
        <p>{address || 'Nizami küçəsi 84, Səbail rayonu, Bakı'}</p>
      </div>
      <div className="location-image-wrap">
        <img
          src="https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=1000&q=80"
          alt="Roast & Bloom kafe zalı"
          className="location-image"
        />
      </div>
    </div>
  );
}

export default LocationCard;
