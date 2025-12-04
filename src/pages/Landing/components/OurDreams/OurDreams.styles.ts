import styled from "styled-components";

export const Container = styled.div`
  position: relative;
  width: 100%;
  margin-top: 110px;
  @media (max-width: 768px) {
    margin-top: 50px;
  }
`;

export const Video = styled.video`
  width: 100%;
`;

export const Overlay = styled.div`
  background-color: rgba(0, 0, 0, 0.5);
  position: absolute;
  z-index: 1;
  top: 0;
  left: 0;
  right: 0;
  bottom: 6px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  align-items: center;
  padding: 50px;
  cursor: pointer;

  @media (max-width: 768px) {
    padding: 20px;
  }

  @media (max-width: 480px) {
    padding: 10px;
  }
`;

export const Title = styled.h2`
  font-weight: 400;
  font-size: 48px;
  text-align: center;
  color: #ffffff;

  @media (max-width: 768px) {
    font-size: 30px;
  }

  @media (max-width: 480px) {
    font-size: 18px;
  }
`;

export const SubTitle = styled.p`
  font-weight: 400;
  font-size: 64px;
  color: #ffffff;

  @media (max-width: 768px) {
    font-size: 40px;
  }

  @media (max-width: 480px) {
    font-size: 26px;
  }
`;

export const PlayIcon = styled.img`
  width: 100px;
  height: 100px;
  @media (max-width: 480px) {
    width: 40px;
    height: 40px;
  }
`;
