import * as Styles from "./NewDrops.styles";
import { useState } from "react";
import AccessoriesImage from "@/assets/new-drops/accessories.jpeg";
import FoldTableImage from "@/assets/new-drops/fold-table.png";
import CushionImage from "@/assets/new-drops/cushion.jpeg";
import HandwashImage from "@/assets/new-drops/handwash.png";
import LampImage from "@/assets/new-drops/lamp.jpeg";
import SofaImage from "@/assets/new-drops/sofa.jpeg";
import { useWindowSize } from "@/hooks/useWindowSize";

const products = [
  {
    id: 1,
    image: SofaImage,
    title: "Sofa chair",
    subtitle: "Furniture",
  },
  {
    id: 2,
    image: AccessoriesImage,
    title: "Antique accessories",
    subtitle: "Living Room",
  },
  {
    id: 3,
    image: LampImage,
    title: "Bed Room",
    subtitle: "Lamp",
  },
  {
    id: 4,
    image: CushionImage,
    title: "Cushions",
    subtitle: "Living Room",
  },
  {
    id: 5,
    image: HandwashImage,
    title: "Handwash",
    subtitle: "Kitchen Accessories",
  },
  {
    id: 6,
    image: FoldTableImage,
    title: "Folding Table",
    subtitle: "Outdoor",
  },
];

const tabs = [
  { label: "All", value: "all" },
  { label: "Tables", value: "tables" },
  { label: "Lamps", value: "lamps" },
  { label: "Chairs", value: "chairs" },
];

export const NewDrops = () => {
  const [activeTab, setActiveTab] = useState("all");
  const { isMobile } = useWindowSize();

  return (
    <Styles.Container>
      <Styles.Title>New Drops</Styles.Title>
      {!isMobile && (
        <Styles.TabsContainer>
          {tabs.map((tab) => (
            <Styles.Tab
              key={tab.value}
              onClick={() => setActiveTab(tab.value)}
              className={activeTab === tab.value ? "active" : ""}
            >
              {tab.label}
            </Styles.Tab>
          ))}
        </Styles.TabsContainer>
      )}
      <Styles.ProductsContainer>
        {products.map((product) => (
          <Styles.ProductCard key={product.id} to={`/products`}>
            <Styles.ImageContainer>
              <Styles.ProductImage src={product.image} alt={product.title} />
            </Styles.ImageContainer>
            <Styles.ProductName>{product.title}</Styles.ProductName>
            <Styles.ProductCategory>{product.subtitle}</Styles.ProductCategory>
          </Styles.ProductCard>
        ))}
      </Styles.ProductsContainer>
    </Styles.Container>
  );
};
