import { BrowserRouter, Route, Routes } from "react-router-dom";

import { ProductsList } from "./ProductsList/ProductsList";
import { Layout } from "../components/Layout/Layout";
import { Landing } from "./Landing/Landing";
import { ProductDetails } from "./ProductDetails/ProductDetails";
import { Aboutus } from "./Aboutus/Aboutus";

export const Router = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Landing />} />
          <Route path="products" element={<ProductsList />} />
          <Route path="product/:id" element={<ProductDetails />} />
          <Route path="about" element={<Aboutus />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
};
