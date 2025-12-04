import * as Styles from "./Collections.styles";
import DiningImage from "@/assets/collections/dining.jpeg";
import LivingImage from "@/assets/collections/living.jpeg";

const data = [
  {
    id: 1,
    image: LivingImage,
    title: "Tradition meets modern living",
    description: "Classic yet modern, the perfect combo.",
    buttonText: "Shop Living Room",
    href: "/products?category=living",
  },
  {
    id: 2,
    image: DiningImage,
    title: "Gather Around Legacy",
    description: "Classic yet modern, the perfect combo.",
    buttonText: "Shop Dining",
    href: "/products?category=dining",
  },
];

export const Collections = () => {
  return (
    <Styles.CollectionsContainer>
      {data.map((item) => (
        <Styles.CollectionCard key={item.id}>
          <Styles.ImageContainer>
            <Styles.Image src={item.image} alt={item.title} />
          </Styles.ImageContainer>
          <Styles.DetailsContainer>
            <Styles.Title>{item.title}</Styles.Title>
            <Styles.Description>{item.description}</Styles.Description>
            <Styles.Button to={item.href}>{item.buttonText}</Styles.Button>
          </Styles.DetailsContainer>
        </Styles.CollectionCard>
      ))}
    </Styles.CollectionsContainer>
  );
};
