import styled from "styled-components";
import { Link } from "react-router-dom";

export const VisitStoreContainer = styled.div`
  display: flex;
  background-color: #5c345b;
  margin-top: 110px;
  margin-left: 50px;
  @media (max-width: 1024px) {
    margin-top: 50px;
    margin-left: 20px;
  }
  @media (max-width: 480px) {
    flex-direction: column-reverse;
    margin-left: 0;
    margin-top: 30px;
  }
`;

export const DetailsContainer = styled.div`
  padding: 80px 50px;
  @media (max-width: 768px) {
    padding: 50px 20px;
  }
  @media (max-width: 480px) {
    padding: 20px;
  }
`;

export const Title = styled.h2`
  font-weight: 400;
  font-size: 50px;
  color: #ffffff;
  @media (max-width: 1024px) {
    font-size: 40px;
  }
  @media (max-width: 768px) {
    font-size: 30px;
  }
`;

export const Description = styled.p`
  font-weight: 400;
  font-size: 18px;
  line-height: 24px;
  color: #ffffff;
  margin: 40px 0;
  @media (max-width: 480px) {
    margin: 20px 0;
    font-size: 16px;
  }
`;

export const Button = styled(Link)`
  display: inline-block;
  padding: 18px 45px;
  border-radius: 8px;
  background-color: #ffffff;
  color: #5c345b;
  font-weight: 500;
  font-size: 20px;
  text-transform: uppercase;
  text-decoration: none;
  @media (max-width: 768px) {
    font-size: 16px;
  }
  @media (max-width: 480px) {
    padding: 12px 20px;
  }
`;

export const ImageContainer = styled.div`
  max-width: 100%;
  aspect-ratio: 128 / 109;
  overflow: hidden;
`;

export const Image = styled.img`
  height: 100%;
  width: 100%;
  object-fit: cover;
  object-position: center;
`;
