import styled from "styled-components";

export const Container = styled.div`
  max-width: 800px;
  margin: 40px auto;
  @media (max-width: 768px) {
    padding: 20px;
    margin: 20px auto;
  }
  @media (max-width: 480px) {
    padding: 0;
  }
`;

export const InnerContainer = styled.div`
  display: flex;
  align-items: center;
  @media (max-width: 480px) {
    flex-direction: column;
  }
`;

export const ImageWrapper = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 20px;
  border-radius: 8px;
  background-color: #fff7f9;
  margin-right: 40px;
  min-width: 300px;
  @media (max-width: 480px) {
    margin-right: 0;
    margin-bottom: 30px;
  }
`;

export const ImageContainer = styled.div`
  max-width: 252px;
  max-height: 315px;
  width: 100%;
  height: 100%;
  overflow: hidden;
`;

export const Image = styled.img`
  width: 100%;
  height: 100%;
  object-fit: cover;
`;

export const Title = styled.h1`
  font-weight: 500;
  font-size: 52px;
  line-height: 65px;
  margin-bottom: 40px;
  text-align: center;
  @media (max-width: 480px) {
    font-size: 32px;
    line-height: 45px;
    margin-bottom: 20px;
  }
`;

export const Description = styled.p`
  font-weight: 400;
  font-size: 18px;
  line-height: 29px;
  @media (max-width: 480px) {
    padding: 20px;
  }
`;
