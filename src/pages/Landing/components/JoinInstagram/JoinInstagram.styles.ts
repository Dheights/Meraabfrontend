import styled from "styled-components";

export const JoinInstagramContainer = styled.div`
  margin-top: 100px;
  padding: 20px;
  @media screen and (max-width: 480px) {
    padding: 10px;
    margin-top: 50px;
  }
`;

export const Title = styled.h2`
  font-weight: 400;
  font-size: 48px;
  text-align: center;
  margin-bottom: 50px;
  @media (max-width: 768px) {
    font-size: 32px;
  }

  @media (max-width: 480px) {
    font-size: 28px;
    margin-bottom: 30px;
  }
`;

export const CardsContainer = styled.div`
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 20px;

  @media screen and (max-width: 768px) {
    gap: 10px;
  }

  @media screen and (max-width: 480px) {
    grid-template-columns: repeat(2, 1fr);
  }
`;

export const Card = styled.div`
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 10px;
  border: 1px solid #d2609299;
`;

export const ImageContainer = styled.div`
  max-width: 320px;
  max-height: 320px;
  overflow: hidden;
  margin-bottom: 20px;
  @media screen and (max-width: 768px) {
    max-width: 150px;
    max-height: 150px;
  }
  @media screen and (max-width: 480px) {
    width: 250px;
    height: 250px;
  }
`;

export const Image = styled.img`
  width: 100%;
  height: 100%;
  object-fit: contain;
  object-position: center;
`;

export const CardTitle = styled.h3`
  text-align: center;
  font-weight: 400;
  font-size: 20px;
  margin-top: 20px;
`;
