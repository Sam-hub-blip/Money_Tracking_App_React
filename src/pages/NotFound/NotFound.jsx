import { Link } from "react-router";

function NotFound() {
  return (
    <div>
      <p>Erreur 404</p>
      <h1>Page introuvable</h1>
      <p>
        La page que vous cherchez n'existe pas ou a été déplacée. Vérifiez
        l'adresse ou revenez à l'accueil.
      </p>
      <p>
        <Link to="/">Retour à l'accueil</Link>
        {" · "}
        <Link to="/login">Se connecter</Link>
      </p>
    </div>
  );
}

export default NotFound;
