import { useState } from "react";
import headphoneImage from "./assets/Wireless Headphone.png";
import "./App.css";

const App = () => {
  const product = {
    id: 1,
    name: "Wireless Headphones",
    price: 5000,
    quantity: 1,
  };

  const [count, setCount] = useState(product);

  const handleIncrement = () => {
    return setCount((prevState) => ({
      ...prevState,
      quantity: prevState.quantity + 1,
    }));
  };

  const handleDecrement = () => {
    setCount((prevState) => {
      if (prevState.quantity > 1) {
        return { ...prevState, quantity: prevState.quantity - 1 };
      }
      return prevState;
    });
  };

  return (
    <div className="app">
      <div>
        <h1>Products Quantity Selector</h1>

        <h3>{count.name}</h3>

        <img src={headphoneImage} alt={count.name} className="product-image" />

        <p>Price: {count.price} </p>
        <p>Total Selected: {count.quantity}</p>

        <div className="button-group">
          <button onClick={handleIncrement} className="add-btn">
            Add +
          </button>
          <button onClick={handleDecrement} className="remove-btn">
            Add -
          </button>
        </div>

        <h4>Total Price:{count.quantity * count.price}</h4>
      </div>
    </div>
  );
};
export default App;
