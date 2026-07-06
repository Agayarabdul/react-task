import { useState } from "react";

function ProductForm({ handleAdd }) {
  const [model, setModel] = useState("");
  const [vendor, setVendor] = useState("");
  const [price, setPrice] = useState("");
  const [imageUrl, setImageUrl] = useState("");

  const addProduct = () => {
    if (!model || !vendor || !price || !imageUrl) {
      alert("Please fill all fields!");
      return;
    }

    const newProduct = {
      id: Date.now(),
      model,
      vendor,
      price,
      imageUrl,
    };

    handleAdd(newProduct);

    setModel("");
    setVendor("");
    setPrice("");
    setImageUrl("");
  };

  return (
    <div className="form">
      <h2>Add Product</h2>

      <input
        type="text"
        placeholder="Model"
        value={model}
        onChange={(e) => setModel(e.target.value)}
      />

      <input
        type="text"
        placeholder="Vendor"
        value={vendor}
        onChange={(e) => setVendor(e.target.value)}
      />

      <input
        type="number"
        placeholder="Price"
        value={price}
        onChange={(e) => setPrice(e.target.value)}
      />

      <input
        type="text"
        placeholder="Image URL"
        value={imageUrl}
        onChange={(e) => setImageUrl(e.target.value)}
      />

      <button onClick={addProduct}>
        Add Product
      </button>
    </div>
  );
}

export default ProductForm;