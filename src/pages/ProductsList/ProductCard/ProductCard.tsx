import { Link } from "react-router-dom";
import styled from "styled-components";

export const CardContainer = styled(Link)`
  display: block;
  display: flex;
  flex-direction: column;
  align-items: center;
  margin-bottom: 50px;
  max-width: 350px;
  text-decoration: none;
  transition: all 0.3s ease-in-out;
  &:hover {
    transform: scale(1.07);
  }
`;

export const ImageContainer = styled.div`
  max-width: 350px;
  max-height: 350px;
  width: 100%;
  height: 100%;
  overflow: hidden;
  margin-bottom: 20px;
`;

export const ProductImage = styled.img`
  width: 100%;
  height: 100%;
  object-fit: contain;
  object-position: center;
`;

export const Title = styled.h2`
  font-weight: 500;
  font-size: 18px;
  align-self: flex-start;
  color: #353434;
`;

export const Price = styled.p`
  font-weight: 700;
  font-size: 22px;
  align-self: flex-start;
  color: #353434;
`;

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export const ProductCard = ({ product }: { product: any }) => {
  return (
    <CardContainer to={`/product/${product.id}`}>
      <ImageContainer>
        <ProductImage src={product.images[0].url} alt={product.title} />
      </ImageContainer>
      <Title>{product.title}</Title>
      <Price>₹ {product.price}</Price>
    </CardContainer>
  );
};
