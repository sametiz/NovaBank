
const account = {
    accountNumber: "PL123456789",
    owner: "Samet",
    currency: "PLN",
    balance: 12450,
    accountType: "Current Account"
};

const transactions = [
    {
        id: 1,
        type: "Salary",
        amount: 5000,
        date: "2026-11-20"
    },
    {
        id: 2,
        type: "Shopping",
        amount: -250,
        date: "2026-11-21"
    }
];

const balanceElement = document.getElementById("balance");
const depositBtn = document.getElementById("depositBtn");
const withdrawBtn = document.getElementById("withdrawBtn");
const transactionList = document.getElementById("transactionList");

function updateBalance() {
    balanceElement.textContent =
        account.balance.toLocaleString("en-US") + " " + account.currency;
}

function displayTransactions() {
    transactionList.innerHTML = "";

    transactions.forEach(function(transaction) {
        const li = document.createElement("li");

        const sign = transaction.amount > 0 ? "+" : "";

        li.textContent =
            transaction.type + ": " +
            sign + transaction.amount.toLocaleString("en-US") +
            " " + account.currency;

        transactionList.prepend(li);
    });
}

function addTransaction(type, amount) {
    const transaction = {
        id: transactions.length + 1,
        type: type,
        amount: amount,
        date: new Date().toISOString().slice(0, 10)
    };

    transactions.push(transaction);
    displayTransactions();
}

depositBtn.addEventListener("click", function() {
    const input = prompt("Enter deposit amount:");
    if (input === null) return;

    const amount = Number(input);

    if (amount > 0 && Number.isFinite(amount)) {
        account.balance += amount;
        updateBalance();
        addTransaction("Deposit", amount);
    } else {
        alert("Please enter a valid amount.");
    }
});

withdrawBtn.addEventListener("click", function() {
    const input = prompt("Enter withdrawal amount:");
    if (input === null) return;

    const amount = Number(input);

    if (amount > 0 && Number.isFinite(amount) && amount <= account.balance) {
        account.balance -= amount;
        updateBalance();
        addTransaction("Withdrawal", -amount);
    } else {
        alert("Invalid amount or insufficient balance.");
    }
});

updateBalance();
displayTransactions();
