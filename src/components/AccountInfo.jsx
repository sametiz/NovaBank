function AccountInfo({ account }) {
    return (
        <section>
            <h2>Account Information</h2>

            <p>Owner: {account.owner}</p>
            <p>Account Number: {account.accountNumber}</p>
            <p>Account Type: {account.accountType}</p>
        </section>
    );
}

export default AccountInfo;