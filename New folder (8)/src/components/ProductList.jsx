import ProductCard from "./ProductCard";

function ProductList({ data, handleDelete }) {
  return (
    <div>
      {data.map((item) => (
        <ProductCard
          key={item.id}
          item={item}
          handleDelete={handleDelete}
        />
      ))}
    </div>
  );
}

export default ProductList;