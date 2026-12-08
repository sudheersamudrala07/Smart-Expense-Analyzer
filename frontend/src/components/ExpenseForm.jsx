
import { useState } from "react";
import axios from "axios";

const API = "http://localhost:8080/api/expenses";

function ExpenseForm({ onExpenseAdded }) {
  const [form, setForm] = useState({
    title: "",
    amount: "",
    category: "Food",
    expenseDate: new Date().toISOString().slice(0, 10),
    description: ""
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await axios.post(API, {
        ...form,
        amount: Number(form.amount)
      });

      alert("Expense added successfully!");

      setForm({
        title: "",
        amount: "",
        category: "Food",
        expenseDate: new Date().toISOString().slice(0, 10),
        description: ""
      });

      onExpenseAdded();
    } catch (error) {
      console.error(error);
      alert("Unable to add expense.");
    }
  };

  return (
    <div className="form-card">
      <h2>Add New Expense</h2>

      <form onSubmit={handleSubmit}>
        <input
          name="title"
          placeholder="Expense title"
          value={form.title}
          onChange={handleChange}
          required
        />

        <input
          name="amount"
          type="number"
          min="0.01"
          step="0.01"
          placeholder="Amount (₹)"
          value={form.amount}
          onChange={handleChange}
          required
        />

        <select name="category" value={form.category} onChange={handleChange}>
          <option>Food</option>
          <option>Transport</option>
          <option>Education</option>
          <option>Shopping</option>
          <option>Entertainment</option>
          <option>Health</option>
          <option>Other</option>
        </select>

        <input
          type="date"
          name="expenseDate"
          value={form.expenseDate}
          onChange={handleChange}
          required
        />

        <textarea
          name="description"
          placeholder="Description"
          value={form.description}
          onChange={handleChange}
        />

        <button type="submit">Add Expense</button>
      </form>
    </div>
  );
}

export default ExpenseForm;
