
import axios from "axios";

const API = "http://localhost:8080/api/expenses";

function ExpenseList({ expenses, onRefresh }) {

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this expense?")) {
      return;
    }

    try {
      await axios.delete(`${API}/${id}`);
      onRefresh();
    } catch (error) {
      console.error(error);
      alert("Unable to delete expense.");
    }
  };


const handleEdit = async (expense) => {
  const title = prompt("Enter new title:", expense.title);
  if (title === null || !title.trim()) return;

  const amount = prompt("Enter new amount:", expense.amount);
  if (amount === null || amount.trim() === "" || Number(amount) <= 0) {
    alert("Enter a valid amount");
    return;
  }

  const category = prompt("Enter new category:", expense.category);
  if (category === null || !category.trim()) return;

  try {
    const updatedExpense = {
      title: title.trim(),
      amount: Number(amount),
      category: category.trim(),
      expenseDate: expense.expenseDate,
      description: expense.description
    };

    const response = await axios.put(
      `${API}/${expense.id}`,
      updatedExpense
    );

    console.log("Updated:", response.data);
    alert("Expense updated successfully!");

    onRefresh();

  } catch (error) {
    console.error("Update error:", error.response?.data || error.message);
    alert("Unable to update expense.");
  }
};

  return (
    <div className="list-card">
      <h2>Recent Transactions</h2>

      <div className="table-container">
        <table>
          <thead>
            <tr>
              <th>Title</th>
              <th>Amount</th>
              <th>Category</th>
              <th>Date</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {expenses.map((expense) => (
              <tr key={expense.id}>
                <td>{expense.title}</td>
                <td>₹{Number(expense.amount).toFixed(2)}</td>
                <td>{expense.category}</td>
                <td>{expense.expenseDate}</td>
                <td>
                  <button
                    className="edit-btn"
                    onClick={() => handleEdit(expense)}
                  >
                    Edit
                  </button>

                  <button
                    className="delete-btn"
                    onClick={() => handleDelete(expense.id)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}

            {expenses.length === 0 && (
              <tr>
                <td colSpan="5">No expenses found.</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default ExpenseList;
