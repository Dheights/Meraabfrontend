import * as Styles from "./VisitStore.styles";
import VisitStoreImage from "@/assets/visit-store.jpg";

export const VisitStore = () => {
  return (
    <Styles.VisitStoreContainer>
      <Styles.DetailsContainer>
        <Styles.Title>GENUINELY FRESH WAY OF THINKING</Styles.Title>
        <Styles.Description>
          Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
          eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad
          minim veniam, quis nostrud exercitation ullamco laboris nisi ut
          aliquip ex ea commodo consequat. Duis aute irure dolor in
          reprehenderit in voluptate
        </Styles.Description>
        <Styles.Button to="/products">Shop now</Styles.Button>
      </Styles.DetailsContainer>
      <Styles.ImageContainer>
        <Styles.Image src={VisitStoreImage} alt="Visit Store" />
      </Styles.ImageContainer>
    </Styles.VisitStoreContainer>
  );
};
