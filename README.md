# Smart Expense Analyzer

An AI-powered expense tracking and analysis application built using React, Java Spring Boot, MySQL, and Python Machine Learning.

## Features

- **Expense Management:** Add, view, edit, and delete expenses.
- **Dashboard:** View total spending and monthly expense summaries.
- **Category Analysis:** Visualize spending by category using charts.
- **Anomaly Detection:** Identify unusual expenses using Isolation Forest.
- **Monthly Prediction:** Estimate upcoming spending using Linear Regression.

## Technology Stack

| Layer | Technologies |
|---|---|
| Frontend | React, JavaScript, CSS, Recharts |
| Backend | Java 17, Spring Boot, Spring Data JPA |
| Database | MySQL 8 |
| Machine Learning | Python, Pandas, NumPy, Scikit-learn |
| ML API | FastAPI |

## Architecture

React Frontend → Spring Boot REST API → MySQL Database

React Frontend → Python FastAPI → Machine Learning Models

## Project Structure

```text
Smart-Expense-Analyzer/
├── backend/
├── frontend/
├── ml-service/
├── database/
├── .gitignore
└── README.md
```

## Setup Instructions

### 1. Clone the repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
cd Smart-Expense-Analyzer
```

### 2. Configure MySQL

Create the database:

```sql
CREATE DATABASE smart_expense_analyzer;
```

Configure your MySQL credentials using the `DB_PASSWORD` environment variable.

### 3. Start the Spring Boot backend

```powershell
cd backend
.\mvnw.cmd spring-boot:run
```

Backend URL: `http://localhost:8080`

### 4. Start the React frontend

```powershell
cd frontend
npm install
npm run dev
```

Frontend URL: `http://localhost:5173`

### 5. Start the Machine Learning service

```powershell
cd ml-service
py -3.12 -m venv .venv
.\.venv\Scripts\Activate.ps1
pip install -r requirements.txt
python -m uvicorn main:app --reload --host 127.0.0.1 --port 8000
```

ML API documentation: `http://127.0.0.1:8000/docs`

## Machine Learning Models

- **Isolation Forest:** Detects potentially unusual expense patterns.
- **Linear Regression:** Estimates future monthly spending from historical monthly totals.

Predictions are experimental estimates and become more useful with additional historical data.

## Future Improvements

- User authentication and authorization.
- More reliable forecasting with additional historical data.
- Downloadable expense reports.
- Cloud deployment.

## Author

Developed as a learning project to explore Java Full Stack Development and Artificial Intelligence/Machine Learning.
