
import { useState } from "react";
import { PlusCircle } from "lucide-react";
import API from "../services/api";

function Income({ onSuccess }) {
  const [formData, setFormData] = useState({
    amount: "",
    category: "",
    description: "",
    date: new Date().toISOString().split("T")[0]
  });

  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage("");

    try {
      await API.post("/income", {
        ...formData,
        amount: Number(formData.amount)
      });

      setMessage("Income added successfully!");

      setFormData({
        amount: "",
        category: "",
        description: "",
        date: new Date().toISOString().split("T")[0]
      });

      if (onSuccess) onSuccess();
    } catch (error) {
      setMessage(
        error.response?.data?.message || "Unable to add income."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="form-page">
      <div className="form-panel">
        <div className="form-title">
          <PlusCircle size={25} />
          <h2>Add Income</h2>
        </div>

        <p>Record money received into your account.</p>

        <form onSubmit={handleSubmit}>
          <div className="input-group">
            <label>Amount (₹)</label>
            <input
              type="number"
              name="amount"
              min="0.01"
              step="0.01"
              value={formData.amount}
              onChange={handleChange}
              placeholder="Enter amount"
              required
            />
          </div>

          <div className="input-group">
            <label>Category</label>
            <input
              type="text"
              name="category"
              value={formData.category}
              onChange={handleChange}
              placeholder="e.g. Salary, Business"
              required
            />
          </div>

          <div className="input-group">
            <label>Description</label>
            <input
              type="text"
              name="description"
              value={formData.description}
              onChange={handleChange}
              placeholder="Optional description"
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

          <button
            className="submit-button"
            type="submit"
            disabled={loading}
          >
            {loading ? "Saving..." : "Add Income"}
          </button>
        </form>
      </div>
    </div>
  );
}

export default Income;
