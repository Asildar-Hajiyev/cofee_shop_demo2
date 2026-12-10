import { useEffect } from 'react';
import { useDispatch } from 'react-redux';
import { Navigate, Route, Routes } from 'react-router-dom';
import { loadMenuData } from './store/slices/menuSlice';
import { loadShopInfo } from './store/slices/shopSlice';
import Navbar from './components/Navbar/Navbar';
import Footer from './components/Footer/Footer';
import MenuModal from './components/MenuModal/MenuModal';
import HomePage from './pages/HomePage/HomePage';
import MenuPage from './pages/MenuPage/MenuPage';
import AboutPage from './pages/AboutPage/AboutPage';
import ContactPage from './pages/ContactPage/ContactPage';

function App() {
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(loadMenuData());
    dispatch(loadShopInfo());
  }, [dispatch]);

  return (
    <div className="app-layout">
      <Navbar />
      <main className="app-main">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/menu" element={<MenuPage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
      <Footer />
      <MenuModal />
    </div>
  );
}

export default App;
