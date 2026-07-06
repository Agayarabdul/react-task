function ProductCard({ item, handleDelete }) {
  return (
    <div className="card">
      <img src={item.imageUrl} alt={item.model} />

      <div className="card-info">
        <h3>{item.model}</h3>

        <p>{item.vendor}</p>

        <h4>{item.price} ₼</h4>

        <button onClick={() => handleDelete(item.id)}>
          Delete
        </button>
      </div>
    </div>
  );
}

export default ProductCard;