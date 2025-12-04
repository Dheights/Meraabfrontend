import { Link } from "react-router-dom";
import styled from "styled-components";

export const CollectionsContainer = styled.div`
  margin-top: 100px;
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 50px;
  @media (max-width: 480px) {
    grid-template-columns: repeat(1, 1fr);
    padding: 20px;
    margin-top: 30px;
  }
`;

export const CollectionCard = styled.div`
  width: 100%;
`;

export const ImageContainer = styled.div`
  max-width: 100%;
  aspect-ratio: 1.35 / 1;
  overflow: hidden;
  @media (max-width: 480px) {
    max-width: 100%;
  }
`;

export const Image = styled.img`
  height: 100%;
  width: 100%;
  object-fit: cover;
  object-position: center;
`;

export const DetailsContainer = styled.div`
  padding: 20px;
`;

export const Title = styled.h2`
  font-weight: 400;
  font-size: 35px;
  line-height: 100%;
  margin-bottom: 10px;
  @media (max-width: 768px) {
    font-size: 25px;
  }
  @media (max-width: 480px) {
    font-size: 20px;
  }
`;

export const Description = styled.p`
  font-weight: 400;
  font-size: 25px;
  line-height: 100%;
  margin-bottom: 30px;
  @media (max-width: 768px) {
    font-size: 20px;
  }
  @media (max-width: 480px) {
    font-size: 16px;
  }
`;

export const Button = styled(Link)`
  display: inline-block;
  padding: 18px 45px;
  background-color: #5c345b;
  text-decoration: none;
  font-weight: 500;
  font-size: 20px;

  text-transform: uppercase;
  color: #fff;
  @media (max-width: 768px) {
    font-size: 16px;
  }
  @media (max-width: 480px) {
    padding: 12px 20px;
  }
`;
