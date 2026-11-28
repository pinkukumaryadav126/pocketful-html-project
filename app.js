// Student Budget Buddy
// This JavaScript updates the budget and the expense list.

// The website starts with a sample budget and a few sample expenses.
let monthlyBudget = 12000;
let expenses = [
  { name: "Lunch at the campus cafe", amount: 180, category: "Food" },
  { name: "Metro recharge", amount: 250, category: "Travel" },
  { name: "Notebook and highlighters", amount: 320, category: "Study" },
  { name: "Movie night", amount: 220, category: "Fun" },
  { name: "Iced coffee", amount: 140, category: "Food" }
];

// Get the HTML elements that we need to change.
let expenseForm = document.getElementById("expenseForm");
let expenseName = document.getElementById("expenseName");
let expenseAmount = document.getElementById("expenseAmount");
let expenseCategory = document.getElementById("expenseCategory");
let expenseList = document.getElementById("expenseList");
let categoryFilter = document.getElementById("categoryFilter");

// Turn a number into rupees, for example 1200 becomes ₹1,200.
function showMoney(amount) {
  return "₹" + amount.toLocaleString("en-IN");
}

// Add expense totals together.
function getTotalSpent() {
  let total = 0;

  for (let i = 0; i < expenses.length; i++) {
    total = total + Number(expenses[i].amount);
  }

  return total;
}

// Draw the expense names and amounts on the page.
function showExpenses() {
  let selectedCategory = categoryFilter.value;
  expenseList.innerHTML = "";
  let numberShown = 0;

  for (let i = expenses.length - 1; i >= 0; i--) {
    let expense = expenses[i];

    if (selectedCategory === "All" || expense.category === selectedCategory) {
      let listItem = document.createElement("li");
      let expenseInfo = document.createElement("div");
      expenseInfo.className = "expense-info";

      let name = document.createElement("strong");
      name.textContent = expense.name;

      let category = document.createElement("span");
      category.textContent = expense.category;

      expenseInfo.appendChild(name);
      expenseInfo.appendChild(category);

      let rightSide = document.createElement("div");
      rightSide.className = "expense-right";

      let amount = document.createElement("b");
      amount.textContent = "− " + showMoney(expense.amount);

      let deleteButton = document.createElement("button");
      deleteButton.textContent = "Delete";
      deleteButton.className = "delete-button";
      deleteButton.setAttribute("aria-label", "Delete " + expense.name);

      // Remove this expense when its Delete button is clicked.
      deleteButton.addEventListener("click", function () {
        expenses.splice(i, 1);
        updatePage();
      });

      rightSide.appendChild(amount);
      rightSide.appendChild(deleteButton);
      listItem.appendChild(expenseInfo);
      listItem.appendChild(rightSide);
      expenseList.appendChild(listItem);
      numberShown = numberShown + 1;
    }
  }

  if (numberShown === 0) {
    document.getElementById("emptyMessage").style.display = "block";
  } else {
    document.getElementById("emptyMessage").style.display = "none";
  }
}

// Update the budget numbers and category totals.
function updatePage() {
  let totalSpent = getTotalSpent();
  let moneyLeft = monthlyBudget - totalSpent;
  let percentSpent = 0;

  if (monthlyBudget > 0) {
    percentSpent = (totalSpent / monthlyBudget) * 100;
  }

  document.getElementById("monthlyBudget").textContent = showMoney(monthlyBudget);
  document.getElementById("totalSpent").textContent = showMoney(totalSpent);
  document.getElementById("remainingMoney").textContent = showMoney(moneyLeft);
  document.getElementById("progressSpent").textContent = showMoney(totalSpent);
  document.getElementById("progressLeft").textContent = showMoney(Math.max(moneyLeft, 0));
  document.getElementById("spentPercent").textContent = Math.round(percentSpent) + "% of your budget";

  if (moneyLeft < 0) {
    document.getElementById("remainingMessage").textContent = "You went over your budget";
    document.getElementById("progressMessage").textContent = "You are over your plan. You can adjust your budget.";
  } else {
    document.getElementById("remainingMessage").textContent = "You're right on track";
    document.getElementById("progressMessage").textContent = "Every little choice adds up.";
  }

  // The progress bar stops at 100 percent.
  if (percentSpent > 100) {
    percentSpent = 100;
  }
  document.getElementById("progressBar").style.width = percentSpent + "%";

  // Count how much money was spent in each category.
  let categories = ["Food", "Travel", "Study", "Shopping", "Fun", "Other"];
  let categoryList = document.getElementById("categoryList");
  categoryList.innerHTML = "";

  for (let i = 0; i < categories.length; i++) {
    let categoryTotal = 0;

    for (let j = 0; j < expenses.length; j++) {
      if (expenses[j].category === categories[i]) {
        categoryTotal = categoryTotal + Number(expenses[j].amount);
      }
    }

    if (categoryTotal > 0) {
      let item = document.createElement("li");
      let categoryName = document.createElement("span");
      categoryName.textContent = categories[i];
      let categoryAmount = document.createElement("b");
      categoryAmount.textContent = showMoney(categoryTotal);
      item.appendChild(categoryName);
      item.appendChild(categoryAmount);
      categoryList.appendChild(item);
    }
  }

  showExpenses();
}

// Add a new expense when the form is submitted.
expenseForm.addEventListener("submit", function (event) {
  event.preventDefault();

  let newExpense = {
    name: expenseName.value.trim(),
    amount: Number(expenseAmount.value),
    category: expenseCategory.value
  };

  if (newExpense.name === "" || newExpense.amount <= 0) {
    alert("Please enter an expense name and amount.");
    return;
  }

  expenses.push(newExpense);
  expenseForm.reset();
  updatePage();
});

// Ask for a new monthly budget.
document.getElementById("changeBudgetButton").addEventListener("click", function () {
  let newBudget = prompt("Enter your monthly budget:", monthlyBudget);

  if (newBudget !== null && Number(newBudget) > 0) {
    monthlyBudget = Number(newBudget);
    updatePage();
  }
});

// Show only expenses from the selected category.
categoryFilter.addEventListener("change", showExpenses);

// Remove all expenses from the list.
document.getElementById("clearButton").addEventListener("click", function () {
  expenses = [];
  updatePage();
});

// Show the starting information as soon as the page opens.
updatePage();