import { useState } from "react";

const App = () => {
  const [expenseInput, setExpenseInput] = useState("");
  const [amountInput, setAmountInput] = useState("");
  console.log(amountInput);

  const [expenses, setExpenses] = useState([]);

  console.log(expenses);
  3;
  const handleAddButton = () => {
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
  };

  const total = expenses.reduce(
    (acc, currentValue) => acc + currentValue.amount,
    0,
  );
  return (
    <div>
      <div>
        <div>
          <h3>Total: {total} </h3>{" "}
        </div>
        <div>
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
        <div>
          <button onClick={handleAddButton}>Add Expense</button>
        </div>

        {/* Display expenses */}
        <div>
          <ul>
            {expenses.map((expense) => (
              <p>
                {expense.text}
                {expense.amount}
              </p>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
};

export default App;
