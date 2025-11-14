import { Link } from "react-router";
import cl from "./ProductDisplay.module.css";
import { Button } from "react-bootstrap";

const ProductDisplay = ({ product, onEdit }) => {
  return (
    <div className={cl.productDisplay}>
      <h1>{product.title}</h1>

      <div className={cl.row}>
        <span>
          <strong>Name:</strong>
        </span>
        <span>{product.title}</span>

        <span>
          <strong>Price:</strong>
        </span>
        <span>${product.price}</span>

        <span>
          <strong>Description:</strong>
        </span>
        <span>{product.description}</span>
      </div>

      <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
        <Link to="/">Back</Link>
        <Button onClick={onEdit}>Edit</Button>
      </div>
    </div>
  );
};

export default ProductDisplay;
