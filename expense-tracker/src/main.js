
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
  
      <div class="brand">
        <h1>Expense Tracker</h1>
        <span>Personal Finance Dashboard</span>
      </div>
  
      <nav class="navigation">
        <ul>
          <li>
            <a href="#dashboard" class="active">Dashboard</a>
          </li>
          <li>
            <a href="#transactions">Transactions</a>
          </li>
          <li>
            <a href="#reports">Reports</a>
          </li>
          <li>
            <a href="#settings">Settings</a>
          </li>
          <li>
            <a href="#help">Help</a>
          </li>
        </ul>
      </nav>

    </div>
  </header>


  <main class="container dashboard" id="dashboard">

    
    <section class="dashboard-heading">
      <div>
        <h2>Dashboard</h2>
        <p>Here's an overview of your finances.</p>
      </div>

      <button id="add-transaction-btn">
        Add Transaction
        </button>
      </section>

      <!-- Transaction form -->

      <section id="transaction-form-section" hidden>

        <h2>Add a Transaction</h2>

        <form id="transaction-form">

          <label for="description">Description</label>
          <input
            type="text"
            id="description"
            name="description"
            placeholder="e.g. Groceries"
            required
          />

          <label for="amount">Amount (R)</label>
          <input
            type="number"
            id="amount"
            name="amount"
            min="0.01"
            step="0.01"
            required
          />

          <label for="type">Transaction Type</label>
          <select id="type" name="type" required>
            <option value="income">Income</option>
            <option value="expense">Expense</option>
          </select>

          <label for="category">Category</label>
          <select id="category" name="category" required>
            <option value="Food">Food</option>
            <option value="Transport">Transport</option>
            <option value="Utilities">Utilities</option>
            <option value="Salary">Salary</option>
            <option value="Other">Other</option>
          </select>

          <label for="date">Date</label>
          <input
            type="date"
            id="date"
            name="date"
            required
          />

          <button type="submit">Save Transaction</button>

          <button type="button" id="cancel-transaction-btn">
            Cancel
          </button>

        </form>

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

    <section class="transactions-section" id="transactions">
      <div class="section-heading">
        <h2>Recent Transactions</h2>
        <span>${transactions.length} transactions</span>
      </div>

      <div class="table-wrapper">  <!--- The entire table wrapper , pretty --->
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

    <section class="placeholder-section" id="reports">
      <h2>Reports</h2>
      <p>Your financial reports will appear here.</p>
    </section>

    <section class="placeholder-section" id="settings">
      <h2>Settings</h2>
      <p>Manage your application preferences here.</p>
    </section>

    <section class="placeholder-section" id="help">
      <h2>Help</h2>
      <p>Find assistance with using the application here.</p>
    </section>
  </main>
`;

const addButton = document.querySelector('#add-transaction-btn');
const formSection = document.querySelector('#transaction-form-section');
const cancelButton = document.querySelector('#cancel-transaction-btn');

addButton.addEventListener("click", function() {
  formSection.hidden = false;
});

cancelButton.addEventListener("click", function() {
  formSection.hidden = true;
});
