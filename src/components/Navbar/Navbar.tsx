import { Link, useLocation } from "react-router-dom";
import * as Styles from "./Navbar.styles";
import { useWindowSize } from "@/hooks/useWindowSize";
import { useState } from "react";
import { AnimatePresence } from "motion/react";
import { useLocalState } from "@/store/hooks";

const DesktopNavbar = () => {
  const [searchQuery, setSearchQuery] = useLocalState("searchQuery", "");
  const { pathname } = useLocation();
  const showSearch = pathname === "/products";
  return (
    <Styles.Container>
      <Link to="/">
        <Styles.Logo src="/logo.svg" alt="Logo" />
      </Link>
      <Styles.LeftContainer>
        <Styles.LinkItem to="/products?category=furniture">
          Furniture
        </Styles.LinkItem>
        <Styles.LinkItem to="/products?category=furnishing">
          Furnishing
        </Styles.LinkItem>
        <Styles.LinkItem to="/products?category=accessories">
          Accessories
        </Styles.LinkItem>
        <Styles.LinkItem to="/products?category=wardrobes">
          Wardrobes
        </Styles.LinkItem>
      </Styles.LeftContainer>
      {showSearch ? (
        <Styles.SearchContainer>
          <Styles.SearchInput
            placeholder="Search products"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
          <Styles.SearchIcon src="/icons/search.svg" />
        </Styles.SearchContainer>
      ) : null}
      <Styles.RightContainer>
        <Styles.LinkItem to="/login">Login</Styles.LinkItem>
        <Styles.LinkItem to="/register">Register</Styles.LinkItem>
      </Styles.RightContainer>
    </Styles.Container>
  );
};

const MobileNavbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useLocalState("searchQuery", "");
  const { pathname } = useLocation();
  const showSearch = pathname === "/products";

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  return (
    <>
      <Styles.MobileNavbar>
        <Link to="/">
          <Styles.Logo src="/logo.svg" alt="Logo" />
        </Link>
        {showSearch ? (
          <Styles.SearchContainer>
            <Styles.SearchInput
              placeholder="Search products"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
            <Styles.SearchIcon src="/icons/search.svg" />
          </Styles.SearchContainer>
        ) : null}
        <Styles.RightIconsContainer>
          <Styles.Icon src="/icons/shopping-cart.svg" />
          <Styles.Icon src="/icons/menu.svg" onClick={toggleMenu} />
        </Styles.RightIconsContainer>
      </Styles.MobileNavbar>
      <AnimatePresence>
        {isMenuOpen ? (
          <Styles.MobileSlide
            initial={{ right: -100, opacity: 0.5 }}
            animate={{ right: 0, opacity: 1 }}
            exit={{ right: -100, opacity: 0.5 }}
            onClick={toggleMenu}
          >
            <Styles.HeaderSection>
              <Link to="/">
                <Styles.Logo src="/logo.svg" alt="Logo" />
              </Link>
              <Styles.Icon src="/icons/close-x.svg" />
            </Styles.HeaderSection>
            <Styles.ActionsSection>
              <Styles.LinkItem to="/products?category=furniture">
                Furniture
              </Styles.LinkItem>
              <Styles.LinkItem to="/products?category=furnishing">
                Furnishing
              </Styles.LinkItem>
              <Styles.LinkItem to="/products?category=accessories">
                Accessories
              </Styles.LinkItem>
              <Styles.LinkItem to="/products?category=wardrobes">
                Wardrobes
              </Styles.LinkItem>
            </Styles.ActionsSection>
            <Styles.ActionsSection>
              <Styles.LinkItem to="/login">Login</Styles.LinkItem>
              <Styles.LinkItem to="/register">Register</Styles.LinkItem>
            </Styles.ActionsSection>
          </Styles.MobileSlide>
        ) : null}
      </AnimatePresence>
    </>
  );
};

export const Navbar = () => {
  const { isDesktop } = useWindowSize();

  return isDesktop ? <DesktopNavbar /> : <MobileNavbar />;
};
