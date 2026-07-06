import Axios from 'axios';
import { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';

import { RootState } from '../../lib/Store';
import { clearCart, innerAddition, innerSubtraction, removeFromCart } from '../../lib/slices/ShoppingCartSlice';
import { saveProductinfo } from '../../lib/downloadCartSlice';
import { IDownload } from '../../lib/downloadCartSlice';

import '../../App.css';
import './shoppingcart.css';
import { CartList } from './cart-list';
import { Downloads } from './downloads';

const API_BASE = import.meta.env.VITE_API_BASE;










function ShoppingCart() {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const products = useSelector((state: RootState) => state.shoppingCart.products);
  const total = products.reduce((sum: number, p: any) => sum + (p.price ?? 0), 0);

  const [watermark, setWatermark] = useState('');
  const [checkoutDone, setCheckoutDone] = useState(false);
  const [checkoutResult, setCheckoutResult] = useState<IDownload[]>([]);
  const [loading, setLoading] = useState(false);
  const [fontName, setFontName] = useState('');
  const [availableFonts, setAvailableFonts] = useState<string[]>([]);


  useEffect(() => {
    Axios.get(`${API_BASE}/fonts`).then((res) => {
      setAvailableFonts(res.data);
      if (res.data.length > 0) setFontName(res.data[0]);
    });
  }, []);

  const removeProduct = (index: number) => dispatch(removeFromCart(index));
  const subtraction = (index: number) => dispatch(innerSubtraction(index));
  const addition = (index: number) => dispatch(innerAddition(index));

  const checkout = async () => {
    if (!watermark.trim()) {
      alert('Please enter your watermark name before checking out.');
      return;
    }
    setLoading(true);
    try {
      const response = await Axios.post(`${API_BASE}/checkout`, {
        products,
        total,
        watermark: watermark.trim(),
        fontName,
      });
      setCheckoutResult(response.data);
      setCheckoutDone(true);
      dispatch(saveProductinfo(response.data));
      dispatch(clearCart());
      localStorage.removeItem('shopping-cart'); /* new-addition. test to see if this clears the cart on refresh after checkout. 
      Yes, localStorage is a built-in browser API. no import needed. It's available globally in any frontend code, just like console or window.
      */
    } catch (err) {
      console.error(err);
      alert('Checkout failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  //  Empty cart state 
  if (products.length === 0 && !checkoutDone) {
    return (
      <div className="cart-page">
        <div className="empty-cart">
          <h2>Your bag is empty.</h2>
          <p>Add some PDF templates to get started.</p>
          <button onClick={() => navigate('/')}>Browse templates</button>
        </div>
      </div>
    );
  }

  //  Post-checkout: download page 
  if (checkoutDone) {
    return (
      <div className="cart-page">
        <div className="download-banner">
            <h2>Order confirmed. Your files are Ready.</h2>
            <p>
              Each PDF has been stamped with <strong className='watermark'>"{watermark || 'your watermark'}"</strong> on page 1. 
              <br />
              <span>
                Don't close this Tab until all downloads are Completed.
              </span>
            </p>
        </div>
        <Downloads test="Download Page" result={checkoutResult} />
      </div>
    );
  }

  //  Cart view 
  return (
    <div className="cart-page">
      <div className="cart-page__header">
        <h1>Your Bag</h1>
        <span>{products.length} item{products.length !== 1 ? 's' : ''}</span>
      </div>

      {/*  Watermark input  */}
      <div className="watermark-section">
        <div className="watermark-section__label">
          <h3>Your Watermark</h3>
          <span className="watermark-badge">Required</span>
        </div>
        <p>
          This text will be stamped diagonally across page 1 of every PDF you download.
          Use your full name or a unique identifier to protect your purchase.
        </p>
        <div className="watermark-input-row">
          <input
            className="watermark-input"
            type="text"
            placeholder="e.g. Jane Müller · Berlin"
            value={watermark}
            onChange={(e) => setWatermark(e.target.value)}
            maxLength={40}
          />
        </div>

        <div className="watermark-font-row">
          <label className="watermark-font-label">Font</label>
          <select
            className="watermark-font-select"
            value={fontName}
            onChange={(e) => setFontName(e.target.value)}
          >
            {availableFonts.map((f) => (
              <option key={f} value={f}>{f.replace(/-/g, ' ').replace(/_/g, ' ')}</option>
            ))}
          </select>
        </div>

        {watermark.trim() && fontName && (
          <div className="watermark-preview-box">
            <style>{`
              @font-face {
                font-family: 'WatermarkFont';
                src: url('${API_BASE}/fonts/${fontName}.ttf');
              }
            `}</style>
            <span style={{ fontFamily: 'WatermarkFont', fontSize: '13px' }}>
              {watermark.length > 20
                ? `${watermark.slice(0, watermark.lastIndexOf(' ', 20) || 20)}\n${watermark.slice(watermark.lastIndexOf(' ', 20) || 20).trim()}`
                : watermark}
            </span>
          </div>
        )}
      </div>

      {/*  Cart list  */}
      <CartList
        products={products}
        onSubtract={subtraction}
        onAdd={addition}
        onRemove={removeProduct}
        onCheckout={checkout}
        loading={loading}
      />
    </div>
  );
}

export default ShoppingCart;
