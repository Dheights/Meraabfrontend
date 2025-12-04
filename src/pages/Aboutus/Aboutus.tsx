import * as Styles from "./Aboutus.styles";

export const Aboutus = () => {
  return (
    <Styles.Container>
      <Styles.Title>About Us</Styles.Title>
      <Styles.InnerContainer>
        <Styles.ImageWrapper>
          <Styles.ImageContainer>
            <Styles.Image src="/images/logo-2.svg" alt="logo" />
          </Styles.ImageContainer>
        </Styles.ImageWrapper>
        <Styles.Description>
          Welcome to Meraab, where art meets craftsmanship. We bring you
          timeless furniture inspired by the rich artistic heritage of India —
          handcrafted by skilled artisans from across the country. Each piece
          tells a story of tradition, culture, and creativity, blending classic
          Indian artistry with modern design.
          <br />
          <br />
          From the royal carvings of Rajasthan to the elegant woodwork of
          Kerala, our collection celebrates India’s diverse craftsmanship.
          Whether you’re looking to elevate your living space or add a touch of
          heritage to your home, our furniture is designed to bring warmth,
          beauty, and soul into every corner.
          <br />
          <br />
          At Meraab, we believe furniture is more than just décor — it’s an
          expression of art, passion, and identity. Discover the artistry of
          India. Live beautifully.
        </Styles.Description>
      </Styles.InnerContainer>
    </Styles.Container>
  );
};
