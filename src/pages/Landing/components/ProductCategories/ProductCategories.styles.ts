import { Link } from "react-router-dom";
import styled from "styled-components";

export const Container = styled.div`
  margin-top: 100px;
  padding: 50px;
  background-color: #f8f8f8;
  @media (max-width: 768px) {
    padding: 20px;
  }
  @media (max-width: 480px) {
    margin-top: 30px;
  }
`;

export const Title = styled.h2`
  font-weight: 400;
  font-size: 48px;
  line-height: 100%;
  letter-spacing: 6%;
  text-align: center;
  margin-bottom: 50px;
  @media (max-width: 480px) {
    font-size: 24px;
    margin-bottom: 20px;
  }
`;

export const ProductCategoriesContainer = styled.div`
  display: grid;
  gap: 40px;
  grid-template-columns: repeat(4, 1fr);

  @media (max-width: 768px) {
    grid-template-columns: repeat(2, 1fr);
  }

  @media (max-width: 480px) {
    gap: 20px;
  }
`;

export const ProductCategory = styled(Link)`
  text-decoration: none;
`;

export const ImageContainer = styled.div`
  max-width: 320px;
  aspect-ratio: 9 /16;
  overflow: hidden;
  margin-bottom: 20px;
  @media (max-width: 480px) {
    max-width: 150px;
  }
`;

export const ProductCategoryImage = styled.img`
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center;
`;

export const ProductCategoryTitle = styled.p`
  font-weight: 400;
  font-size: 24px;
  line-height: 100%;
  letter-spacing: 8%;
  text-align: center;
  color: #3b3a3a;
  @media (max-width: 480px) {
    font-size: 16px;
  }
`;
