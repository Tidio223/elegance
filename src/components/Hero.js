import { useNavigate } from "react-router-dom";

function Hero() {
  const navigate = useNavigate(); // hook pour naviguer

  return (
    <section 
      className="hero"
      style={{
        backgroundImage: `url(${process.env.PUBLIC_URL}/fond2.jpg)`
      }}
    >
      <div className="hero-content">
        <h1>L'Art de l'Élégance</h1>
        <p>
          Découvrez notre collection exclusive d'accessoires de luxe,
          soigneusement sélectionnée pour les amateurs de style.
        </p>

        <div className="hero-buttons">
          <button
            className="btn-decouvrir"
            onClick={() => navigate("/services")} // ← redirection vers Services
          >
            Découvrir →
          </button>

          <button
            className="btn-savoir"
            onClick={() => navigate("/presentation")} // ← redirection vers Présentation
          >
            En savoir plus
          </button>
        </div>
      </div>
    </section>
  );
}

export default Hero;
