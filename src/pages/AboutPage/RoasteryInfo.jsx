import { Link } from 'react-router-dom';

function RoasteryInfo() {
  return (
    <div className="roastery-banner">
      <div>
        <h3>Dənələrimiz haradan gəlir?</h3>
        <p>
          Efiopiya, Kolumbiya və Braziliya fermalarından seçilmiş dənələr hər həftə
          kiçik partiyalarla qovrulur ki, fincanda maksimum aroma qorunsun.
        </p>
      </div>
      <Link to="/menu" className="btn-primary">
        Menyunu Kəşf Et
      </Link>
    </div>
  );
}

export default RoasteryInfo;
