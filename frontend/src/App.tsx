import { BrowserRouter as Router, Route, Routes, useNavigate } from 'react-router-dom';
import './App.css';

import Header from './Header/Header.tsx';
import Footer from './Footer/Footer.tsx';
import Home from './pages/home/home.tsx';
import About from './pages/about/about.tsx';
import PinkPdf from './pages/products/Pinkpdf.tsx';
import BluePdf from './pages/products/BluePdf.tsx';
import YellowPdf from './pages/products/YellowPdf.tsx';
import BrownPdf from './pages/products/BrownPdf.tsx';
import PurplePdf from './pages/products/PurplePdf.tsx';
import ShoppingCart from './pages/shoppingcart/shoppingcart.tsx';




function NotFound() {
  const navigate = useNavigate();
  return (
    <div style={{ textAlign: 'center', padding: '120px 20px' }}>
      <p style={{ fontFamily: 'var(--serif)', fontSize: '5rem', color: 'var(--border)' }}>404</p>
      <h2 style={{ fontFamily: 'var(--serif)', fontSize: '1.8rem', marginBottom: '12px' }}>Page not found</h2>
      <p style={{ color: 'var(--muted)', marginBottom: '28px' }}>
        The page you're looking for doesn't exist.
      </p>
      <button
        onClick={() => navigate('/')}
        style={{
          background: 'var(--pink-mid)', color: 'var(--bg)', padding: '12px 32px',
          borderRadius: '4px', fontSize: '13px', letterSpacing: '0.08em',
          textTransform: 'uppercase', width: 'auto', cursor: 'pointer',
        }}
      >
        Back to Shop
      </button>
    </div>
  );
}

function App() {
  return (
    <div className="app-body">
      <Router>
        <Header />
        <div className="Routes">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About test="" setTest={() => {}} />} />
            <Route path="/Pinkpdf" element={<PinkPdf />} />
            <Route path="/Bluepdf" element={<BluePdf />} />
            <Route path="/Brownpdf" element={<BrownPdf />} />
            <Route path="/Yellowpdf" element={<YellowPdf />} />
            <Route path="/Purplepdf" element={<PurplePdf />} />
            <Route path="/shoppingcart" element={<ShoppingCart />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </div>
        <Footer />
      </Router>
    </div>
  );
}

export default App;
