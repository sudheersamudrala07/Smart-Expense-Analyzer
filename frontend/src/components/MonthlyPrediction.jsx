
import { useState } from "react";
import axios from "axios";

const EXPENSE_API = "http://localhost:8080/api/expenses";
const ML_API = "http://127.0.0.1:8000/predict";

function MonthlyPrediction() {
  const [prediction, setPrediction] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const predictSpending = async () => {
    setLoading(true);
    setError("");
    setPrediction(null);

    try {
      const response = await axios.get(EXPENSE_API);
      const grouped = {};

      response.data.forEach(item => {
        const month = item.expenseDate.slice(0, 7);
        grouped[month] = (grouped[month] || 0) + Number(item.amount);
      });

      const monthlyData = Object.entries(grouped).map(
        ([month, total]) => ({ month, total })
      );

      const result = await axios.post(ML_API, monthlyData);
      setPrediction(result.data);
    } catch (err) {
      setError(err.response?.data?.detail || err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="ml-card">
      <h2>Monthly Expense Prediction</h2>
      <p>Predict next month's spending using Linear Regression.</p>

      <button onClick={predictSpending} disabled={loading}>
        {loading ? "Predicting..." : "Predict Next Month"}
      </button>

      {error && <p className="error">{error}</p>}

      {prediction?.status === "success" && (
        <div className="normal-item">
          <h3>Predicted Spending</h3>
          <h2>₹{prediction.predictedAmount.toFixed(2)}</h2>
          <p>Based on {prediction.historicalMonths} months of data.</p>
        </div>
      )}

      {prediction?.status === "insufficient_data" && (
        <p>{prediction.message}</p>
      )}
      {prediction?.status === "low_confidence" && (
        <div className="normal-item">
        <h3>Prediction needs more data</h3>
        <p>{prediction.message}</p>
        <p>Raw model estimate: ₹{prediction.rawPrediction.toFixed(2)}</p>
    </div>
    )}
    </div>
  );
}

export default MonthlyPrediction;
