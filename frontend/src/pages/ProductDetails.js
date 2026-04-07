import { useParams } from "react-router-dom";
import "./ProductDetails.css" 

function ProductDetails() {
  const { id } = useParams();

  return (
    <div style={{ padding: "20px" }}>
      <h2>Product Details</h2>
      <p>Product ID: {id}</p>

      <button>Add to Cart</button>
    </div>
  );
}

export default ProductDetails;