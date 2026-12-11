import { useState } from "react";

// Products Data
const cartProducts = [
  {
    id: 101,
    name: "Wireless  Headphones",
    price: 4500,
  },
  {
    id: 102,
    name: "Mechanical Gaming Keyboard",
    price: 7200,
  },
  {
    id: 103,
    name: "USB-C Fast Charging Hub",
    price: 2800,
  },
];

const App = () => {
  const [cart, setCart] = useState([]);
  console.log(cart);
  const handleAddToCart = (product) => {
    setCart((prevCart) => [...prevCart, product]);
  };

  return (
    <div>
      <div>
        <h3>Cart</h3>
        {cart.map((product) => (
          <p>{product.name}</p>
        ))}
      </div>

      <div>
        <ul>
          {cartProducts.map((product) => (
            <li key={product.id}>
              <p>{product.name}</p>
              <p>{product.price}</p>
              <button onClick={() => handleAddToCart(product)}>
                Add to Cart
              </button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};
export default App;
