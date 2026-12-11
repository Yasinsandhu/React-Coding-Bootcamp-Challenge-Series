const App = () => {
  return (
    <div>
      <div>
        <div>
          {/* {expense name input} */}
          <label htmlFor="expense-name">Expense Name</label>
          <input type="text" placeholder="Enter your expense here" />
          {/* {expense amount input} */}
          <label htmlFor="expense-amount">Expense Amount</label>
          <input type="number" placeholder="Enter your amount here" />
        </div>
      </div>
    </div>
  );
};

export default App;
