import { Link } from "react-router-dom";
import "./ProductCard.css";

function ProductCard({ product, addToCart }) {
  return (
    <div className="card">
      <img src={product.image} alt="" />

      <h3>{product.name}</h3>
      <p className="price">₹{product.price}</p>

      <Link to={`/product/${product.id}`}>
        View Details
      </Link>

      {/* 👇 THIS IS MISSING */}
      <button onClick={() => addToCart(product)}>
        Add to Cart
      </button>
    </div>
  );
}

export default ProductCard;