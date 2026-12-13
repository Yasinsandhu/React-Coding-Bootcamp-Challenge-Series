import { useState } from "react";
import "./App.css";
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
    if (!productName.trim() || !productPrice.trim() || !productStock.trim()) {
      alert("please fill all fields");
      return;
    }
    {
      setProducts((prevProducts) => [
        ...prevProducts,
        {
          id: Date.now(),
          name: productName,
          price: Number(productPrice),
          stock: Number(productStock),
        },
      ]);

      // Empty Inbox after submittion
      setProductName("");
      setProductPrice("");
      setProductStock("");
    }
  };

  // Delete button/Remove item from array and UI
  const handleDelete = (idToDelete) => {
    setProducts((prevProducts) =>
      prevProducts.filter((item) => item.id !== idToDelete),
    );
  };

  // Handle Increase Button / Increase Stock
  const handleIncreaseStock = (selectedItem) => {
    setProducts((prevProducts) =>
      prevProducts.map((item) =>
        item.id === selectedItem ? { ...item, stock: item.stock + 1 } : item,
      ),
    );
  };

  // Handle Decrease Button / Decrease Stock
  const handleDecreaseStock = (selectedItem) => {
    setProducts((prevProducts) =>
      prevProducts.map((item) =>
        item.id === selectedItem && item.stock > 0
          ? { ...item, stock: item.stock - 1 }
          : item,
      ),
    );
  };

  // Search State
  const [searchInput, setSearchInput] = useState("");

  //Handle Search Box
  const filteredProducts = products.filter((item) =>
    item.name.toLowerCase().includes(searchInput.toLowerCase()),
  );

  // Display total available stock.
  const totalStock = products.reduce((acc, item) => {
    return item.stock > 0 ? acc + item.stock : acc;
  }, 0);

  return (
    <div className="inventory-app">
      <h3 className="page-title">Product Inventory Manager</h3>

      {/* Total Number of Products */}
      <div className="stats-container">
        <p className="stat-card">Total Products: {products.length}</p>
        <p className="stat-card">Available Stock: {totalStock}</p>
      </div>

      {/* Seach Box Input */}
      <div className="search-section">
        <input
          className="search-input"
          onChange={(event) => setSearchInput(event.target.value)}
          placeholder="Seach Product Here"
          type="text"
        />
      </div>

      {/* Displaying products on page/UI */}
      {filteredProducts.length > 0 ? (
        <ul className="product-list">
          {filteredProducts.map((product) => (
            <li className="product-row" key={product.id}>
              <p className="product-name">{product.name}</p>
              <p className="product-price">
                Price: {product.price.toLocaleString("en-PK")}
              </p>
              <p className="product-stock">Stock: {product.stock}</p>
              <div className="action-buttons">
                {/* Increase + Stock Button */}
                <button
                  className="increase-btn"
                  onClick={() => {
                    handleIncreaseStock(product.id);
                  }}
                >
                  ➕
                </button>

                {/* Decrease - Stock Button */}
                <button
                  className="decrease-btn"
                  onClick={() => {
                    handleDecreaseStock(product.id);
                  }}
                >
                  ➖
                </button>

                {/* Delete Button UI */}
                <button
                  className="delete-btn"
                  onClick={() => {
                    handleDelete(product.id);
                  }}
                >
                  Delete
                </button>
              </div>
            </li>
          ))}
        </ul>
      ) : (
        <p className="empty-message">No products found.</p>
      )}
      <div className="form-section">
        <form
          className="product-form"
          action=""
          onSubmit={(event) => handleSubmit(event)}
        >
          {/* Add Product Nama*/}
          <label className="form-label" htmlFor="">
            Product Name
          </label>
          <input
            className="form-input"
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
            className="form-input"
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
            className="form-input"
            onChange={(event) => {
              handleProductStock(event);
            }}
            value={productStock}
            type="number"
            placeholder="Type Stock"
          />

          {/* Button For Add Product */}
          <button className="add-btn" type="submit">
            Add Product
          </button>
        </form>
      </div>
    </div>
  );
};

export default App;
