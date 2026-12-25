
import './style.css'
import Chart from 'chart.js/auto';

// Sample transaction data
let  transactions = JSON.parse(localStorage.getItem("transactions")) || [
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

let editingTransactionId = null; // Track the transaction being edited
let incomeExpenseChart = null; // Track the chart instance
let categoryChart = null; // Track the category chart instance

function saveTransactions () {
  localStorage.setItem("transactions", JSON.stringify(transactions));
}

//Render the application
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
          <input
            type="text"
            id="category"
            name="category"
            placeholder="e.g. Food, Salary, Utilities"
            required
          />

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

    <section class="monthly-overview">
      <div class="section-heading">
        <div>
          <h2>Monthly Overview</h2>
          <p>Track your finances for selected month.</p>
        </div>

        <input type="month" id="selected-month">
      </div>

      <div class="monthly-summary-grid">
        <article class="summary-card">
          <p>Monthly Income</p>
          <h3 id="monthly-income">R 0.00</h3>
        </article>

        <article class="summary-card">
          <p>Monthly Expenses</p>
          <h3 id="monthly-expenses">R 0.00</h3>
        </article>

        <article class="summary-card">
          <p>Net Savings</p>
          <h3 id="monthly-savings">R 0.00</h3>
        </article>

        <article class="summary-card">
          <p>Transactions</p>
          <h3 id="monthly-transaction-count">0</h3>
        </article>
      </div>
    </section>

    <div class="chart-view-control">
      <label for="chart-view">Chart period:</label>

      <select id="chart-view">
        <option value="lifetime">Lifetime</option>
        <option value="monthly">Selected Month</option>
      </select>
    </div>

    <section class="dashboard-charts">
      <div class="chart-card">
        <h3>Income vs. Expenses</h3>
        <canvas id="income-expense-chart"></canvas>
      </div>

      <div class="chart-card">
        <h3>Expenses by Category</h3>
        <canvas id="category-chart"></canvas>
      </div>
    </section>

    <section class="transactions-section" id="transactions">
      <div class="section-heading">
        <h2>Recent Transactions</h2>
        <span id="transaction-count"></span>
      </div>

      <div class="table-wrapper">  <!--- The entire table wrapper , pretty --->
        <div class="transaction-controls">
          <input
            type="text"
            id="search-transactions"
            placeholder="Search transactions..."
          />

          <select id="filter-type">
            <option value="all">All Types</option>
            <option value="income">Income</option>
            <option value="expense">Expense</option>
          </select>

          <select id="filter-category">
            <option value="all">All Categories</option>
          </select>
        </div>
        <table>
          <thead>
            <tr>
              <th>Description</th>
              <th>Category</th>
              <th>Date</th>
              <th>Type</th>
              <th>Amount</th>
              <th>Action</th>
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
const searchInput = document.querySelector('#search-transactions');
const typeFilter = document.querySelector('#filter-type');
const categoryFilter = document.querySelector('#filter-category');
const monthInput = document.querySelector("#selected-month");
const chartView = document.querySelector("#chart-view");

addButton.addEventListener("click", function() {
  editingTransactionId = null; // Reset the editing transaction ID when adding a new transaction
  transactionForm.reset(); // Reset the form when adding a new transaction
  formSection.hidden = false;
});

cancelButton.addEventListener("click", function() {
  formSection.hidden = true;
  transactionForm.reset(); // Reset the form when canceling
  editingTransactionId = null; // Reset the editing transaction ID when canceling
});

searchInput.addEventListener("input", function() {
  renderDashboard(); // Re-render the dashboard to apply the search filter
});

typeFilter.addEventListener("change", function() {
  renderDashboard(); // Re-render the dashboard to apply the type filter
});

categoryFilter.addEventListener("change", function() {
  renderDashboard(); // Re-render the dashboard to apply the category filter
});

// Automatically displays current month
const today = new Date(); //object representing current date ad time

const currentMonth = `${today.getFullYear()}-${String( //gets the year
  today.getMonth() + 1 //get the month but counts from 0 so +1
).padStart(2, "0")}`; // ensure months have 2 digits, e.g 01

monthInput.value = currentMonth;

monthInput.addEventListener("change", () => {
  renderDashboard();
});

chartView.addEventListener("change", () => {
  renderDashboard();
});

const transactionForm = document.querySelector('#transaction-form');

transactionForm.addEventListener("submit", function(event) {
  event.preventDefault();

  const description = document.querySelector('#description').value;
  const amount = Number(document.querySelector("#amount").value);
  const type = document.querySelector("#type").value;
  const category = document.querySelector("#category").value;
  const date = document.querySelector("#date").value;

  // Validate input
  if (!description.trim()) {
    alert("Please enter a transaction description.");
    return;
  }

  if (!Number.isFinite(amount) || amount <= 0) {
    alert("Please enter a valid positive amount.");
    return;
  }

  if (!date) {
    alert("Please select a date for the transaction.");
    return;
  }

  if (editingTransactionId === null) {
    // Add a new transaction
    const newTransaction = {
      id: Date.now(),
      description,
      amount,
      type,
      category,
      date
    };

    transactions.push(newTransaction);

  } else {
    // Update an existing transaction
    const transactionToUpdate = transactions.find(
      transaction => transaction.id === editingTransactionId
    );

    transactionToUpdate.description = description;
    transactionToUpdate.amount = amount;
    transactionToUpdate.type = type;
    transactionToUpdate.category = category;
    transactionToUpdate.date = date;
  }
  saveTransactions(); // Save transactions to localStorage

  renderDashboard();

  transactionForm.reset();
  editingTransactionId = null;
  formSection.hidden = true;
});

function renderDashboard() {
  // monthly expenditure calculations for selected month.
  const selectedMonth = monthInput.value;

  const monthlyTransactions = transactions.filter(transaction =>
    transaction.date.startsWith(selectedMonth)
  );

  const monthlyIncome = monthlyTransactions
    .filter(transaction => transaction.type === "income")
    .reduce((total, transaction) => total + transaction.amount, 0);

  const monthlyExpense = monthlyTransactions
    .filter(transaction => transaction.type === "expense")
    .reduce((total, transaction) => total + transaction.amount, 0);

  const monthlySavings = monthlyIncome - monthlyExpense;

  // Bug with the mathematics in edit
  const totalIncome = transactions
    .filter(transaction => transaction.type === "income")
    .reduce((total, transaction) => total + transaction.amount, 0);  

  const totalExpenses = transactions
    .filter(transaction => transaction.type === "expense")
    .reduce((total, transaction) => total + transaction.amount, 0);

  const balance = totalIncome - totalExpenses;

  const monthlyTransactionCount = monthlyTransactions.length;

  const chartTransactions = 
    chartView.value === "monthly" 
      ? monthlyTransactions : transactions;

  // Chart calculations for expense and Income
  const chartIncome = chartTransactions
    .filter(transaction => transaction.type === "income")
    .reduce((total, transaction) => total + transaction.amount, 0);

  const chartExpenses = chartTransactions
    .filter(transaction => transaction.type === "expense")
    .reduce((total, transaction) => total + transaction.amount, 0);

  const chartData = {
    labels: ["Income", "Expenses"],
    datasets: [{
      label: "Amount (R)",
      data: [chartIncome, chartExpenses],
      backgroundColor: ["#16a34a", "#dc2626"],
      borderColor: ["#16a34a", "#dc2626"],
      borderWidth: 1
    }]
  };

  if (incomeExpenseChart === null) {
    const chartCanvas = document.querySelector("#income-expense-chart");

    incomeExpenseChart = new Chart(chartCanvas, {
      type: "bar",
      data: chartData,
      options: {
        responsive: true,
        maintainAspectRatio: false,
      }
    });
  } else {
    incomeExpenseChart.data = chartData;
    incomeExpenseChart.update();
  }

  // ####### Review...
  const expensesByCategory = chartTransactions
    .filter(transaction => transaction.type === "expense")
    .reduce((totals, transaction) => {
      if (!totals[transaction.category]) {
        totals[transaction.category] = 0;
      }
      totals[transaction.category] += transaction.amount;
      return totals;
    }, {});

  const categoryData = {
    labels: Object.keys(expensesByCategory),
    datasets: [{
      label: "Expenses (R)",
      data: Object.values(expensesByCategory),
      backgroundColor: [
        "#16a34a",
        "#2563eb",
        "#f59e0b",
        "#9333ea",
        "#dc2626",
        "#0891b2"
      ]
    }]
  };

  if (categoryChart === null) {
    const categoryCanvas = document.querySelector("#category-chart");

    categoryChart = new Chart(categoryCanvas, {
      type: "doughnut",
      data: categoryData,
      options: {
        responsive: true,
        maintainAspectRatio: false
      }
    });
  } else {
    categoryChart.data = categoryData;
    categoryChart.update()
  }

  const formatCurrency = amount =>
    new Intl.NumberFormat("en-ZA", {
      style: "currency",
      currency: "ZAR"
    }).format(amount);

  // Update summary cards
  document.querySelector("#balance").textContent = formatCurrency(balance);
  document.querySelector("#total-income").textContent = formatCurrency(totalIncome);
  document.querySelector("#total-expenses").textContent = formatCurrency(totalExpenses);

  document.querySelector("#monthly-income").textContent = formatCurrency(monthlyIncome);
  document.querySelector("#monthly-expenses").textContent = formatCurrency(monthlyExpense);
  document.querySelector("#monthly-savings").textContent = formatCurrency(monthlySavings);
  document.querySelector("#monthly-transaction-count").textContent = monthlyTransactionCount;

  // Update transaction count
  document.querySelector("#transaction-count").textContent =
    `${transactions.length} transactions`;

  // Filter transactions based on search input
  const searchTerm = searchInput.value.toLowerCase();

  const selectedType = typeFilter.value;
  const selectedCategory = categoryFilter.value;

  const filteredTransactions = transactions.filter(transaction => {

    const matchesSearch =
      transaction.description.toLowerCase().includes(searchTerm) ||
      transaction.category.toLowerCase().includes(searchTerm) ||
      transaction.date.toLowerCase().includes(searchTerm) ||
      transaction.type.toLowerCase().includes(searchTerm);

      const matchesType = selectedType === "all" ||
        transaction.type === selectedType;

      const matchesCategory = selectedCategory === "all" ||
        transaction.category === selectedCategory;

      return matchesSearch && matchesType && matchesCategory;
  });

  const categories = [...new Set(
    transactions.map(transaction => transaction.category)
  )];

  const categoryOptions = categories.map(category => `
    <option value="${category}">${category}</option>
    `).join("");

  categoryFilter.innerHTML = `
    <option value="all">All Categories</option>
    ${categoryOptions}
  `;

  // Generate transaction rows
  const transactionRows = filteredTransactions.map(transaction => `
      <tr>
        <td>${escapeHTML(transaction.description)}</td>
        <td>${escapeHTML(transaction.category)}</td>
        <td>${transaction.date}</td>
        <td>
          <span class="type-badge ${transaction.type}">
            ${transaction.type}
          </span>
        </td>
        <td class="${transaction.type}">
          ${transaction.type === "income" ? "+" : "-"}${formatCurrency(transaction.amount)}
        </td>
        <td>
          <button class="edit-btn" data-id="${transaction.id}">
            Edit
          </button>

          <button class="delete-btn" data-id="${transaction.id}">
            Delete
          </button>
        </td>
      </tr>
    `).join("");
  document.querySelector("#transaction-list").innerHTML = transactionRows;

  document.querySelectorAll(".edit-btn").forEach(button => {
    button.addEventListener("click", function() {
      const transactionId = Number(button.dataset.id);

      const transactionToEdit = transactions
        .find(transaction => transaction.id === transactionId);

      editingTransactionId = transactionId; // Set the editing transaction ID

      document.querySelector('#description').value = transactionToEdit.description;
      document.querySelector('#amount').value = transactionToEdit.amount;
      document.querySelector('#type').value = transactionToEdit.type;
      document.querySelector('#category').value = transactionToEdit.category;
      document.querySelector('#date').value = transactionToEdit.date;

      formSection.hidden = false; // Show the form for editing
    });
  });

  document.querySelectorAll(".delete-btn").forEach(button => {
    button.addEventListener("click", function() {
      const transactionId = Number(button.dataset.id);

      const updatedTransactions = transactions.filter(
        transaction => transaction.id !== transactionId
      );

      transactions.splice(0, transactions.length, ...updatedTransactions);

      saveTransactions(); // Save transactions to localStorage
      renderDashboard();
    });
  });
}

function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, character => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#039;"
  }[character]));
}

renderDashboard();
