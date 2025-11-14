import { useState } from "react";
import cl from "./ProductDisplay.module.css";
import { Button } from "react-bootstrap";

const ProductEditor = ({ product, onSave, onCancel }) => {
  const [form, setForm] = useState({
    title: product.title,
    price: product.price,
    description: product.description,
  });

  const change = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const submit = () => onSave(form);

  return (
    <div className={cl.productDisplay}>
      <h1>Edit product</h1>

      <div className={cl.row}>
        <span>
          <strong>Name:</strong>
        </span>
        <input name="title" value={form.title} onChange={change} />

        <span>
          <strong>Price:</strong>
        </span>
        <input name="price" value={form.price} onChange={change} />

        <span>
          <strong>Description:</strong>
        </span>
        <textarea
          name="description"
          value={form.description}
          onChange={change}
        />
      </div>

      <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
        <Button onClick={onCancel}>Cancel</Button>
        <Button onClick={submit}>Save</Button>
      </div>
    </div>
  );
};

export default ProductEditor;
