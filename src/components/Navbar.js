import { Link, useLocation } from "react-router-dom";
import { FaShoppingBag, FaUser } from "react-icons/fa";

function Navbar() {
  const location = useLocation();

  return (
    <nav className="navbar">
      <Link to="/produits" className="logo">
        <span className="logo-icon"><FaShoppingBag /></span> Élégance
      </Link>

      <ul className="nav-menu">
        <li>
          <Link to="/" className={location.pathname === "/" ? "active" : ""}>
            Accueil
          </Link>
        </li>
        <li>
          <Link
            to="/presentation"
            className={location.pathname === "/presentation" ? "active" : ""}
          >
            Présentation
          </Link>
        </li>
        <li>
          <Link
            to="/services"
            className={location.pathname === "/services" ? "active" : ""}
          >
            Services
          </Link>
        </li>
        <li>
          <Link
            to="/contact"
            className={location.pathname === "/contact" ? "active" : ""}
          >
            Contact
          </Link>
        </li>
      </ul>

      <div className="nav-buttons">
        <Link to="/login" className="btn-rapport">
          <span><FaUser /></span> Rapport
        </Link>
        <Link to="/signup" className="btn-inscription">
          Inscription
        </Link>
      </div>
    </nav>
  );
}

export default Navbar;
