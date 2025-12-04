import { Link } from "react-router-dom";
import styled from "styled-components";

export const Container = styled.div`
  margin-top: 110px;
  @media (max-width: 480px) {
    margin-top: 30px;
  }
`;

export const Title = styled.h2`
  font-weight: 400;
  font-size: 48px;
  text-align: center;
  color: #191c19cc;
  margin-bottom: 50px;

  @media (max-width: 1024px) {
    font-size: 36px;
  }

  @media (max-width: 768px) {
    font-size: 32px;
  }

  @media (max-width: 480px) {
    font-size: 28px;
    margin-bottom: 30px;
  }
`;

export const TabsContainer = styled.div`
  display: flex;
  justify-content: center;
  gap: 30px;
  margin-bottom: 90px;
`;

export const Tab = styled.button`
  max-width: 150px;
  padding: 18px 48px;
  border: 1px solid #6c6868;
  background-color: transparent;
  font-weight: 400;
  font-size: 16px;
  text-transform: uppercase;
  color: #727272;
  cursor: pointer;
  &.active {
    background-color: #5c345b;
    color: #ffffff;
  }

  @media (max-width: 768px) {
    padding: 18px 30px;
  }
`;

export const ProductsContainer = styled.div`
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 440px));
  gap: 60px;
  padding: 20px;

  @media (max-width: 768px) {
    grid-template-columns: repeat(2, 1fr);
  }

  @media (max-width: 480px) {
    gap: 20px;
  }
`;

export const ProductCard = styled(Link)`
  display: flex;
  flex-direction: column;
  align-items: center;
  cursor: pointer;
  text-align: center;
  background-color: #ffffff;
  border-bottom: 1px solid #d2609299;
  text-decoration: none;

  &:hover {
    background-color: #fffafc;
  }
`;

export const ImageContainer = styled.div`
  max-width: 320px;
  max-height: 320px;
  height: 100%;
  width: 100%;
  overflow: hidden;
  margin-bottom: 20px;

  @media (max-width: 1024px) {
    max-width: 260px;
    max-height: 260px;
  }
  @media (max-width: 480px) {
    max-width: 150px;
    max-height: 150px;
  }
`;

export const ProductImage = styled.img`
  width: 100%;
  height: 100%;
  object-fit: contain;
  object-position: center;
`;

export const ProductName = styled.h3`
  color: #55484e;
  font-size: 32px;
  font-weight: 400;
  text-transform: uppercase;
  margin-bottom: 10px;

  @media (max-width: 1024px) {
    font-size: 26px;
  }

  @media (max-width: 768px) {
    font-size: 20px;
  }
`;

export const ProductCategory = styled.p`
  color: #726f70;
  font-size: 18px;
  font-weight: 300;
  margin-bottom: 10px;
`;
