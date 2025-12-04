import { Link } from "react-router-dom";
import styled from "styled-components";
import { motion } from "motion/react";

export const Container = styled.nav`
  background-color: ${({ theme }) => theme.colors.secondary};
  padding: ${({ theme }) => theme.spacing.medium}px;
  display: flex;
  justify-content: space-between;
  align-items: center;
`;

export const Logo = styled.img`
  width: 75px;
  margin-right: ${({ theme }) => theme.spacing.xxxLarge}px;
  @media (max-width: 1024px) {
    width: 50px;
  }
  @media (max-width: 768px) {
    margin-right: ${({ theme }) => theme.spacing.large}px;
  }
  @media (max-width: 480px) {
    width: 40px;
    margin-right: ${({ theme }) => theme.spacing.small}px;
  }
`;

export const LeftContainer = styled.div`
  display: flex;
  flex: 1;
`;

export const LinkItem = styled(Link)`
  text-decoration: none;
  color: ${({ theme }) => theme.colors.primary};
  margin-right: ${({ theme }) => theme.spacing.xLarge}px;
  @media (max-width: 1023px) {
    display: block;
    margin-right: 0px;
    padding: 10px;
    text-align: right;
    font-size: 20px;
    color: ${({ theme }) => theme.colors.secondary};
    &:hover {
      background-color: ${({ theme }) => theme.colors.secondary};
      color: ${({ theme }) => theme.colors.primary};
    }
  }
`;

export const RightContainer = styled.div`
  display: flex;
  flex: 1;
  justify-content: flex-end;
  margin-left: 30px;
`;

export const MobileNavbar = styled.nav`
  background-color: ${({ theme }) => theme.colors.secondary};
  padding: ${({ theme }) => theme.spacing.medium}px;
  display: flex;
  justify-content: space-between;
  align-items: center;
`;

export const Icon = styled.img`
  width: 30px;
  cursor: pointer;
  @media (max-width: 480px) {
    width: 25px;
  }
`;

export const MobileSlide = styled(motion.div)`
  position: fixed;
  width: 100%;
  top: 0;
  left: 0;
  bottom: 0;
  background-color: ${({ theme }) => theme.colors.primary};
  z-index: 10;
`;

export const SearchContainer = styled.div`
  position: relative;
  max-width: 400px;
  width: 100%;
`;

export const SearchInput = styled.input`
  width: 100%;
  background-color: white;
  border-radius: 16px;
  border: none;
  height: 40px;
  padding: 4px 20px;
  font-size: 16px;
  outline-color: ${({ theme }) => theme.colors.primary};
`;

export const SearchIcon = styled.img`
  position: absolute;
  right: 10px;
  top: 50%;
  transform: translateY(-50%);
`;

export const RightIconsContainer = styled.div`
  display: flex;
  gap: 20px;
  margin-left: ${({ theme }) => theme.spacing.large}px;
  @media (max-width: 480px) {
    margin-left: ${({ theme }) => theme.spacing.small}px;
  }
`;

export const HeaderSection = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  background-color: ${({ theme }) => theme.colors.secondary};
  padding: 24px;
`;

export const ActionsSection = styled.div`
  margin-top: 20px;
  padding: 24px;
`;
