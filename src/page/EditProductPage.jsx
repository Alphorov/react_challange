import axios from "axios";
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router";
import ProductEditor from "../Components/product_view/ProductEditor";

const EditProductPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState(null);

  useEffect(() => {
    axios
      .get(`https://fakestoreapi.com/products/${id}`)
      .then((r) => setProduct(r.data))
      .catch(console.log);
  }, [id]);

  const saveProduct = (data) => {
    axios
      .put(`https://fakestoreapi.com/products/${id}`, data)
      .then((r) => {
        setProduct(r.data);
        alert(JSON.stringify(r.data));
      })
      .catch(console.log);
  };

  return (
    <div>
      {!product ? (
        <h1>Loading...</h1>
      ) : (
        <ProductEditor
          product={product}
          onSave={saveProduct}
          onCancel={() => navigate(`/products/show/${product.id}`)}
        />
      )}
    </div>
  );
};

export default EditProductPage;
