import { Link } from "react-router";

const values = [
  {
    title: "La simplicité avant tout",
    text: "Pas de jargon comptable ni de formulaires interminables : une transaction se note en quelques secondes.",
  },
  {
    title: "La transparence",
    text: "Chaque montant affiché vient directement de vos propres opérations, sans estimation ni surprise.",
  },
  {
    title: "Pensé pour le FCFA",
    text: "Une application adaptée aux réalités locales, avec des montants en francs CFA et une interface lisible.",
  },
];

const stack = ["React", "React Router", "Context API", "CSS"];

function About() {
  return (
    <div>
      <section>
        <p>À propos</p>
        <h1>Reprendre la main sur son budget, simplement.</h1>
        <p>
          Money Tracking est né d'un constat simple : beaucoup de personnes
          dépensent sans réellement savoir où part leur argent. Nous avons donc
          imaginé un outil léger, clair et agréable, qui transforme le suivi de
          dépenses en un geste du quotidien.
        </p>
      </section>

      <section>
        <h2>Notre mission</h2>
        <p>
          Donner à chacun les moyens de comprendre sa situation financière. Nous
          croyons qu'un budget maîtrisé n'a pas besoin d'être compliqué : il
          suffit de voir clairement ses revenus, ses dépenses et le solde qui en
          résulte.
        </p>
        <p>
          C'est pourquoi Money Tracking se concentre sur l'essentiel : saisir une
          transaction, la retrouver facilement dans l'historique, puis visualiser
          la tendance sur des statistiques lisibles.
        </p>
      </section>

      <section>
        <h2>En un coup d'œil</h2>
        <ul>
          <li>
            <strong>Suivi en temps réel</strong> — le solde se met à jour dès
            qu'une transaction est ajoutée.
          </li>
          <li>
            <strong>Historique filtrable</strong> — recherchez, triez et
            retrouvez n'importe quelle opération.
          </li>
          <li>
            <strong>Statistiques claires</strong> — visualisez vos revenus, vos
            dépenses et vos tendances.
          </li>
        </ul>
      </section>

      <section>
        <h2>Nos principes</h2>
        <ul>
          {values.map((value) => (
            <li key={value.title}>
              <h3>{value.title}</h3>
              <p>{value.text}</p>
            </li>
          ))}
        </ul>
      </section>

      <section>
        <h2>Une application moderne et légère</h2>
        <p>
          L'interface est construite avec React et React Router. Les données de
          l'utilisateur et des transactions sont partagées grâce à la Context
          API.
        </p>
        <ul>
          {stack.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </section>

      <section>
        <h2>Curieux de voir le résultat ?</h2>
        <p>
          Créez votre compte ou connectez-vous pour commencer à suivre votre
          budget dès aujourd'hui.
        </p>
        <p>
          <Link to="/register">Créer un compte</Link>
          {" · "}
          <Link to="/dashboard">Voir le tableau de bord</Link>
        </p>
      </section>
    </div>
  );
}

export default About;
