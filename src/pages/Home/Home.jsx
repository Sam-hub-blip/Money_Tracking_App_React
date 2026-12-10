import { Link } from "react-router";
import { useAuth } from "../../hooks/useAuth";

const features = [
  {
    title: "Des chiffres clairs",
    text: "Solde, revenus et dépenses sont calculés automatiquement à chaque transaction ajoutée.",
  },
  {
    title: "Un historique complet",
    text: "Retrouvez, filtrez et triez toutes vos opérations pour savoir où part votre argent.",
  },
  {
    title: "Vos données à vous",
    text: "Un compte personnel, une connexion sécurisée et un suivi accessible à tout moment.",
  },
];

const steps = [
  {
    title: "Créez votre compte",
    text: "Quelques secondes suffisent pour ouvrir votre espace personnel.",
  },
  {
    title: "Ajoutez vos transactions",
    text: "Notez chaque revenu et chaque dépense avec un montant, une date et une description.",
  },
  {
    title: "Suivez votre progression",
    text: "Analysez vos statistiques et prenez de meilleures décisions pour votre budget.",
  },
];

function Home() {
  const { user } = useAuth();

  return (
    <div>
      <section>
        <p>Suivi de budget · FCFA</p>
        <h1>Gardez le contrôle de chaque franc.</h1>
        <p>
          Money Tracking rassemble vos revenus et vos dépenses au même endroit.
          Ajoutez une transaction en quelques secondes et voyez immédiatement
          l'impact sur votre solde.
        </p>

        <p>
          {user ? (
            <Link to="/dashboard">Ouvrir mon tableau de bord</Link>
          ) : (
            <>
              <Link to="/register">Créer un compte gratuit</Link>
              {" · "}
              <Link to="/login">Se connecter</Link>
            </>
          )}
        </p>

        <ul>
          <li>100 % gratuit et sans publicité</li>
          <li>2 minutes pour enregistrer sa première dépense</li>
          <li>Un nombre illimité de transactions suivies</li>
        </ul>
      </section>

      <section>
        <h2>Pourquoi Money Tracking ?</h2>
        <p>
          Une application simple, pensée pour celles et ceux qui veulent savoir
          où va leur argent sans passer des heures dans un tableur.
        </p>

        <ul>
          {features.map((feature) => (
            <li key={feature.title}>
              <h3>{feature.title}</h3>
              <p>{feature.text}</p>
            </li>
          ))}
        </ul>
      </section>

      <section>
        <h2>Comment ça marche</h2>
        <ol>
          {steps.map((step, index) => (
            <li key={step.title}>
              <h3>
                Étape {index + 1} — {step.title}
              </h3>
              <p>{step.text}</p>
            </li>
          ))}
        </ol>
      </section>

      <section>
        <h2>Prêt à reprendre le contrôle ?</h2>
        <p>
          Rejoignez Money Tracking et donnez enfin du sens à vos dépenses
          quotidiennes.
        </p>
        <p>
          <Link to={user ? "/dashboard" : "/register"}>
            {user ? "Voir mes transactions" : "Commencer maintenant"}
          </Link>
        </p>
      </section>
    </div>
  );
}

export default Home;
