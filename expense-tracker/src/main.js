
import './style.css'

// 1. Sample transaction data
const transactions = [
  {
    id: 1,
    description: "Monthly Salary",
    amount: 15000,
    category: "Salary",
    type: "income",
    date: "2026-12-20"
  },
  {
    id: 2,
    description: "Groceries",
    amount: 450,
    category: "Food",
    type: "expense",
    date: "2026-12-20"
  },
  {
    id: 3,
    description: "Internet",
    amount: 699,
    category: "Utilities",
    type: "expense",
    date: "2026-12-19"
  },
  {
    id: 4,
    description: "Freelance Work",
    amount: 2500,
    category: "Extra Income",
    type: "income",
    date: "2026-12-18"
  },
  {
    id: 5,
    description: "Transport",
    amount: 300,
    category: "Transport",
    type: "expense",
    date: "2026-12-17"
  }
];

// 2. Calculate financial summaries
const totalIncome = transactions
  .filter(transaction => transaction.type === "income")
  .reduce((total, transaction) => total + transaction.amount, 0);

const totalExpenses = transactions
  .filter(transaction => transaction.type === "expense")
  .reduce((total, transaction) => total + transaction.amount, 0);

const balance = totalIncome - totalExpenses;

// 3. Format numbers as South African Rand
const currencyFormatter = new Intl.NumberFormat("en-ZA", {
  style: "currency",
  currency: "ZAR"
});

const formatCurrency = amount =>
  currencyFormatter.format(amount);

// 4. Render the application
document.querySelector("#app").innerHTML = `
  <header class="header">
    <div class="container header-content">
      <h1>Expense Tracker</h1>
      <span>Personal Finance Dashboard</span>
    </div>
  </header>

  <main class="container dashboard">

    <section class="dashboard-heading">
      <div>
        <h2>Dashboard</h2>
        <p>Here's an overview of your finances.</p>
      </div>
    </section>

    <section class="summary-grid">

      <article class="summary-card balance-card">
        <p>Total Balance</p>
        <h3>${formatCurrency(balance)}</h3>
      </article>

      <article class="summary-card">
        <p>Total Income</p>
        <h3 class="income">${formatCurrency(totalIncome)}</h3>
      </article>

      <article class="summary-card">
        <p>Total Expenses</p>
        <h3 class="expense">${formatCurrency(totalExpenses)}</h3>
      </article>

    </section>

    <section class="transactions-section">
      <div class="section-heading">
        <h2>Recent Transactions</h2>
        <span>${transactions.length} transactions</span>
      </div>

      <div class="table-wrapper">
        <table>
          <thead>
            <tr>
              <th>Description</th>
              <th>Category</th>
              <th>Date</th>
              <th>Type</th>
              <th>Amount</th>
            </tr>
          </thead>

          <tbody>
            ${transactions.map(transaction => `
              <tr>
                <td>${transaction.description}</td>
                <td>${transaction.category}</td>
                <td>${transaction.date}</td>
                <td>
                  <span class="type-badge ${transaction.type}">
                    ${transaction.type}
                  </span>
                </td>
                <td class="${transaction.type}">
                  ${transaction.type === "income" ? "+" : "-"}${formatCurrency(transaction.amount)}
                </td>
              </tr>
            `).join("")}
          </tbody>
        </table>
      </div>
    </section>

  </main>
`;
