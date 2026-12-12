
import { useEffect, useState } from "react";
import { ArrowDownLeft, ArrowUpRight } from "lucide-react";
import API from "../services/api";

function Transactions() {
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchTransactions = async () => {
      try {
        const response = await API.get("/transactions");
        const result = response.data;

        const records = Array.isArray(result)
          ? result
          : result.transactions || [];

        setTransactions(records);
      } catch (err) {
        setError(err.response?.data?.message || "Unable to load transactions.");
      } finally {
        setLoading(false);
      }
    };

    fetchTransactions();
  }, []);

  return (
    <div className="module-page">
      <div className="module-heading">
        <h1>Transactions</h1>
        <p>Your recent income and expense records.</p>
      </div>

      {loading && <p>Loading transactions...</p>}
      {error && <p className="status-message">{error}</p>}

      {!loading && !error && transactions.length === 0 && (
        <div className="empty-state">
          <h3>No transactions yet</h3>
          <p>Your income and expenses will appear here.</p>
        </div>
      )}

      {!loading && transactions.length > 0 && (
        <div className="transaction-list">
          {transactions.map((item, index) => {
            const type = String(
              item.type || item.transactionType || item.source || ""
            ).toLowerCase();

            const isIncome = type.includes("income");

            return (
              <div
                className="transaction-item"
                key={item._id || item.id || index}
              >
                <div className={`transaction-icon ${isIncome ? "income" : "expense"}`}>
                  {isIncome ? <ArrowDownLeft /> : <ArrowUpRight />}
                </div>

                <div className="transaction-info">
                  <h3>{item.category || "Uncategorized"}</h3>
                  <p>{item.description || type || "Transaction"}</p>
                  <span>
                    {item.date
                      ? new Date(item.date).toLocaleDateString("en-IN")
                      : "Date unavailable"}
                  </span>
                </div>

                <strong className={isIncome ? "income-text" : "expense-text"}>
                  {isIncome ? "+" : "-"}₹
                  {Number(item.amount || 0).toLocaleString("en-IN")}
                </strong>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

export default Transactions;
