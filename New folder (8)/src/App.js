import { useState } from "react";
import "./App.css";

import products from "./data/products";
import ProductForm from "./components/ProductForm";
import ProductList from "./components/ProductList";

function App() {
  const [data, setData] = useState(products);

  const handleAdd = (newProduct) => {
    setData([...data, newProduct]);
  };

  const handleDelete = (id) => {
    setData(data.filter((item) => item.id !== id));
  };

  return (
    <div className="container">
      <h1>Products</h1>

      <ProductForm handleAdd={handleAdd} />

      <ProductList
        data={data}
        handleDelete={handleDelete}
      />
    </div>
  );
}

export default App;