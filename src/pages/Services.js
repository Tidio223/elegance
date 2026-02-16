import { FaTruck, FaShieldAlt, FaUndo, FaHeadphones, FaGift, FaCreditCard } from "react-icons/fa";

function Services() {
  return (
    <section className="services">
      <h2>Nos services</h2>
      <p className="services-subtitle">
        Nous mettons tout en œuvre pour vous garantir une expérience d'achat exceptionnelle.
      </p>

      <div className="services-grid">
        <div className="service-card">
          <span className="service-icon"><FaTruck /></span>
          <h3>Livraison Express</h3>
          <p>Livraison gratuite en 24-48h pour toutes vos commandes en France métropolitaine.</p>
        </div>

        <div className="service-card">
          <span className="service-icon"><FaShieldAlt /></span>
          <h3>Garantie d'authenticité</h3>
          <p>Tous nos produits sont certifiés authentiques avec garantie de 2 ans.</p>
        </div>

        <div className="service-card">
          <span className="service-icon"><FaUndo /></span>
          <h3>Retours gratuits</h3>
          <p>Retournez vos articles sous 30 jours sans frais supplémentaires.</p>
        </div>

        <div className="service-card">
          <span className="service-icon"><FaHeadphones /></span>
          <h3>Service client 24h/24 et 7j/7</h3>
          <p>Notre équipe est disponible à tout moment pour répondre à vos questions.</p>
        </div>

        <div className="service-card">
          <span className="service-icon"><FaGift /></span>
          <h3>Emballage cadeau</h3>
          <p>Offrez vos achats dans un écrin luxueux, disponible gratuitement.</p>
        </div>

        <div className="service-card">
          <span className="service-icon"><FaCreditCard /></span>
          <h3>Paiement sécurisé</h3>
          <p>Vos transactions sont 100% sécurisées avec cryptage SSL.</p>
        </div>
      </div>
    </section>
  );
}

export default Services;
