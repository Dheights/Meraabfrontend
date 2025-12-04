import { Link as RouterLink } from "react-router-dom";
import styled from "styled-components";

export const MainContainer = styled.footer`
  width: 100%;
  color: white;
  background-color: #5c345b;
`;

export const InnerContainer = styled.div`
  padding: 50px;
  display: grid;
  grid-template-columns: repeat(5, 1fr);
  gap: 50px;
  @media (max-width: 1024px) {
    grid-template-columns: repeat(3, 1fr);
  }
  @media (max-width: 600px) {
    grid-template-columns: repeat(1, 1fr);
    text-align: center;
  }
`;

export const RightsReserved = styled.p`
  color: white;
  background-color: #420640;
  text-align: center;
  padding: 10px;
`;

export const LogoContainer = styled.div`
  max-width: 150px;
  @media (max-width: 1024px) {
    grid-row: 1 / span 2;
  }
  @media (max-width: 600px) {
    margin: auto;
  }
`;

export const Logo = styled.img`
  width: 100%;
  object-fit: cover;
`;

export const Heading = styled.p`
  font-weight: 500;
  font-size: 14px;
`;

export const Link = styled(RouterLink)`
  text-decoration: none;
  color: white;
`;

export const AboutContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 10px;
`;

export const LegalContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 10px;
`;

export const SocialContainer = styled.div``;

export const SocialLinks = styled.div`
  display: flex;
  gap: 10px;
  margin-top: 10px;
  @media (max-width: 600px) {
    justify-content: center;
  }
`;

export const SocialIcon = styled.img`
  width: 25px;
  height: 25px;
`;

export const ContactContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 10px;
  @media (max-width: 600px) {
    align-items: center;
  }
`;

export const ContactItem = styled.div`
  display: flex;
  gap: 10px;
`;

export const ContactText = styled.p``;
