import './Loader.css';

function Loader({ text = 'Yüklənir...' }) {
  return (
    <div className="loader-wrapper" role="status" aria-live="polite">
      <div className="loader-spinner" />
      <p className="loader-text">{text}</p>
    </div>
  );
}

export default Loader;
