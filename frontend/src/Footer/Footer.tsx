import './Footer.css';

function Footer() {
  return (

    <div className="footer-class">

      <span className="logo">
        SealPdf.
      </span>

      <p>© {new Date().getFullYear()} · PDF Templates with Personal Watermarks</p>

      <p className="right-side">Built with React · TypeScript · Node.js · MySQL</p>

    </div>
  );
}

export default Footer;
