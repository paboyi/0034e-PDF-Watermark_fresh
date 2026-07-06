import '../../App.css';
import './product-page.css';

import yellowCover from '../../frontendImages/yellow-cover.png';
import pinkCover from '../../frontendImages/pink-cover.jpg';
import purpleCover from '../../frontendImages/purple-cover.png';
import blueCover from '../../frontendImages/blue-cover.jpg';
// import brownCover from '../../frontendImages/brown-cover.png';
// import yellowCover from '../../frontendImages/yellow-cover.png';


import { addProduct } from '../../lib/slices/ShoppingCartSlice';
import { useState, useEffect } from 'react';
import { useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import Axios from 'axios';

interface PdfFormat { [key: string]: any; }

const API_BASE = import.meta.env.VITE_API_BASE;



function YellowPdf() {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [productLayout, setProductLayout] = useState<string | undefined>(undefined);
  const [portraitInfo, setPortraitInfo] = useState<PdfFormat>({});
  const [landscapeInfo, setLandscapeInfo] = useState<PdfFormat>({});
  const [added, setAdded] = useState(false);

  useEffect(() => {
    Axios.post(`${API_BASE}/homepage`).then((res) => {
      (res.data as PdfFormat[]).forEach((p) => {
        if (p.color !== 'yellow' || p.type !== 'pdf') return;
        if (p.layout === 'portrait') setPortraitInfo(p);
        if (p.layout === 'landscape') setLandscapeInfo(p);
      });
    });
  }, []);

  const currentInfo = productLayout === 'landscape' ? landscapeInfo : portraitInfo;
  const price = productLayout ? currentInfo.price : null;

  const addToCart = () => {
    if (!productLayout) return;
    dispatch(addProduct(productLayout === 'landscape' ? landscapeInfo : portraitInfo));
    setAdded(true);
    setTimeout(() => setAdded(false), 1800);
  };

  const others = [
    { name: "Purple PDF", img: purpleCover, page: "/Purplepdf" }, 
    { name: "Pink PDF", img: pinkCover, page: "/Pinkpdf" }, 
    { name: "Blue PDF", img: blueCover, page: "/Bluepdf" }, 
    { name: "Purple PDF", img: purpleCover, page: "/Purplepdf" }, 
    { name: "Blue PDF", img: blueCover, page: "/Bluepdf" }
  ];

  return (
    <div className="product-page">
      <div className="product-page__grid">
        <div className="product-page__image-panel">
          <div className="product-page__main-image">
            <img src={yellowCover} alt="Yellow Studio template" loading='lazy'/>
          </div>
        </div>

        <div className="product-page__info">
          <p className="product-page__tag">PDF Template · 2024</p>
          <h1 className="product-page__title">Yellow Studio</h1>
          <p className="product-page__price">
            {price != null ? `$${price}` : 'Select a layout'}
            {price != null && <em>one-time</em>}
          </p>
          <p className="product-page__desc">
            A warm yellow creative template. Ideal for brainstorming, mood boards, and visual planning. Your name will be watermarked on page 1 to protect against resale.
          </p>

          <p className="product-page__options-label">Layout</p>
          <div className="layout-picker">
            {['portrait', 'landscape'].map((l) => (
              <button
                key={l}
                className={`layout-btn${productLayout === l ? ' selected' : ''}`}
                onClick={() => setProductLayout(l)}
              >
                {l.charAt(0).toUpperCase() + l.slice(1)}
              </button>
            ))}
          </div>

          <button
            className="product-page__cta"
            onClick={addToCart}
            disabled={!productLayout}
          >
            {added ? '✓ Added to bag' : 'Add to Bag'}
          </button>
          <p className="product-page__note">
            Your watermark text is entered at checkout. Originals are never modified.
          </p>
        </div>
      </div>

      <div className="product-page__others">
        <h4>You might also like</h4>
        <div className="others-grid">
          {others.map((o) => (
            <div className="others-card" key={o.name} onClick={() => navigate(o.page)}>
              <div className="others-card__img">
                <img 
                src={o.img} 
                alt={o.name} 
                loading='lazy'
                />
              </div>
              <div className="others-card__name">{o.name}</div>
              <div className="others-card__link">View template →</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default YellowPdf;
