import { useState } from "react";

// Product data
const productsData = [
  {
    id: 1,
    name: "Wireless Mouse",
    price: 1500,
    stock: 10,
  },
  {
    id: 2,
    name: "Mechanical Keyboard",
    price: 4500,
    stock: 5,
  },
  {
    id: 3,
    name: "USB-C Cable",
    price: 800,
    stock: 25,
  },
  {
    id: 4,
    name: "Laptop Stand",
    price: 2200,
    stock: 0,
  },
];

const App = () => {
  // creating state holding our Product Data
  const [products, setProducts] = useState(productsData);

  // Product name state
  const [productName, setProductName] = useState("");
  console.log(productName);

  // Getting Product Name value and setting as state with controlled input
  const handleNameInput = (name) => {
    setProductName(name.target.value);
  };

  // Getting Product Price value and setting it as state with controlled input
  const [productPrice, setProductPrice] = useState("");
  console.log(productPrice);

  const handleProductPrice = (price) => {
    setProductPrice(price.target.value);
  };

  // Getting Product Stock value and setting it as state with controlled input
  const [productStock, setProductStock] = useState("");
  console.log(productStock);

  const handleProductStock = (stock) => {
    setProductStock(stock.target.value);
  };

  // Handle Submit / Add Product Button
  const handleSubmit = (event) => {
    event.preventDefault();
    setProducts((prevProducts) => [
      ...prevProducts,
      {
        id: Date.now(),
        name: productName,
        price: Number(productPrice),
        stock: Number(productStock),
      },
    ]);
    setProductName("");
    setProductPrice("");
    setProductStock("");
  };

  return (
    <div>
      {/* Displaying products on page/UI */}
      <ul>
        {products.map((product) => (
          <li key={product.id}>
            <p>{product.name}</p>
            <p>{product.price}</p>
          </li>
        ))}
      </ul>

      <div>
        <form action="" onSubmit={(event) => handleSubmit(event)}>
          {/* Add Product Nama*/}
          <label htmlFor="">Product Name</label>
          <input
            onChange={(event) => {
              handleNameInput(event);
            }}
            value={productName}
            type="text"
            placeholder="Type Product Name"
          />

          {/* Add Product Price */}
          <label htmlFor="">Product Price</label>
          <input
            onChange={(event) => {
              handleProductPrice(event);
            }}
            value={productPrice}
            type="number"
            placeholder="Type Price"
          />

          {/* Add Product Price */}
          <label htmlFor="">Product Stock</label>
          <input
            onChange={(event) => {
              handleProductStock(event);
            }}
            value={productStock}
            type="number"
            placeholder="Type Stock"
          />

          {/* Button For Add Product */}
          <button type="submit">Add Product</button>
        </form>
      </div>
    </div>
  );
};

export default App;
