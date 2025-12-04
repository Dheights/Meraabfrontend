import { Link } from "react-router-dom";
import styled from "styled-components";

export const CarouselContainer = styled.div`
  & .slick-dots {
    bottom: 5%;
    li {
      margin-right: 6px;
      button::before {
        font-size: 24px;
        color: white;
        opacity: 1;
      }
      &.slick-active {
        button::before {
          color: ${({ theme }) => theme.colors.pink};
        }
      }
      @media (max-width: 480px) {
        margin-right: 3px;
        button::before {
          font-size: 18px;
        }
      }
    }
  }
`;

export const Container = styled.div`
  position: relative;
`;

export const ImageContainer = styled.div`
  width: 100vw;
  aspect-ratio: 16 / 9;
`;

export const Image = styled.img`
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center;
`;

export const DetailsContainer = styled.div`
  background: radial-gradient(
    90.16% 143.01% at 15.32% 21.04%,
    rgba(165, 239, 255, 0.2) 0%,
    rgba(110, 191, 244, 0.0447917) 77.08%,
    rgba(70, 144, 213, 0) 100%
  );
  border: 2px solid transparent;
  border-image: radial-gradient(
      80.38% 222.5% at -13.75% -12.36%,
      #98f9ff 0%,
      rgba(255, 255, 255, 0) 100%
    ),
    radial-gradient(
        80.69% 208.78% at 108.28% 112.58%,
        #eabfff 0%,
        rgba(135, 38, 183, 0) 100%
      )
      1;

  border-image-slice: 1;
  box-shadow: 2px 16px 18.5px 0px #00000017;
  backdrop-filter: blur(24px);
  color: ${({ theme }) => theme.text.white};
  position: absolute;
  right: 3%;
  bottom: 10%;
  max-width: 650px;
  border-radius: 8px;
  padding: 20px;
  h3 {
    font-weight: 300;
    font-size: 28px;
  }

  h1 {
    font-weight: 400;
    font-size: 100px;
  }

  @media (max-width: 1280px) {
    max-width: 550px;
    h3 {
      font-size: 26px;
    }
    h1 {
      font-size: 80px;
    }
  }

  @media (max-width: 1024px) {
    right: 2%;
    bottom: 10%;
    max-width: 450px;
    h3 {
      font-size: 24px;
    }
    h1 {
      font-size: 60px;
    }
  }

  @media (max-width: 768px) {
    max-width: 370px;
    h3 {
      font-size: 20px;
    }
    h1 {
      font-size: 40px;
    }
  }
  @media (max-width: 480px) {
    display: none;
  }
`;

export const Button = styled(Link)`
  display: inline-block;
  background-color: ${({ theme }) => theme.colors.white};
  color: ${({ theme }) => theme.text.primary};
  border: none;
  padding: 10px 20px;
  cursor: pointer;
  margin-top: 20px;
  text-decoration: none;
`;

export const CarouselSliderButtonContainer = styled.div`
  position: absolute;
  right: 50%;
  bottom: 5%;
  transform: translateX(50%);
  display: flex;
  gap: 20px;
`;

export const CarouselSliderButton = styled.button`
  background-color: white;
  border: none;
  border-radius: 50%;
  padding: 10px;
  cursor: pointer;
`;
