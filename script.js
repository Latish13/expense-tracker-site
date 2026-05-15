// Variales
const form = document.getElementById("transaction-form");
const text = document.getElementById("text");
const amount = document.getElementById("amount");
const type = document.getElementById("type");
const balance = document.getElementById("balance");
const income = document.getElementById("income");
const expense = document.getElementById("expense");
const transactionList = document.getElementById("transaction-list");
let transactions = JSON.parse(localStorage.getItem("transactions")) || [];

// Update UI Function
function updateUI(){
    transactionList.innerHTML = "";
    let incomeAmount  = 0;
    let expenseAmount = 0;
    transactions.forEach((transaction, index) => {
        const li = document.createElement("li");
        li.innerHTML = `
        ${transaction.text} - ₹${transaction.amount}
        <button class="delete-btn" onclick="deleteTransaction(${index})">X</button>
        `;
        transactionList.appendChild(li);
        if(transaction.type === "income"){
            incomeAmount += transaction.amount;
        }
        else{
            expenseAmount += transaction.amount;
        }
    });
    income.innerText = `₹${incomeAmount}`;
    expense.innerText = `₹${expenseAmount}`;
    balance.innerText = `₹${incomeAmount - expenseAmount}`;
    localStorage.setItem("transactions", JSON.stringify(transactions));
    updateChart(incomeAmount, expenseAmount);
}

// Adding Interaction To Form
form.addEventListener("submit", (e) => {
    e.preventDefault();
    const transaction = {
        text:text.value,
        amount:+amount.value,
        type:type.value
    };
    transactions.push(transaction);
    text.value = "";
    amount.value = "";
    updateUI();
});

// Delete Transaction Function
function deleteTransaction(index){
    transactions.splice(index, 1);
    updateUI();
}

// Update Chart Function
let chart;
function updateChart(incomeData, expenseData){
    const ctx = document.getElementById("expenseChart");
    if(chart){
        chart.destroy();
    }
    chart = new Chart(ctx, {
        type: "doughnut",
        data: {
            labels: ["Income", "Expense"],
            datasets: [{
                data: [incomeData, expenseData],
                backgroundColor: ["#22c55e", "#ef4444"]
            }]
        }
    });
}

// Calling Main Function
updateUI();