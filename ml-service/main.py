
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import List
from sklearn.linear_model import LinearRegression
import numpy as np

from anomaly import detect_anomalies

app = FastAPI(title="Smart Expense ML Service")

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
        "http://127.0.0.1:5173"
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class Expense(BaseModel):
    title: str
    amount: float
    category: str

class MonthlyExpense(BaseModel):
    month: str
    total: float

@app.get("/")
def home():
    return {"message": "Expense ML Service is running"}

@app.post("/detect")
def detect(expenses: List[Expense]):
    data = [expense.model_dump() for expense in expenses]
    return detect_anomalies(data)


@app.post("/predict")
def predict(months: List[MonthlyExpense]):
    if len(months) < 2:
        return {
            "status": "insufficient_data",
            "message": "Add expenses across at least two months."
        }

    months = sorted(months, key=lambda item: item.month)

    X = np.arange(len(months)).reshape(-1, 1)
    y = np.array([item.total for item in months])

    model = LinearRegression()
    model.fit(X, y)

    raw_prediction = float(model.predict([[len(months)]])[0])

    if raw_prediction <= 0:
        return {
            "status": "low_confidence",
            "predictedAmount": 0,
            "rawPrediction": round(raw_prediction, 2),
            "message": "Your recent spending has decreased sharply. Add more monthly data for a meaningful prediction."
        }

    return {
        "status": "success",
        "predictedAmount": round(raw_prediction, 2),
        "historicalMonths": len(months),
        "message": "Prediction based on your historical spending."
    }

