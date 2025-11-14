import { useState } from "react";
import axios from "axios";
import { Button } from "react-bootstrap";
import { Link } from "react-router";

const AddProductPage = () => {
  const [product, setProduct] = useState({
    id: "",
    title: "",
    price: "",
    description: "",
  });

  const createProduct = () => {
    if (!(product.title && product.price)) {
      alert("Product must have a tilte and a price");
      return;
    }

    axios
      .post("https://fakestoreapi.com/products", product)
      .then((response) => {
        console.log(response.data);
        alert(JSON.stringify(response.data));
      })
      .catch((err) => console.log(err));
  };

  return (
    <div style={{ margin: "32px 64px" }}>
      <h1>New Product</h1>

      <label htmlFor="name">Name</label>
      <input
        type="text"
        id="name"
        value={product.title}
        onChange={(event) =>
          setProduct({ ...product, title: event.currentTarget.value })
        }
      />
      <label htmlFor="price">Price</label>
      <input
        type="number"
        min={0.01}
        id="price"
        value={product.price}
        onChange={(event) =>
          setProduct({ ...product, price: event.currentTarget.value })
        }
      />
      <label htmlFor="description">Description</label>
      <textarea
        type="text"
        id="description"
        value={product.description}
        onChange={(event) =>
          setProduct({ ...product, description: event.currentTarget.value })
        }
      />

      <div
        style={{
          display: "flex",
          gap: "16px",
          alignItems: "center",
          marginTop: "16px",
        }}
      >
        <Button onClick={createProduct}>Add Product</Button>
        <Link to="/products">Go Back</Link>
      </div>
    </div>
  );
};

export default AddProductPage;
