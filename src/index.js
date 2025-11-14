import ReactDOM from "react-dom/client";
import React from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router";
import ProductsPage from "./page/ProductsPage";
import ShowProductPage from "./page/ShowProductPage";
import AddProductPage from "./page/AddProductPage";
import EditProductPage from "./page/EditProductPage";

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(
  <React.StrictMode>
    <BrowserRouter>
      <Routes>
        <Route index element={<Navigate to={"/products"} replace />} />
        <Route>
          <Route path="products" element={<ProductsPage />} />
          <Route path="products/new" element={<AddProductPage />} />
          <Route path="products/show/:id" element={<ShowProductPage />} />
          <Route path="products/edit/:id" element={<EditProductPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  </React.StrictMode>
);
