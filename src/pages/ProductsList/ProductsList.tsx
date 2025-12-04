import { Breadcrumbs } from "./Breadcrumbs/Breadcrumbs";
import styled from "styled-components";
import { ProductsGrid } from "./ProductsGrid/ProductsGrid";

export const MainContainer = styled.div`
  padding: 30px;
`;

export const ProductsList = () => {
  return (
    <MainContainer>
      <Breadcrumbs />
      <ProductsGrid />
    </MainContainer>
  );
};
