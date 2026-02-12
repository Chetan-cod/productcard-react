import "./ProductCard.css";

function ProductCard({ name, price, inStock, image }) {
  return (
    <div className="card">
      <div className="imgBox">
        <img src={image} alt={name} />
      </div>

      <h2 className="title">{name}</h2>
      <p className="price">${price}</p>

      <span className={inStock ? "stock in" : "stock out"}>
        {inStock ? "In Stock" : "Out of Stock"}
      </span>
    </div>
  );
}

export default ProductCard;
