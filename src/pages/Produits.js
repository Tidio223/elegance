function Produits() {
  return (
    <section className="products">
      <h2>Nos Produits Phares</h2>
      <p className="products-subtitle">
        Une sélection raffinée pour un style incomparable
      </p>

      <div className="products-grid">
        <div className="product-card">
          <img src="/Burgundy Chanel ♥️.jpg" alt="Sac Parisien" />
          <h3>Sac Parisien</h3>
          <div className="stars">⭐⭐⭐⭐⭐</div>
          <p className="price">249 €</p>
          <button className="cart-btn">🛒</button>
        </div>

        <div className="product-card">
          <img src="/téléchargement.jpg" alt="Montre Classique" />
          <h3>Montre Classique</h3>
          <div className="stars">⭐⭐⭐⭐</div>
          <p className="price">389 €</p>
          <button className="cart-btn">🛒</button>
        </div>

        <div className="product-card">
          <img src="/Sac d'affaires design en cuir pour hommes, pochette à la mode, sac à bandoulière unisexe, sac à main.jpg" alt="Portefeuille Luxe" />
          <h3>Portefeuille Luxe</h3>
          <div className="stars">⭐⭐⭐⭐</div>
          <p className="price">129 €</p>
          <button className="cart-btn">🛒</button>
        </div>

        <div className="product-card">
          <img src="/Men´s Shoes _ ZARA United Kingdom.jpg" alt="Chaussures" />
          <h3>Chaussures Luxe</h3>
          <div className="stars">⭐⭐⭐⭐⭐</div>
          <p className="price">320 €</p>
          <button className="cart-btn">🛒</button>
        </div>
      </div>
    </section>
  );
}

export default Produits;
