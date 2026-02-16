import { Link } from "react-router-dom";
import { FaCheck, FaEnvelope, FaPhone, FaMapMarkerAlt } from "react-icons/fa";

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">
        {/* Colonne gauche - Logo et description */}
        <div className="footer-column">
          <div className="footer-logo">
            <span className="footer-logo-icon"><FaCheck /></span>
            <span className="footer-logo-text">Élégance</span>
          </div>
          <p className="footer-description">
            Votre destination pour des produits de luxe soigneusement sélectionnés.
            Qualité et élégance depuis 2024.
          </p>
        </div>

        {/* Colonne centrale - Navigation */}
        <div className="footer-column">
          <h3 className="footer-heading">Navigation</h3>
          <ul className="footer-links">
            <li><Link to="/">Accueil</Link></li>
            <li><Link to="/presentation">Présentation</Link></li>
            <li><Link to="/services">Services</Link></li>
            <li><Link to="/contact">Contact</Link></li>
          </ul>
        </div>

        {/* Colonne droite - Contact */}
        <div className="footer-column">
          <h3 className="footer-heading">Contact</h3>
          <ul className="footer-contact">
            <li>
              <span className="footer-icon"><FaEnvelope /></span>
              <span>bahcheick508@gmail.com</span>
            </li>
            <li>
              <span className="footer-icon"><FaPhone /></span>
              <span>+221 774825249</span>
            </li>
            <li>
              <span className="footer-icon"><FaMapMarkerAlt /></span>
              <span>Dakar, Sénégal</span>
            </li>
          </ul>
        </div>
      </div>

      {/* Copyright */}
      <div className="footer-copyright">
        <p>©2024 Élégance. Tous droits réservés.</p>
      </div>
    </footer>
  );
}

export default Footer;
