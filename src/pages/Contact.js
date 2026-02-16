import { FaEnvelope, FaPhone, FaMapMarkerAlt } from "react-icons/fa";

function Contact() {
  return (
    <>
      {/* Bandeau haut sombre comme sur la maquette */}
      <section className="contact-hero">
        <h1>Contactez-nous</h1>
        <p>
          Une question ? N&apos;hésitez pas à nous écrire, nous vous répondrons dans les plus brefs délais.
        </p>
      </section>

      {/* Carte blanche contenant infos + formulaire sur fond beige */}
      <section className="contact">
        <div className="contact-container">
          {/* Formulaire (d'abord dans le HTML pour l'accessibilité) */}
          <div className="contact-form">
            <form>
              <div className="form-row">
                <div className="form-group">
                  <label>Nom *</label>
                  <input type="text" placeholder="Votre nom" required />
                </div>

                <div className="form-group">
                  <label>E-mail *</label>
                  <input type="email" placeholder="votre@email.com" required />
                </div>
              </div>

              <div className="form-group">
                <label>Sujet</label>
                <input type="text" placeholder="Sujet de votre message" />
              </div>

              <div className="form-group">
                <label>Message *</label>
                <textarea placeholder="Votre message..." rows="5" required></textarea>
              </div>

              <button type="submit" className="btn-submit">
                Envoyer
              </button>
            </form>
          </div>

          {/* Informations */}
          <div className="contact-info">
            <h3>Informations</h3>

            <div className="info-item">
              <span className="info-icon"><FaEnvelope /></span>
              <div>
                <strong>E-mail</strong>
                <p>bahcheick508@gmail.com</p>
              </div>
            </div>

            <div className="info-item">
              <span className="info-icon"><FaPhone /></span>
              <div>
                <strong>Téléphone</strong>
                <p>+221 774825249</p>
              </div>
            </div>

            <div className="info-item">
              <span className="info-icon"><FaMapMarkerAlt /></span>
              <div>
                <strong>Adresse</strong>
                <p>Dakar, Sénégal</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default Contact;
