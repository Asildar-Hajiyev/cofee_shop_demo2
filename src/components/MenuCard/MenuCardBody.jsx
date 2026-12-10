function MenuCardBody({ item }) {
  return (
    <div className="menu-card-body">
      <div className="menu-card-top">
        <h3 className="menu-card-title">{item.name}</h3>
        <span className="menu-card-price">{item.price.toFixed(2)} ₼</span>
      </div>
      <p className="menu-card-desc">{item.description}</p>
      <div className="menu-card-footer">
        <span className="menu-card-size">{item.size}</span>
        {item.tags?.slice(0, 2).map((tag) => (
          <span key={tag} className="menu-card-tag">
            {tag}
          </span>
        ))}
      </div>
    </div>
  );
}

export default MenuCardBody;
