import * as Styles from "./ArtisanMap.styles";
import AccessoriesImage from "@/assets/product-categories/accessories.jpeg";
import FurnitureImage from "@/assets/product-categories/furniture.jpeg";
import FurnishingImage from "@/assets/product-categories/furnishing.jpeg";
import WardrobesImage from "@/assets/product-categories/wardrobes.jpeg";
import { Map } from "./Map";

export const ArtisanMap = () => {
  return (
    <>
      <Styles.Title>The Artisan Map</Styles.Title>
      <Styles.Container>
        <Styles.LeftContainer>
          <Styles.Image src={AccessoriesImage} />
          <Styles.StateName>Jammu and Kashmir</Styles.StateName>

          <Styles.StateName>Kerala</Styles.StateName>
          <Styles.Image src={FurnitureImage} />

          <Styles.Image src={FurnishingImage} />
          <Styles.StateName>Madhya Pradesh</Styles.StateName>

          <Styles.StateName>Uttar Pradesh</Styles.StateName>
          <Styles.Image src={WardrobesImage} />
        </Styles.LeftContainer>
        <Styles.RightContainer>
          <Map />
        </Styles.RightContainer>
      </Styles.Container>
    </>
  );
};
