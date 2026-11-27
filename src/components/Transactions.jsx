function Transactions({ transactions, currency }) {
    return (
        <section id="transactions">
            <h2>Recent Transactions</h2>

            <ul id="transactionList">
                {[...transactions].reverse().map(transaction => (
                    <li key={transaction.id}>
                        {transaction.type}: {transaction.amount > 0 ? "+" : ""}
                        {transaction.amount.toFixed(2)} {currency}
                    </li>
                ))}
            </ul>
        </section>
    );
}

export default Transactions;