import { useState } from "react";
import "./App.css";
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
  // creating State with array
  const [cartItems, setCartItems] = useState([]);
  console.log(`cart: ${cartItems}`);

  // Handle to add to cart button
  const handleAddToCart = (product) => {
    setCartItems((prevCart) => {
      const productExists = prevCart.some((item) => item.id === product.id);

      if (productExists) {
        return prevCart.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item,
        );
      }
      return [...prevCart, { ...product, quantity: 1 }];
    });
  };

  const handleIncreaseQuantity = (selectedItem) => {
    setCartItems((prevCart) =>
      prevCart.map((cartItem) =>
        cartItem.id === selectedItem.id
          ? { ...cartItem, quantity: cartItem.quantity + 1 }
          : cartItem,
      ),
    );
  };

  const handleDecreaseQuantity = (selectedItem) => {
    setCartItems((prevCart) =>
      prevCart.map((cartItem) =>
        cartItem.id === selectedItem.id && cartItem.quantity > 1
          ? { ...cartItem, quantity: cartItem.quantity - 1 }
          : cartItem,
      ),
    );
  };

  // Handle Remove selected item from cart
  const handleRemoveItem = (itemToRemove) => {
    setCartItems((prevCart) =>
      prevCart.filter((item) => item.id !== itemToRemove.id),
    );
  };

  // Total Amount
  const totalAmount = cartItems.reduce((totalAmount, cartItem) => {
    return totalAmount + cartItem.quantity * cartItem.price;
  }, 0);

  // UI
  return (
    <div>
      <div>
        {/* Heading/Title */}
        <h3>Cart</h3>
      </div>

      <ul>
        {" "}
        {cartItems.length > 0
          ? cartItems.map((item) => (
              <li key={item.id}>
                {item.name}
                <p>Price: {item.price}</p>
                <p>Quantity: {item.quantity}</p>
                {/* increase product button */}
                <button
                  onClick={() => {
                    handleIncreaseQuantity(item);
                  }}
                >
                  Increase
                </button>

                {/* Decrease product button */}
                <button
                  onClick={() => {
                    handleDecreaseQuantity(item);
                  }}
                >
                  Decrease
                </button>

                {/* Remove product button */}
                <button
                  onClick={() => {
                    handleRemoveItem(item);
                  }}
                >
                  Remove
                </button>
              </li>
            ))
          : "Empty"}
      </ul>

      {/* Total Amount */}
      <div>
        <h3>Total: Rs. {totalAmount} </h3>
      </div>
      <div>
        <ul>
          {/* pulling data/items from Product cart */}
          {cartProducts.map((product) => (
            <li key={product.id}>
              <p>{product.name}</p>
              <p>{product.price}</p>

              {/* add item button */}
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
