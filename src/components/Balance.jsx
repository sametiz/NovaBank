
function Balance({
    account,
    amount,
    setAmount,
    message,
    processTransaction
}) {
    return (
        <section>
            <h2>Account Balance</h2>

            <p id="balance">
                {account.balance.toFixed(2)} {account.currency}
            </p>

            <input
                id="amountInput"
                type="number"
                placeholder="Enter amount (PLN)"
                value={amount}
                onChange={event => setAmount(event.target.value)}
            />

            <button
                id="depositBtn"
                onClick={() => processTransaction("Deposit")}
            >
                Deposit
            </button>

            <button
                id="withdrawBtn"
                onClick={() => processTransaction("Withdrawal")}
            >
                Withdraw
            </button>

            <p id="message">{message}</p>

        </section>
    );
}

export default Balance;
