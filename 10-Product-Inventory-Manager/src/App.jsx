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

// 

  return (
    <div>
      <ul>
        {products.map((product) => (
          <li key={product.id}>
            <p>{product.name}</p>
            <p>{product.price}</p>
          </li>
        ))}
      </ul>

      <div>
        <form action="">
          {/* Add Product Nama */}
          <label htmlFor="">Product Name</label>
          <input type="text" placeholder="Type Product Name" />
          {/* Add Product Price */}
          <label htmlFor="">Product Price</label>
          <input type="number" placeholder="Type Price" />
          {/* Add Product Price */}
          <label htmlFor="">Product Stock</label>
          <input type="number" placeholder="Type Stock" />
          {/* Button For Add Product */}
          <button>Add Product</button>
        </form>
      </div>
    </div>
  );
};

export default App;
