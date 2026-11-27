
import { useState, useEffect } from "react";
import "./App.css";

import Header from "./components/Header.jsx";
import AccountInfo from "./components/AccountInfo.jsx";
import Balance from "./components/Balance.jsx";
import Transactions from "./components/Transactions.jsx";

function App() {

    const [state, setState] = useState(null);
    const [error, setError] = useState("");
    const [amount, setAmount] = useState("");
    const [message, setMessage] = useState("");

    useEffect(() => {

        async function loadData() {
            try {
                const response = await fetch("/bankData.json");

                if (!response.ok) {
                    throw new Error("Failed to load data.");
                }

                const data = await response.json();

                setState(data);

            } catch (error) {
                setError(error.message);
            }
        }

        loadData();

    }, []);

    function updateState(type, amount) {

        if (type === "Withdrawal") {
            amount = -amount;
        }

        setState(prevState => ({
            account: {
                ...prevState.account,
                balance: prevState.account.balance + amount
            },

            transactions: [
                ...prevState.transactions,
                {
                    id: prevState.transactions.length + 1,
                    type: type,
                    amount: amount,
                    date: new Date().toISOString().slice(0, 10)
                }
            ]
        }));
    }

    function processTransaction(type) {

        const value = Number(amount);

        if (!Number.isFinite(value) || value <= 0) {
            setMessage("Please enter a valid amount.");
            return;
        }

        if (type === "Withdrawal" && value > state.account.balance) {
            setMessage("Insufficient balance.");
            return;
        }

        updateState(type, value);

        setMessage(type + " successful.");
        setAmount("");
    }

    if (error) {
        return <p>{error}</p>;
    }

    if (state === null) {
        return <p>Loading...</p>;
    }

    return (
        <>
            <Header />

            <main>
                <AccountInfo account={state.account} />

                <Balance
                    account={state.account}
                    amount={amount}
                    setAmount={setAmount}
                    message={message}
                    processTransaction={processTransaction}
                />

                <Transactions
                    transactions={state.transactions}
                    currency={state.account.currency}
                />
            </main>
        </>
    );
}

export default App;
