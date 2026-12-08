
import { useEffect, useState } from "react";
import axios from "axios";
import { Wallet, TrendingUp, Receipt } from "lucide-react";
import ExpenseForm from "./ExpenseForm";
import ExpenseList from "./ExpenseList";
import {
  PieChart, Pie, Cell, Tooltip, ResponsiveContainer,
  BarChart, Bar, XAxis, YAxis, CartesianGrid
} from "recharts";
import MLInsights from "./MLInsights";
import MonthlyPrediction from "./MonthlyPrediction";

const API = "http://localhost:8080/api/expenses";
const COLORS = ["#6366f1", "#14b8a6", "#f59e0b", "#ec4899", "#8b5cf6"];

function Dashboard() {
  const [expenses, setExpenses] = useState([]);

  useEffect(() => {
    fetchExpenses();
  }, []);
  const currentMonth = new Date().toISOString().slice(0, 7);

const monthlyExpenses = expenses.filter(
  item => item.expenseDate?.startsWith(currentMonth)
);

const monthlyTotal = monthlyExpenses.reduce(
  (sum, item) => sum + Number(item.amount), 0
);
  const total = expenses.reduce((sum, item) => sum + item.amount, 0);

const categoryData = Object.values(
  monthlyExpenses.reduce((result, item) => {
    result[item.category] ??= {
      name: item.category,
      value: 0
    };
    

    result[item.category].value += Number(item.amount);
    return result;
  }, {})
);
const monthlyTrend = Object.values(
  expenses.reduce((result, item) => {
    const month = item.expenseDate.slice(0, 7);

    result[month] ??= { month, total: 0 };
    result[month].total += Number(item.amount);

    return result;
  }, {})
).sort((a, b) => a.month.localeCompare(b.month));
  const fetchExpenses = () => {
    axios.get(API)
        .then(response => setExpenses(response.data))
        .catch(error => console.error("API error:", error));
    };

  return (
    <div className="dashboard">
      <header>
        <h1>Smart Expense Analyzer</h1>
        <p>Track your spending. Understand your money.</p>
      </header>
      <ExpenseForm onExpenseAdded={fetchExpenses} />
      <ExpenseList
        expenses={expenses}
        onRefresh={fetchExpenses}
      />
      <div className="stats">
        <div className="stat-card">
          <Wallet />
          <h3>Total Expenses</h3>
          <h2>₹{total.toFixed(2)}</h2>
        </div>

        <div className="stat-card">
          <Receipt />
          <h3>Transactions</h3>
          <h2>{expenses.length}</h2>
        </div>

        <div className="stat-card">
          <TrendingUp />
          <h3>Average Expense</h3>
          <h2>₹{expenses.length ? (total / expenses.length).toFixed(2) : "0.00"}</h2>
        </div>
      </div>
      <div className="stat-card">
        <h3>This Month's Spending</h3>
        <h2>₹{monthlyTotal.toFixed(2)}</h2>
      </div>

      <div className="chart-card">
        <h2>Category-wise Spending</h2>
        <ResponsiveContainer width="100%" height={300}>
          <PieChart>
            <Pie data={categoryData} dataKey="value" nameKey="name"
              cx="50%" cy="50%" outerRadius={100} label>
              {categoryData.map((entry, index) => (
                <Cell key={entry.name} fill={COLORS[index % COLORS.length]} />
              ))}
            </Pie>
            <Tooltip formatter={(value) => `₹${value}`} />
          </PieChart>
        </ResponsiveContainer>
      </div>
      <div className="chart-card">
        <h2>Monthly Spending Trend</h2>

        <ResponsiveContainer width="100%" height={300}>
            <BarChart data={monthlyTrend}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="month" />
            <YAxis />
            <Tooltip />
            <Bar dataKey="total" fill="#6366f1" />
            </BarChart>
        </ResponsiveContainer>
        <MLInsights />
        <MonthlyPrediction />
    </div>
    </div>
  );
}

export default Dashboard;
