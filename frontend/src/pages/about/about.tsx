import '../../App.css'
import './about.css';

import { useNavigate } from 'react-router-dom';

interface IAboutProps {
  test: string;
  setTest: (test: string) => void;
}

function About(_props: IAboutProps) {
  const navigate = useNavigate();

  return (
    <>
      <div className='about-page__body'>
        <h1> SealPdf. | PDF Watermarker</h1>

          <div className="about-live-pulse">
          <span />
          </div>


        <p>
          A full-stack e-commerce app for selling personalised PDF templates. Users select a template, enter a watermark name, and download a stamped copy <br /> → <br /> protecting digital products from resale. Watermarking is processed server-side in memory; original files are never modified.
        </p>

        
        <ul>
          <div className="about-live-pulse">
          <span />
          </div>
          <li>Server-side PDF watermarking using pdf-lib. Originals NEVER modified </li>
          <li>Custom font selection with live preview at checkout</li>
          <li>Full purchase flow: cart, order storage in MySQL, UUID-based order tracking</li>
          <li>Dockerised local database; deployed on Render + Railway + Vercel</li>
          <li>multi-page stamping (already possible in dev - to be possible for a User in v2)</li>
          <li>v2 in progress: Stripe payments, user accounts</li>
        </ul>

        <button
          className='homepage-return__button'
          onClick={() => navigate('/')}
        > ← Go to Home </button>
      </div>
    </>
  );
}

export default About;
