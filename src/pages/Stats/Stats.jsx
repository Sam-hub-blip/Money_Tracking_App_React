import { useMemo } from "react";
import { Link } from "react-router";
import Chart from "../../components/UI/chart";
import { useTransactions } from "../../hooks/useTransaction";

const MONTH_LABELS = [
  "janvier",
  "février",
  "mars",
  "avril",
  "mai",
  "juin",
  "juillet",
  "août",
  "septembre",
  "octobre",
  "novembre",
  "décembre",
];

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

function formatAxisValue(value) {
  const amount = Number(value) || 0;
  if (Math.abs(amount) >= 1000000) return `${amount / 1000000} M`;
  if (Math.abs(amount) >= 1000) return `${amount / 1000} k`;
  return amount;
}

const monthlyChartOptions = {
  responsive: true,
  maintainAspectRatio: true,
  aspectRatio: 2.4,
  interaction: { mode: "index", intersect: false },
  plugins: {
    legend: { position: "bottom" },
    tooltip: {
      callbacks: {
        label: (context) =>
          `${context.dataset.label} : ${formatAmount(context.parsed.y)}`,
      },
    },
  },
  scales: {
    x: { grid: { display: false } },
    y: { beginAtZero: true, ticks: { callback: formatAxisValue } },
  },
};

const balanceChartOptions = {
  responsive: true,
  maintainAspectRatio: true,
  aspectRatio: 2.4,
  interaction: { mode: "index", intersect: false },
  plugins: {
    legend: { display: false },
    tooltip: {
      callbacks: {
        label: (context) => `Solde cumulé : ${formatAmount(context.parsed.y)}`,
      },
    },
  },
  scales: {
    x: { grid: { display: false } },
    y: { ticks: { callback: formatAxisValue } },
  },
};

function Stats() {
  const { transactions } = useTransactions();

  const stats = useMemo(() => {
    const rows = (transactions || []).map((transaction) => {
      const amount = Number(transaction.amount) || 0;
      return {
        ...transaction,
        amount,
        isIncome: transaction.type === "income",
        dateObj: parseDate(transaction.date),
      };
    });

    const income = rows
      .filter((row) => row.isIncome)
      .reduce((sum, row) => sum + row.amount, 0);
    const expense = rows
      .filter((row) => !row.isIncome)
      .reduce((sum, row) => sum + row.amount, 0);
    const balance = income - expense;
    const expenseCount = rows.filter((row) => !row.isIncome).length;
    const averageExpense = expenseCount > 0 ? expense / expenseCount : 0;
    const savingsRate = income > 0 ? (balance / income) * 100 : 0;

    const largestExpense = rows
      .filter((row) => !row.isIncome)
      .reduce(
        (largest, row) => (row.amount > (largest?.amount || 0) ? row : largest),
        null
      );

    const latest = rows
      .filter((row) => row.dateObj)
      .sort((a, b) => b.dateObj - a.dateObj)[0];

    const now = new Date();
    const months = [];
    for (let index = 5; index >= 0; index -= 1) {
      const date = new Date(now.getFullYear(), now.getMonth() - index, 1);
      months.push({
        key: `${date.getFullYear()}-${date.getMonth()}`,
        label: `${MONTH_LABELS[date.getMonth()]} ${date.getFullYear()}`,
        income: 0,
        expense: 0,
      });
    }

    const monthMap = new Map(months.map((month) => [month.key, month]));
    rows.forEach((row) => {
      if (!row.dateObj) return;
      const key = `${row.dateObj.getFullYear()}-${row.dateObj.getMonth()}`;
      const bucket = monthMap.get(key);
      if (!bucket) return;
      if (row.isIncome) bucket.income += row.amount;
      else bucket.expense += row.amount;
    });

    const categories = new Map();
    rows
      .filter((row) => !row.isIncome)
      .forEach((row) => {
        const name = (row.name || "Sans nom").trim() || "Sans nom";
        const current = categories.get(name) || { name, total: 0, count: 0 };
        current.total += row.amount;
        current.count += 1;
        categories.set(name, current);
      });

    const topExpenses = [...categories.values()]
      .sort((a, b) => b.total - a.total)
      .slice(0, 5)
      .map((item) => ({
        ...item,
        share: expense > 0 ? (item.total / expense) * 100 : 0,
      }));

    let runningBalance = 0;
    const monthlyChart = {
      labels: months.map((month) => month.label),
      datasets: [
        {
          label: "Revenus",
          data: months.map((month) => month.income),
          borderColor: "#10b981",
          backgroundColor: "rgba(16, 185, 129, 0.14)",
          fill: true,
          tension: 0.35,
          borderWidth: 2,
          pointRadius: 3,
          pointHoverRadius: 5,
        },
        {
          label: "Dépenses",
          data: months.map((month) => month.expense),
          borderColor: "#f97316",
          backgroundColor: "rgba(249, 115, 22, 0.12)",
          fill: true,
          tension: 0.35,
          borderWidth: 2,
          pointRadius: 3,
          pointHoverRadius: 5,
        },
      ],
    };

    const balanceChart = {
      labels: months.map((month) => month.label),
      datasets: [
        {
          label: "Solde cumulé",
          data: months.map((month) => {
            runningBalance += month.income - month.expense;
            return runningBalance;
          }),
          borderColor: "#2563eb",
          backgroundColor: "rgba(37, 99, 235, 0.14)",
          fill: true,
          tension: 0.35,
          borderWidth: 2,
          pointRadius: 3,
          pointHoverRadius: 5,
        },
      ],
    };

    return {
      income,
      expense,
      balance,
      count: rows.length,
      expenseCount,
      averageExpense,
      savingsRate,
      largestExpense,
      latest,
      months,
      topExpenses,
      monthlyChart,
      balanceChart,
      hasData: rows.length > 0,
    };
  }, [transactions]);

  return (
    <div>
      <header>
        <p>Statistiques</p>
        <h1>Votre budget en un coup d'œil</h1>
        <p>
          Revenus, dépenses et tendances : voici la photographie de vos finances
          sur les six derniers mois.
        </p>
        <p>
          <Link to="/history">Voir l'historique</Link>
        </p>
      </header>

      {!stats.hasData ? (
        <section>
          <h2>Aucune donnée à afficher</h2>
          <p>
            Ajoutez votre première transaction pour voir apparaître vos
            statistiques ici.
          </p>
          <p>
            <Link to="/dashboard">Ajouter une transaction</Link>
          </p>
        </section>
      ) : (
        <>
          <section>
            <h2>Résumé</h2>
            <table>
              <caption>Vue d'ensemble de votre budget</caption>
              <tbody>
                <tr>
                  <th scope="row">Solde actuel</th>
                  <td>{formatAmount(stats.balance)}</td>
                  <td>
                    {stats.balance >= 0
                      ? "Vos revenus couvrent vos dépenses."
                      : "Vos dépenses dépassent vos revenus."}
                  </td>
                </tr>
                <tr>
                  <th scope="row">Revenus</th>
                  <td>+ {formatAmount(stats.income)}</td>
                  <td>Total des entrées d'argent.</td>
                </tr>
                <tr>
                  <th scope="row">Dépenses</th>
                  <td>− {formatAmount(stats.expense)}</td>
                  <td>
                    {stats.expenseCount} dépense
                    {stats.expenseCount > 1 ? "s" : ""} enregistrée
                    {stats.expenseCount > 1 ? "s" : ""}.
                  </td>
                </tr>
                <tr>
                  <th scope="row">Transactions</th>
                  <td>{stats.count}</td>
                  <td>Opérations au total.</td>
                </tr>
              </tbody>
            </table>
          </section>

          <section>
            <h2>Évolution des revenus et des dépenses</h2>
            <Chart
              type="line"
              data={stats.monthlyChart}
              options={monthlyChartOptions}
              title="Courbe des revenus et des dépenses sur les six derniers mois"
              ariaLabel="Graphique en courbes comparant les revenus et les dépenses des six derniers mois"
            />
          </section>

          <section>
            <h2>Revenus et dépenses par mois</h2>
            <table>
              <caption>Évolution sur les six derniers mois</caption>
              <thead>
                <tr>
                  <th scope="col">Mois</th>
                  <th scope="col">Revenus</th>
                  <th scope="col">Dépenses</th>
                  <th scope="col">Solde</th>
                </tr>
              </thead>
              <tbody>
                {stats.months.map((month) => {
                  const monthBalance = month.income - month.expense;
                  return (
                    <tr key={month.key}>
                      <th scope="row">{month.label}</th>
                      <td>{formatAmount(month.income)}</td>
                      <td>{formatAmount(month.expense)}</td>
                      <td>{formatAmount(monthBalance)}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </section>

          <section>
            <h2>Évolution du solde cumulé</h2>
            <Chart
              type="line"
              data={stats.balanceChart}
              options={balanceChartOptions}
              title="Courbe du solde cumulé sur les six derniers mois"
              ariaLabel="Graphique en courbes montrant l'évolution du solde cumulé sur les six derniers mois"
            />
          </section>

          <section>
            <h2>Répartition revenus / dépenses</h2>
            <ul>
              <li>
                <strong>Revenus :</strong> {formatAmount(stats.income)}
              </li>
              <li>
                <strong>Dépenses :</strong> {formatAmount(stats.expense)}
              </li>
              <li>
                <strong>Part des revenus :</strong>{" "}
                {stats.income + stats.expense > 0
                  ? `${(
                      (stats.income / (stats.income + stats.expense)) *
                      100
                    ).toFixed(1)} %`
                  : "—"}
              </li>
            </ul>
          </section>

          <section>
            <h2>Principales dépenses</h2>
            {stats.topExpenses.length === 0 ? (
              <p>Aucune dépense enregistrée pour le moment.</p>
            ) : (
              <ol>
                {stats.topExpenses.map((item) => (
                  <li key={item.name}>
                    <strong>{item.name}</strong> — {formatAmount(item.total)} (
                    {item.share.toFixed(1)} % des dépenses, {item.count}{" "}
                    opération{item.count > 1 ? "s" : ""})
                  </li>
                ))}
              </ol>
            )}
          </section>

          <section>
            <h2>Quelques chiffres</h2>
            <dl>
              <dt>Dépense moyenne</dt>
              <dd>{formatAmount(stats.averageExpense)}</dd>

              <dt>Taux d'épargne</dt>
              <dd>
                {stats.savingsRate.toFixed(1)} %
                <br />
                <progress
                  value={Math.min(Math.max(stats.savingsRate, 0), 100)}
                  max="100"
                >
                  {Math.min(Math.max(stats.savingsRate, 0), 100)} %
                </progress>
              </dd>

              <dt>Plus grosse dépense</dt>
              <dd>
                {stats.largestExpense
                  ? `${stats.largestExpense.name || "Sans nom"} — ${formatAmount(
                      stats.largestExpense.amount
                    )}`
                  : "—"}
              </dd>

              <dt>Dernière transaction</dt>
              <dd>
                {stats.latest
                  ? dateFormatter.format(stats.latest.dateObj)
                  : "—"}
              </dd>
            </dl>
            <p>
              {stats.savingsRate >= 0
                ? "Vous mettez de côté une partie de vos revenus. Continuez ainsi !"
                : "Vos dépenses sont supérieures à vos revenus sur la période."}
            </p>
          </section>
        </>
      )}
    </div>
  );
}

export default Stats;
