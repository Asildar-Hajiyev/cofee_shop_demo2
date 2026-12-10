function MenuHeader({ totalCount }) {
  return (
    <div className="menu-page-header">
      <div>
        <h1 className="section-heading">Kafe Menyusu</h1>
        <p className="section-subtitle">
          Təzə üyüdülmüş qəhvələr, matcha içkiləri və gündəlik şirniyyatlar.
          Məhsulun üzərinə klikləyərək tərkibinə baxa bilərsiniz.
        </p>
      </div>
      <span className="menu-count-pill">{totalCount} məhsul</span>
    </div>
  );
}

export default MenuHeader;
