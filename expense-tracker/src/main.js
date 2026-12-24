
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
        <h3 id="balance"></h3>
      </article>

      <article class="summary-card">
        <p>Total Income</p>
        <h3 id="total-income" class="income"></h3>
      </article>

      <article class="summary-card">
        <p>Total Expenses</p>
        <h3 id="total-expenses" class="expense"></h3>
      </article>

    </section>

    <section class="transactions-section" id="transactions">
      <div class="section-heading">
        <h2>Recent Transactions</h2>
        <span id="transaction-count"></span>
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

          <tbody id="transaction-list">
            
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

const transactionForm = document.querySelector('#transaction-form');

transactionForm.addEventListener("submit", function(event) {
  event.preventDefault();
  
  const description = document.querySelector('#description').value;
  const amount = Number(document.querySelector("#amount").value);
  const type = document.querySelector("#type").value;
  const category = document.querySelector("#category").value;
  const date = document.querySelector("#date").value;

  // All the values are now captured and can be used to create a new transaction object or send to a backend service.

  console.log(description);
  console.log(amount);
  console.log(type);
  console.log(category);
  console.log(date);

  // Add new transactions into an array.
  const newTransaction = {
    id: Date.now(), // Unique ID based on timestamp
    description: description,
    amount: amount,
    type: type,
    category: category,
    date: date
  };

  transactions.push(newTransaction);
  renderDashboard(); // Re-render the dashboard to reflect the new transaction

  console.log(transactions);

});

function renderDashboard() {
  const totalIncome = transactions
    .filter(transaction => transaction.type === "income")
    .reduce((total, transaction) => total + transaction.amount, 0);

  const totalExpenses = transactions
    .filter(transaction => transaction.type === "expense")
    .reduce((total, transaction) => total + transaction.amount, 0);

  const balance = totalIncome - totalExpenses;

  const formatCurrency = amount =>
    new Intl.NumberFormat("en-ZA", {
      style: "currency",
      currency: "ZAR"
    }).format(amount);

  // Update summary cards
  document.querySelector("#balance").textContent = formatCurrency(balance);
  document.querySelector("#total-income").textContent = formatCurrency(totalIncome);
  document.querySelector("#total-expenses").textContent = formatCurrency(totalExpenses);

  // Update transaction count
  document.querySelector("#transaction-count").textContent =
    `${transactions.length} transactions`;

  // Generate transaction rows
  const transactionRows = transactions.map(transaction => `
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
  `).join("");

  document.querySelector("#transaction-list").innerHTML = transactionRows;
}
renderDashboard();
