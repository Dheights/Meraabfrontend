import styled from "styled-components";

export const Container = styled.div`
  display: flex;
  max-height: 800px;
  overflow: hidden;
`;

export const Title = styled.h2`
  font-weight: 400;
  font-size: 48px;
  text-align: center;
  color: #191c19cc;
  margin-bottom: 50px;
  margin-top: 110px;

  @media (max-width: 768px) {
    margin: 30px 0;
  }

  @media (max-width: 480px) {
    font-size: 24px;
  }
`;

export const LeftContainer = styled.div`
  width: 25%;
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  @media (max-width: 768px) {
    display: none;
  }
`;

export const Image = styled.img`
  height: 250px;
  width: 100%;
`;

export const StateName = styled.div`
  font-size: 20px;
  padding: 20px;
  font-weight: 600;
  color: white;
  background-color: #c96e96;
  display: flex;
  align-items: center;
  justify-content: center;
  text-align: center;
`;

export const RightContainer = styled.div`
  width: 75%;
  @media (max-width: 768px) {
    width: 100vw;
    height: 100vw;
  }
`;

export const MapContainer = styled.div`
  height: 100%;
`;
