import './home.css';
import '../../App.css';

import { useNavigate } from 'react-router-dom';
import Axios from 'axios';
import { useEffect, useState } from 'react';
import { useDispatch } from 'react-redux';
import { saveProductinfo } from '../../lib/homeprodSlices';

// import heroBanner from '../frontendImages/pdf-ipad.png';
// import pdfSvg from '../frontendImages/pdf_Icon.svg';
import stackImg1 from '../../frontendImages/Stack1.png';
import stackImg from '../../frontendImages/stack.jpeg';
import iPadIcon1 from '../../frontendImages/ipad-icon_1.png'

// import.meta.env.VITE_API_BASE is Vite's way of exposing env vars, and it only works in the frontend code 
// VITE reads .env files automatically. It exposes any variable prefixed with VITE_ to the browser
// Our server.ts in backend? plain Node, no Vite involved. anything Vite exposes via VITE_ gets baked into the browser bundle and is publicly visible, which is bad for sensitive environment variables.
const API_BASE = import.meta.env.VITE_API_BASE;



function Home() {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [homepagePdfs, setHomepagePdfs] = useState<any[]>([]);
  const [activeFilter, setActiveFilter] = useState('ALL');

  useEffect(() => {
    Axios.post(`${API_BASE}/homepage`)
      .then((res) => {
        setHomepagePdfs(res.data);
        dispatch(saveProductinfo(res.data));
      })
      .catch(console.error);
  }, []);

  const filters = ['ALL', 'PORTRAIT', 'LANDSCAPE'];

  const filtered = activeFilter === 'ALL'
    ? homepagePdfs
    : homepagePdfs.filter((p) => p.layout?.toUpperCase() === activeFilter);


  
  return (
    <>

    <div className='home_page'>
      {/*  Hero  */}
      <section className="home-hero">
        <div className='hero_image'>
          <img className='stack_img' src={stackImg1} alt="stack_of_journals" loading="lazy"/>
        </div>

        <div className="home-hero-about">
          <h1>
              SealPDF
          </h1>
          <h3>
              by PHILIPPA ABOYI
          </h3>
          <h5>
            Built in 2024
          </h5>
          <p>
              SealPDF is a full-stack web app created around one simple focus: protecting digital documents. The main idea behind the project is to make premium PDF templates that are personalised and resale-proof. Every file is stamped with the buyer's own name on download, so each copy is uniquely theirs. 
              
              <br /> <br />

              The app pairs a clean storefront experience, <em>(browsing templates, choosing portrait or landscape layouts, and a working shopping cart)</em>, with a backend that generates watermarked PDFs on demand without ever altering the original. The project also focuses on type-safe code, a minimalist interface, and a smooth path from browsing to checkout to download.
          </p>
        </div>
      </section>

      <div className='section_two'>
        <div className='hero_image'>
          <img className='stack_img' src={stackImg} alt="2nd hero image" loading="lazy"/>
        </div>

        <section className='products-section'>
          {/* icon */}
          <div className='products-section-icon'>
            <img className='ipad-icon' src={iPadIcon1} alt="ipad-icon-1" loading="lazy" />
          </div>

          







          {/*  Filter strip  */}
          <div className="sections">
            {filters.map((f) => (
              <div
              key={f}
              className={activeFilter === f ? 'active' : ''}
              onClick={() => setActiveFilter(f)}
              >
                {f}
              </div>
            ))}
          </div>






          {/*  Product grid  */}
          <div className="dynamicPdfs">
            {filtered.map((pdf, index) => (
              <div className="product-card" key={index}>
                <div className="product-card__image">
                  <img 
                  src={pdf.img} 
                  alt={pdf.name} 
                  className={pdf.layout} 
                  loading='lazy'
                  onClick={() => navigate(`/${pdf.productPage}`)}/>
                </div>

                <div className='product-card__details'>
                  <div className="product-card__name">{pdf.name}</div>
                  <div className="product-card__sub">
                    {`${pdf.layout} | `} 
                    <span className='price'>
                      ${pdf.price}
                    </span>
                  </div>
                  <div className="product-card__sub partNo">part Nº: {pdf.partNumber}</div>
                  <button
                    className="product-card__shop"
                    onClick={() => navigate(`/${pdf.productPage}`)}
                    >
                    View & Add
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
    </>
  );
}

export default Home;
