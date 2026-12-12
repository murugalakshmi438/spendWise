
import { useEffect, useState } from "react";
import {
  ResponsiveContainer,
  PieChart,
  Pie,
  Tooltip,
  Legend,
  Cell,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid
} from "recharts";
import API from "../services/api";

function Analytics() {
  const [analytics, setAnalytics] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchAnalytics = async () => {
      try {
        const response = await API.get("/analytics");
        setAnalytics(response.data);
      } catch (err) {
        setError(err.response?.data?.message || "Unable to load analytics.");
      }
    };

    fetchAnalytics();
  }, []);

  if (error) {
    return <p className="status-message">{error}</p>;
  }

  if (!analytics) {
    return <p>Loading analytics...</p>;
  }

  const categoryData = analytics.expenseByCategory || [];
  const comparison = analytics.incomeVsExpense || {};

  const comparisonData = [
    { name: "Income", amount: comparison.income || 0 },
    { name: "Expenses", amount: comparison.expense || 0 }
  ];

  return (
    <div className="module-page">
      <div className="module-heading">
        <h1>Analytics</h1>
        <p>Understand your financial activity.</p>
      </div>

      <div className="analytics-grid">
        <div className="chart-card">
          <h3>Expenses by Category</h3>

          {categoryData.length === 0 ? (
            <p>No expense data available yet.</p>
          ) : (
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={categoryData}
                  dataKey="amount"
                  nameKey="category"
                  outerRadius={100}
                  label
                >
                  {categoryData.map((item, index) => (
                    <Cell key={item.category || index} />
                  ))}
                </Pie>
                <Tooltip />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          )}
        </div>

        <div className="chart-card">
          <h3>Income vs Expenses</h3>

          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={comparisonData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="amount" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}

export default Analytics;
