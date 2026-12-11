import { useState } from "react";

const App = () => {
  const [expenseInput, setExpenseInput] = useState("");

  const [expense, setExpense] = useState([]);

  return (
    <div>
      <div>
        <div>
          {/* {expense name input} */}
          <label htmlFor="expense-name">Expense Name</label>
          <input
            onChange={(event) => setInputText(event.target.value)}
            type="text"
            placeholder="Enter your expense here"
          />
          {/* {expense amount input} */}
          <label htmlFor="expense-amount">Expense Amount</label>
          <input type="number" placeholder="Enter your amount here" />
        </div>

        {/* {Add Expense Button */}
        <div>
          <button>Add Expense</button>
        </div>

        {/* Display expenses */}
        <div>
          <ul>{}</ul>
        </div>
      </div>
    </div>
  );
};

export default App;
