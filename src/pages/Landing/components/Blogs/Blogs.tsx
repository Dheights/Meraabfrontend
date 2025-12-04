import * as Styles from "./Blogs.styles";

export const Blogs = () => {
  return (
    <Styles.MainContainer>
      <Styles.Title>Blogs</Styles.Title>
      <Styles.Container>
        <Styles.LeftImageContainer>
          <Styles.LeftImage src="images/blogs-chair.png" />
        </Styles.LeftImageContainer>
        <Styles.RightCard>
          <Styles.Text1>Our Story</Styles.Text1>
          <Styles.Text2>
            Human <br /> Stories & Ideas
          </Styles.Text2>
          <Styles.Text3>
            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
            eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim
            ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut
            aliquip ex ea commodo consequat. Duis aute irure dolor in
            reprehenderit in voluptate
          </Styles.Text3>
          <Styles.Button to="/blogs">Read More</Styles.Button>
        </Styles.RightCard>
      </Styles.Container>
    </Styles.MainContainer>
  );
};
