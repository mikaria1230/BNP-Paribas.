import React from 'react';

function Login() {
  return (
    <div className="card">
      <h2>Connexion</h2>
      <form onSubmit={(e) => e.preventDefault()}>
        <label>
          Identifiant
          <input defaultValue="46325714" />
        </label>
        <label>
          Mot de passe
          <input type="password" defaultValue="KILOOUI369@" />
        </label>
        <button type="submit">Se connecter</button>
      </form>
      <p className="muted">(identifiant fictif fourni pour la démo)</p>
    </div>
  );
}

export default function App() {
  return (
    <div className="app">
      <header>
        <h1>Finance Education</h1>
        <p>Application pédagogique - version déployable</p>
      </header>

      <main>
        <Login />

        <section className="content">
          <h3>À propos</h3>
          <p>Ceci est une version reconstruite de ton site, prête à être déployée sur Vercel.</p>
        </section>
      </main>

      <footer>
        <small>Made with Emergent (badges et scripts optionnels retirés)</small>
      </footer>
    </div>
  );
}