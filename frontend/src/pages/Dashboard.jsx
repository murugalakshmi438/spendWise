
import { useEffect, useState } from "react";
import {
  Wallet,
  TrendingUp,
  TrendingDown,
  LogOut,
  LayoutDashboard
} from "lucide-react";
import API from "../services/api";

function Dashboard({ onLogout }) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchDashboard = async () => {
      try {
        const response = await API.get("/dashboard");
        setData(response.data);
      } catch (err) {
        setError(err.response?.data?.message || "Unable to load dashboard.");
      } finally {
        setLoading(false);
      }
    };

    fetchDashboard();
  }, []);

  const cards = [
    {
      title: "Total Income",
      amount: data?.totalIncome,
      icon: TrendingUp,
      color: "income"
    },
    {
      title: "Total Expenses",
      amount: data?.totalExpense,
      icon: TrendingDown,
      color: "expense"
    },
    {
      title: "Available Balance",
      amount: data?.balance,
      icon: Wallet,
      color: "balance"
    }
  ];

  return (
    <div className="dashboard-page">
      <header className="dashboard-header">
        <div className="dashboard-brand">
          <Wallet size={25} />
          <h2>SpendWise</h2>
        </div>

        <button className="logout-button" onClick={onLogout}>
          <LogOut size={17} /> Logout
        </button>
      </header>

      <main className="dashboard-content">
        <div className="dashboard-heading">
          <div>
            <span className="form-label">OVERVIEW</span>
            <h1>Dashboard</h1>
            <p>Here's your financial summary.</p>
          </div>
          <LayoutDashboard size={30} />
        </div>

        {loading && <p>Loading your dashboard...</p>}
        {error && <p className="status-message">{error}</p>}

        {data && (
          <>
            <div className="summary-grid">
              {cards.map((card) => {
                const Icon = card.icon;

                return (
                  <div className="summary-card" key={card.title}>
                    <div className={`summary-icon ${card.color}`}>
                      <Icon size={22} />
                    </div>
                    <p>{card.title}</p>
                    <h2>
                      ₹{Number(card.amount || 0).toLocaleString("en-IN")}
                    </h2>
                  </div>
                );
              })}
            </div>

            <div className="dashboard-details">
              <div className="detail-card">
                <h3>Income Records</h3>
                <p>{data.incomeCount ?? 0}</p>
              </div>

              <div className="detail-card">
                <h3>Expense Records</h3>
                <p>{data.expenseCount ?? 0}</p>
              </div>
            </div>
          </>
        )}
      </main>
    </div>
  );
}

export default Dashboard;
