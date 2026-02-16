import { FaUsers, FaAward, FaHeart, FaChartLine } from "react-icons/fa";

function Presentation() {
  return (
    <>
      {/* Section Contenu principale (titre + texte + image) */}
      <section className="presentation-content-section">
        <div className="presentation-content-container">
          {/* Colonne gauche - Texte */}
          <div className="presentation-text">
            <h2>La passion du beau</h2>
            <p>
              Fondée à Paris, Élégance est née de la conviction que chaque
              personne mérite d&apos;accéder à des produits de qualité
              exceptionnelle. Notre équipe parcourt le monde pour dénicher les
              pièces les plus raffinées.
            </p>
            <p>
              Nous collaborons avec des artisans renommés pour créer des
              collections qui allient tradition et modernité, offrant à nos
              clients des pièces uniques et intemporelles.
            </p>
          </div>

          {/* Colonne droite - Image */}
          <div className="presentation-image">
            <img
              src="https://images.unsplash.com/photo-1522071820081-009f0129c71c"
              alt="Équipe Élégance"
            />
          </div>
        </div>
      </section>

      {/* Bandeau Statistiques */}
      <section className="presentation-stats-section">
        <div className="presentation-stats-container">
          <div className="stat">
            <span className="stat-icon"><FaUsers /></span>
            <h4>Plus de 10 000</h4>
            <p>Clients satisfaits</p>
          </div>

          <div className="stat">
            <span className="stat-icon"><FaAward /></span>
            <h4>Plus de 500</h4>
            <p>Produits premium</p>
          </div>

          <div className="stat">
            <span className="stat-icon"><FaHeart /></span>
            <h4>98%</h4>
            <p>Avis positifs</p>
          </div>

          <div className="stat">
            <span className="stat-icon"><FaChartLine /></span>
            <h4>15 ans et plus</h4>
            <p>Années d&apos;expérience</p>
          </div>
        </div>
      </section>
    </>
  );
}

export default Presentation;
