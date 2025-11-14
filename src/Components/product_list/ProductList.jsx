import { Link } from "react-router";
import cl from "./ProductList.module.css";
import ProductsTable from "./ProductsTable";

const ProductList = ({ products, deleteProduct }) => {
  return (
    <div className={cl.productList}>
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <h1>Products</h1>
        <Link to={"/products/new"}>Add Product</Link>
      </div>
      <div className={cl.content}>
        <ProductsTable products={products} deleteProduct={deleteProduct} />
      </div>
    </div>
  );
};

export default ProductList;
