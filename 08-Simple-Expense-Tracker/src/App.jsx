import { useState } from "react";
import "./App.css";

const App = () => {
  const [expenseInput, setExpenseInput] = useState("");
  const [amountInput, setAmountInput] = useState("");
  console.log(amountInput);

  const [expenses, setExpenses] = useState([]);

  console.log(expenses);

  const handleAddButton = () => {
    if (expenseInput.trim() === "" || amountInput.trim() === "") {
      alert("both field must be filled");
    } else if (amountInput <= 0) {
      alert("Please Enter Valid Amount");
    } else {
      setExpenses((oldExpense) => [
        ...oldExpense,
        {
          id: Date.now(),
          text: expenseInput,
          amount: Number(amountInput),
        },
      ]);
      setExpenseInput("");
      setAmountInput("");
    }
  };

  const handleDelete = (idToRemove) =>
    setExpenses((oldExpense) =>
      oldExpense.filter((expense) => expense.id !== idToRemove),
    );

  const total = expenses.reduce(
    (acc, currentValue) => acc + currentValue.amount,
    0,
  );
  return (
    <div className="app-container">
      <div>
        <div>
          <h3>Total: {total} </h3>{" "}
        </div>

        <h2>Expenses</h2>

        <div className="input-group">
          {/* {expense name input} */}
          <label htmlFor="expense-name">Expense Name</label>
          <input
            onChange={(event) => setExpenseInput(event.target.value)}
            type="text"
            value={expenseInput}
            placeholder="Enter your expense here"
          />
          {/* {expense amount input} */}
          <label htmlFor="expense-amount">Expense Amount</label>
          <input
            onChange={(event) => setAmountInput(event.target.value)}
            type="number"
            value={amountInput}
            placeholder="Enter your amount here"
          />
        </div>

        {/* {Add Expense Button */}
        <div className="add-button">
          <button onClick={handleAddButton}>Add Expense</button>
        </div>

        {/* Display expenses */}
        <div>
          {expenses.length < 1 ? (
            <p className="empty-message">No expenses yet</p>
          ) : (
            <ul>
              {expenses.map((expense) => (
                <li key={expense.id}>
                  <p>{expense.text}</p>
                  <p>{expense.amount}</p>
                  <button
                    className="delete-button"
                    onClick={() => handleDelete(expense.id)}
                  >
                    Delete
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
};

export default App;
