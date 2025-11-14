import axios from "axios";
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router";
import ProductDisplay from "../Components/product_view/ProductDisplay";

const ShowProductPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState(null);

  useEffect(() => {
    axios
      .get(`https://fakestoreapi.com/products/${id}`)
      .then((r) => setProduct(r.data))
      .catch(console.log);
  }, [id]);

  return (
    <div>
      {!product ? (
        <h1>Loading...</h1>
      ) : (
        <ProductDisplay
          product={product}
          onEdit={() => navigate(`/products/edit/${product.id}`)}
        />
      )}
    </div>
  );
};

export default ShowProductPage;
