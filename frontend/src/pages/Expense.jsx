
import { useState } from "react";
import { PlusCircle } from "lucide-react";
import API from "../services/api";

function Expense({ onSuccess }) {
  const [formData, setFormData] = useState({
    amount: "",
    category: "",
    description: "",
    date: new Date().toISOString().split("T")[0]
  });

  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage("");

    try {
      await API.post("/expense", {
        ...formData,
        amount: Number(formData.amount)
      });

      setMessage("Expense added successfully!");
      setFormData({
        amount: "",
        category: "",
        description: "",
        date: new Date().toISOString().split("T")[0]
      });

      if (onSuccess) onSuccess();
    } catch (error) {
      setMessage(error.response?.data?.message || "Unable to add expense.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="form-page">
      <div className="form-panel">
        <div className="form-title">
          <PlusCircle size={25} />
          <h2>Add Expense</h2>
        </div>

        <p>Record money spent from your account.</p>

        <form onSubmit={handleSubmit}>
          <div className="input-group">
            <label>Amount (₹)</label>
            <input
              type="number"
              name="amount"
              min="0.01"
              step="0.01"
              placeholder="Enter amount"
              value={formData.amount}
              onChange={handleChange}
              required
            />
          </div>

          <div className="input-group">
            <label>Category</label>
            <input
              type="text"
              name="category"
              placeholder="e.g. Food, Travel, Shopping"
              value={formData.category}
              onChange={handleChange}
              required
            />
          </div>

          <div className="input-group">
            <label>Description</label>
            <input
              type="text"
              name="description"
              placeholder="Optional description"
              value={formData.description}
              onChange={handleChange}
            />
          </div>

          <div className="input-group">
            <label>Date</label>
            <input
              type="date"
              name="date"
              value={formData.date}
              onChange={handleChange}
              required
            />
          </div>

          {message && <p className="status-message">{message}</p>}

          <button className="submit-button" type="submit" disabled={loading}>
            {loading ? "Saving..." : "Add Expense"}
          </button>
        </form>
      </div>
    </div>
  );
}

export default Expense;
