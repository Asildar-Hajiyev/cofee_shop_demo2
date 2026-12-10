function ValuesGrid({ features = [] }) {
  return (
    <div className="about-values">
      <h2 className="section-heading">Dəyərlərimiz</h2>
      <div className="about-values-grid">
        {features.map((item) => (
          <div key={item.title} className="about-value-card">
            <h3>{item.title}</h3>
            <p>{item.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default ValuesGrid;
