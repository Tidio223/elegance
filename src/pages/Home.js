import { useNavigate } from "react-router-dom";
import Hero from "../components/Hero";
import { FaStar, FaShoppingCart } from "react-icons/fa";

function Home() {
  const navigate = useNavigate();

  return (
    <>
      <Hero />
      
      {/* Section Produits */}
      <section className="products">
        <h2>Nos Produits Phares</h2>
        <p className="products-subtitle">
          Une sélection raffinée pour un style incomparable
        </p>

        <div className="products-grid">
          <div className="product-card">
            <img src="/Burgundy Chanel ♥️.jpg" alt="Sac Parisien" />
            <h3>Sac Parisien</h3>
            <div className="stars">
              <FaStar fill="#f4c150" />
              <FaStar fill="#f4c150" />
              <FaStar fill="#f4c150" />
              <FaStar fill="#f4c150" />
              <FaStar fill="#f4c150" />
            </div>
            <p className="price">249€</p>
            <button className="cart-btn"><FaShoppingCart /></button>
          </div>

          <div className="product-card">
            <img src="/téléchargement.jpg" alt="Montre Classique" />
            <h3>Montre Classique</h3>
            <div className="stars">
              <FaStar fill="#f4c150" />
              <FaStar fill="#f4c150" />
              <FaStar fill="#f4c150" />
              <FaStar fill="#f4c150" />
              <FaStar />
            </div>
            <p className="price">389€</p>
            <button className="cart-btn"><FaShoppingCart /></button>
          </div>

          <div className="product-card">
            <img src="/Sac d'affaires design en cuir pour hommes, pochette à la mode, sac à bandoulière unisexe, sac à main.jpg" alt="Portefeuille Luxe" />
            <h3>Portefeuille Luxe</h3>
            <div className="stars">
              <FaStar fill="#f4c150" />
              <FaStar fill="#f4c150" />
              <FaStar fill="#f4c150" />
              <FaStar fill="#f4c150" />
              <FaStar />
            </div>
            <p className="price">129€</p>
            <button className="cart-btn"><FaShoppingCart /></button>
          </div>

          <div className="product-card">
            <img src="/Men´s Shoes _ ZARA United Kingdom.jpg" alt="Parfum Élégance" />
            <h3>Parfum Élégance</h3>
            <div className="stars">
              <FaStar fill="#f4c150" />
              <FaStar fill="#f4c150" />
              <FaStar fill="#f4c150" />
              <FaStar />
              <FaStar />
            </div>
            <p className="price">95€</p>
            <button className="cart-btn"><FaShoppingCart /></button>
          </div>
        </div>
      </section>

      {/* Bannière Call-to-Action */}
      <section className="cta-banner">
        <h2>Rejoignez notre communauté</h2>
        <p>
          Inscrivez-vous pour recevoir nos offres exclusives et découvrir nos nouvelles collections.
        </p>
        <button className="btn-cta" onClick={() => navigate("/signup")}>
          Inscrivez-vous maintenant
        </button>
      </section>
    </>
  );
}

export default Home;
