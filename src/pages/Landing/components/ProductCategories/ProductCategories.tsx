import * as Styles from "./ProductCategories.styles";
import FurnitureImage from "@/assets/product-categories/furniture.jpeg";
import FurnishingImage from "@/assets/product-categories/furnishing.jpeg";
import AccessoriesImage from "@/assets/product-categories/accessories.jpeg";
import WardrobesImage from "@/assets/product-categories/wardrobes.jpeg";

const data = [
  {
    id: 1,
    title: "Furniture",
    image: FurnitureImage,
  },
  {
    id: 2,
    title: "Furnishing",
    image: FurnishingImage,
  },
  {
    id: 3,
    title: "Accessories",
    image: AccessoriesImage,
  },
  {
    id: 4,
    title: "Wardrobes",
    image: WardrobesImage,
  },
];

export const ProductCategories = () => {
  return (
    <Styles.Container>
      <Styles.Title>Product Categories</Styles.Title>
      <Styles.ProductCategoriesContainer>
        {data.map((item) => (
          <Styles.ProductCategory
            key={item.id}
            to={`/products?category=${item.title?.toLowerCase()}`}
          >
            <Styles.ImageContainer>
              <Styles.ProductCategoryImage src={item.image} alt={item.title} />
            </Styles.ImageContainer>
            <Styles.ProductCategoryTitle>
              {item.title}
            </Styles.ProductCategoryTitle>
          </Styles.ProductCategory>
        ))}
      </Styles.ProductCategoriesContainer>
    </Styles.Container>
  );
};
