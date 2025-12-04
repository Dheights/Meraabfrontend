import { Link } from "react-router-dom";
import styled from "styled-components";

export const MainContainer = styled.div`
  background-image: url("images/blogs-bg.png");
  background-size: cover;
  background-position: center;
  background-repeat: no-repeat;
  margin-top: 100px;
`;

export const Title = styled.h2`
  font-weight: 400;
  font-size: 48px;
  text-align: center;
  padding-top: 60px;
`;

export const Container = styled.div`
  display: flex;
  padding-top: 60px;
  padding-bottom: 60px;
  align-items: flex-start;
`;

export const LeftImageContainer = styled.div`
  width: 50%;
  overflow: hidden;
`;

export const LeftImage = styled.img`
  transform: rotateY(180deg);
  width: 100%;
`;

export const RightCard = styled.div`
  background-color: #c96e96;
  padding: 30px;
  max-width: 40%;
  margin-left: auto;
  margin-right: 50px;
  color: white;
`;

export const Text1 = styled.p`
  font-weight: 400;
  font-size: 30px;
  margin-bottom: 10px;
`;

export const Text2 = styled.p`
  font-weight: 400;
  font-size: 50px;
  text-transform: uppercase;
  margin-bottom: 10px;
  @media screen and (max-width: 768px) {
    font-size: 30px;
  }
`;

export const Text3 = styled.p`
  font-weight: 500;
  font-size: 18px;
  margin-bottom: 40px;
`;

export const Button = styled(Link)`
  display: inline-block;
  padding: 18px 45px;
  border-radius: 8px;
  background-color: #ffffff;
  color: #c96e96;
  font-weight: 500;
  font-size: 20px;
  text-transform: uppercase;
  text-decoration: none;
`;
