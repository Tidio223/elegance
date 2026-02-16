import { Link } from "react-router-dom";

function Login() {
  const handleForgotPassword = () => {
    // Ici tu peux gérer la réinitialisation de mot de passe
    alert("Rediriger vers la page de réinitialisation de mot de passe");
  };

  return (
    <section className="login">
      <h2>Rapport</h2>
      <p>Accédez à votre compte Élégance</p>

      <form className="login-form">
        <div className="form-group">
          <label>E-mail</label>
          <input type="email" placeholder="votre@email.com" />
        </div>

        <div className="form-group">
          <label>Mot de passe</label>
          <input type="password" placeholder="••••••••" />
          {/* Remplacement du <a> par un <button> pour action JS */}
          <button
            type="button"
            onClick={handleForgotPassword}
            className="forgot-password"
          >
            Oublié ?
          </button>
        </div>

        <button type="submit" className="btn-submit">
          Se connecter
        </button>

        <p>
          Pas encore de compte ? <Link to="/signup">S'inscrire</Link>
        </p>
      </form>
    </section>
  );
}

export default Login;
