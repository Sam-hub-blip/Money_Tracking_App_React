import { Link, useNavigate } from "react-router";
import { useAuth } from "../../hooks/useAuth";
import { useTransactions } from "../../hooks/useTransaction";
import { useTheme } from "../../hooks/useTheme";

const amountFormatter = new Intl.NumberFormat("fr-FR", {
  maximumFractionDigits: 0,
});

const dateFormatter = new Intl.DateTimeFormat("fr-FR", {
  day: "2-digit",
  month: "short",
  year: "numeric",
});

function formatAmount(value) {
  return `${amountFormatter.format(Math.round(Number(value) || 0))} FCFA`;
}

function parseDate(value) {
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? null : date;
}

function getInitials(name) {
  return (
    name
      .split(" ")
      .filter(Boolean)
      .slice(0, 2)
      .map((part) => part.charAt(0).toUpperCase())
      .join("") || "?"
  );
}

function Profil() {
  const { user, logout } = useAuth();
  const { transactions, expenseBalance, incomeBalance } = useTransactions();
  const { theme, toggleTheme } = useTheme();
  const navigate = useNavigate();

  const details = user && typeof user === "object" ? user : {};
  const displayName =
    details.name ||
    [details.firstName, details.lastName].filter(Boolean).join(" ") ||
    "Utilisateur";
  const email = details.email || "—";
  const balance = incomeBalance - expenseBalance;

  const recentTransactions = [...(transactions || [])]
    .sort((a, b) => {
      const dateA = parseDate(a.date);
      const dateB = parseDate(b.date);
      if (!dateA && !dateB) return 0;
      if (!dateA) return 1;
      if (!dateB) return -1;
      return dateB - dateA;
    })
    .slice(0, 5);

  const handleLogout = () => {
    logout();
    navigate("/login", { replace: true });
  };

  return (
    <div>
      <header>
        <p>Profil</p>
        <h1>{displayName}</h1>
        <p>{email}</p>
        <p>{getInitials(displayName)}</p>
      </header>

      <section>
        <h2>Informations du compte</h2>
        <dl>
          <dt>Nom</dt>
          <dd>{displayName}</dd>
          <dt>Adresse e-mail</dt>
          <dd>{email}</dd>
          <dt>Statut</dt>
          <dd>Connecté</dd>
          <dt>Devise</dt>
          <dd>FCFA</dd>
          <dt>Thème</dt>
          <dd>
            {theme === "dark" ? "Sombre" : "Clair"}{" "}
            <button type="button" onClick={toggleTheme}>
              Changer de thème
            </button>
          </dd>
        </dl>
      </section>

      <section>
        <h2>Résumé financier</h2>
        <table>
          <caption>Votre situation actuelle</caption>
          <tbody>
            <tr>
              <th scope="row">Solde actuel</th>
              <td>{formatAmount(balance)}</td>
            </tr>
            <tr>
              <th scope="row">Revenus</th>
              <td>{formatAmount(incomeBalance)}</td>
            </tr>
            <tr>
              <th scope="row">Dépenses</th>
              <td>{formatAmount(expenseBalance)}</td>
            </tr>
            <tr>
              <th scope="row">Transactions</th>
              <td>{(transactions || []).length}</td>
            </tr>
          </tbody>
        </table>
      </section>

      <section>
        <h2>Transactions récentes</h2>
        {recentTransactions.length === 0 ? (
          <p>Aucune transaction pour le moment.</p>
        ) : (
          <table>
            <thead>
              <tr>
                <th scope="col">Date</th>
                <th scope="col">Nom</th>
                <th scope="col">Type</th>
                <th scope="col">Montant</th>
              </tr>
            </thead>
            <tbody>
              {recentTransactions.map((transaction) => {
                const date = parseDate(transaction.date);
                return (
                  <tr key={transaction.id}>
                    <td>{date ? dateFormatter.format(date) : transaction.date}</td>
                    <td>{transaction.name}</td>
                    <td>
                      {transaction.type === "income" ? "Revenu" : "Dépense"}
                    </td>
                    <td>{formatAmount(transaction.amount)}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        )}
        <p>
          <Link to="/history">Voir tout l'historique</Link>
        </p>
      </section>

      <section>
        <h2>Actions</h2>
        <ul>
          <li>
            <Link to="/dashboard">Accéder au tableau de bord</Link>
          </li>
          <li>
            <Link to="/stats">Consulter les statistiques</Link>
          </li>
          <li>
            <Link to="/history">Consulter l'historique</Link>
          </li>
        </ul>
        <button type="button" onClick={handleLogout}>
          Se déconnecter
        </button>
      </section>
    </div>
  );
}

export default Profil;
