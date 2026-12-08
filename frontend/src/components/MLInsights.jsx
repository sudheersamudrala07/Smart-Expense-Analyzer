
import { useState } from "react";
import axios from "axios";

const EXPENSE_API = "http://localhost:8080/api/expenses";
const ML_API = "http://127.0.0.1:8000/detect";

function MLInsights() {
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const analyzeExpenses = async () => {
    setLoading(true);
    setError("");
    setResults([]);

    try {
      const response = await axios.get(EXPENSE_API);

      const expenses = response.data.map(item => ({
        title: item.title,
        amount: Number(item.amount),
        category: item.category
      }));

      const mlResponse = await axios.post(ML_API, expenses);

      setResults(mlResponse.data);
    } catch (err) {
      console.error("ML ERROR:", err);

      const message = err.response
        ? JSON.stringify(err.response.data)
        : err.message;

      setError(message);
    } finally {
      setLoading(false);
    }
  };

  const unusual = results.filter(item => item.anomaly);

  return (
    <div className="ml-card">
      <h2>AI Expense Analysis</h2>
      <p>Detect unusual spending patterns using Machine Learning.</p>

      <button onClick={analyzeExpenses} disabled={loading}>
        {loading ? "Analyzing..." : "Analyze My Expenses"}
      </button>

      {error && <p className="error">Error: {error}</p>}

      {results.length > 0 && (
        <>
          <h3>{unusual.length} Unusual Expense(s) Detected</h3>

          {results.map((item, index) => (
            <div
              className={item.anomaly ? "anomaly-item" : "normal-item"}
              key={index}
            >
              <strong>{item.title}</strong>
              <span>₹{Number(item.amount).toFixed(2)}</span>
              <span>{item.category}</span>
              <span>{item.message}</span>
            </div>
          ))}
        </>
      )}
    </div>
  );
}

export default MLInsights;

