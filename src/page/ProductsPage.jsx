import ProductList from "../Components/product_list/ProductList";
import { useEffect, useState } from "react";
import axios from "axios";
import ConfirmDeleteDialog from "../Components/Dialog";
import "../App.css";

const ProductsPage = () => {
  const [products, setProducts] = useState([]);

  // dialog state
  const [dialogOpen, setDialogOpen] = useState(false);
  const [productToDelete, setProductToDelete] = useState(null);

  // fetch products
  useEffect(() => {
    getProducts();
  }, []);

  const getProducts = () => {
    axios
      .get("https://fakestoreapi.com/products")
      .then((res) => setProducts(res.data))
      .catch(console.log);
  };

  const deleteProduct = (id) => {
    setProductToDelete(id);
    setDialogOpen(true);
  };

  const handleConfirmDelete = () => {
    axios
      .delete(`https://fakestoreapi.com/products/${productToDelete}`)
      .then(() => {
        setProducts((prev) => prev.filter((p) => p.id !== productToDelete));
      })
      .catch(console.log)
      .finally(() => {
        setDialogOpen(false);
        setProductToDelete(null);
      });
  };

  return (
    <div className="App">
      <ProductList products={products} deleteProduct={deleteProduct} />

      <ConfirmDeleteDialog
        open={dialogOpen}
        onClose={() => setDialogOpen(false)}
        onConfirm={handleConfirmDelete}
      />
    </div>
  );
};

export default ProductsPage;
