import { useNavigate } from 'react-router-dom';
import { useSelector } from 'react-redux'; //reading data the global Redux store
import { RootState } from '../lib/Store';
import './Header.css';
import { useState, useEffect } from 'react';



function Header() {
  const navigate = useNavigate();
  const cartCount = useSelector((state: RootState) =>
    state.shoppingCart.products.reduce((sum: number, p: any) => sum + (p.quantity || 1), 0)
  );

  const [trans, setTrans] = useState(false);
  useEffect(() => {
    if (typeof window !== "undefined") {
      const handleScroll = () => setTrans(window.pageYOffset > 30);
      window.addEventListener("scroll", handleScroll);
      return () => window.removeEventListener("scroll", handleScroll);
    }
  }, []);



  return (
    <div className={`headerAll ${trans ? 'trans' : ''}`}>
    
      <div className="top-border">        
        <div className="logo-live">

          <div className="live-pulse"> 
            <div className="live-pulse2" /> 
          </div>

          <h1 onClick={() => navigate('/')} className="logo-text">SealPdf.</h1>
          
        </div>

        <div className="navbar">
          <p onClick={() => navigate('/')}>Shop</p>
          <p onClick={() => navigate('/about')}>About</p>

          <button 
            className="cart-icon-btn" 
            onClick={() => navigate('/shoppingcart')}
          >
            Bag
            {cartCount > 0 && <span className="cart-badge">{cartCount}</span>}
          </button>

        </div>
      </div>
      
    </div>
  );
}

export default Header;
