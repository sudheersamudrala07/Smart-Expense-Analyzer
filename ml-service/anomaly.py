
import pandas as pd
from sklearn.ensemble import IsolationForest

def detect_anomalies(expenses):
    if not expenses:
        return []

    df = pd.DataFrame(expenses)

    # Features used by the ML model
    df["amount"] = pd.to_numeric(df["amount"])
    df["category_code"] = pd.factorize(df["category"])[0]

    features = df[["amount", "category_code"]]

    # Not enough data to train a useful model
    if len(df) < 5:
        return [
            {
                "title": row["title"],
                "amount": float(row["amount"]),
                "category": row["category"],
                "anomaly": False,
                "message": "Not enough data for anomaly detection"
            }
            for _, row in df.iterrows()
        ]

    model = IsolationForest(
        contamination=0.15,
        random_state=42
    )

    predictions = model.fit_predict(features)

    results = []

    for index, row in df.iterrows():
        unusual = predictions[index] == -1

        results.append({
            "title": row["title"],
            "amount": float(row["amount"]),
            "category": row["category"],
            "anomaly": bool(unusual),
            "message": (
                "Unusual expense detected"
                if unusual else "Normal expense"
            )
        })

    return results
