import * as Styles from "./JoinInstagram.styles";

import FoldTableImage from "@/assets/new-drops/fold-table.png";
import HandwashImage from "@/assets/new-drops/handwash.png";
import LampImage from "@/assets/new-drops/lamp.jpeg";
import SofaImage from "@/assets/new-drops/sofa.jpeg";

const products = [
  {
    id: 1,
    image: SofaImage,
    title: "Sofa chair",
  },
  {
    id: 2,
    image: LampImage,
    title: "Lamp",
  },
  {
    id: 5,
    image: HandwashImage,
    title: "Handwash",
  },
  {
    id: 6,
    image: FoldTableImage,
    title: "Folding Table",
  },
];

export const JoinInstagram = () => {
  return (
    <Styles.JoinInstagramContainer>
      <Styles.Title>Join Our Instagram</Styles.Title>
      <Styles.CardsContainer>
        {products.map((product) => (
          <Styles.Card key={product.id}>
            <Styles.ImageContainer>
              <Styles.Image src={product.image} alt={product.title} />
            </Styles.ImageContainer>
            <Styles.CardTitle>{product.title}</Styles.CardTitle>
          </Styles.Card>
        ))}
      </Styles.CardsContainer>
    </Styles.JoinInstagramContainer>
  );
};
