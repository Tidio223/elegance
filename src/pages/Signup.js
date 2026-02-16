
function Signup() {
  return (
    <section className="signup">
      <h2>Inscription</h2>
      <p>Créez votre compte Élégance</p>

      <form className="signup-form">
        <div className="form-group">
          <label>Nom</label>
          <input type="text" placeholder="Votre nom" />
        </div>

        <div className="form-group">
          <label>E-mail</label>
          <input type="email" placeholder="votre@email.com" />
        </div>

        <div className="form-group">
          <label>Mot de passe</label>
          <input type="password" placeholder="••••••••" />
        </div>

        <button type="submit" className="btn-submit">S'inscrire</button>
      </form>
    </section>
  );
}

export default Signup;
