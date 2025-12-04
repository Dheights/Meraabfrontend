import styled from "styled-components";
import { ProductCard } from "../ProductCard/ProductCard";
import { useLocalState, useProducts } from "@/store/hooks";
import { Loader } from "@/components/Loader/Loader";

export const Container = styled.div`
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  align-content: center;
  justify-content: center;
  gap: 20px;
  width: 85%;
  margin-left: auto;
  @media (max-width: 1024px) {
    width: 100%;
  }
  @media (max-width: 480px) {
    grid-template-columns: repeat(2, 1fr);
  }
`;

const NoProductsContainer = styled.div`
  min-height: 300px;
  display: flex;
  align-items: center;
  justify-content: center;
`;

const NoProductsText = styled.p`
  font-size: 20px;
  color: #353434;
`;

export const ProductsGrid = () => {
  const { data, isLoading } = useProducts();
  const [searchQuery] = useLocalState("searchQuery", "");

  const products =
    searchQuery.length > 0
      ? // eslint-disable-next-line @typescript-eslint/no-explicit-any
        data?.data?.filter((product: any) => {
          if (product.title.toLowerCase().includes(searchQuery.toLowerCase())) {
            return product;
          }
        })
      : data?.data;

  if (isLoading) return <Loader />;

  if (!products?.length) {
    return (
      <NoProductsContainer>
        <NoProductsText>No products found!</NoProductsText>
      </NoProductsContainer>
    );
  }

  return (
    <Container>
      {/* eslint-disable-next-line @typescript-eslint/no-explicit-any */}
      {products?.map((product: any) => {
        return <ProductCard key={product.id} product={product} />;
      })}
    </Container>
  );
};
