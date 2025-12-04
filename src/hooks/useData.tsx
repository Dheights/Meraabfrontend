import FurnitureImage from "@/assets/product-categories/furniture.jpeg";
import FurnishingImage from "@/assets/product-categories/furnishing.jpeg";
import AccessoriesImage from "@/assets/product-categories/accessories.jpeg";
import WardrobesImage from "@/assets/product-categories/wardrobes.jpeg";
import LampImage from "@/assets/new-drops/lamp.jpeg";
import SofaImage from "@/assets/new-drops/sofa.jpeg";

export const useData = () => {
  return [
    {
      id: 1,
      image: SofaImage,
      title: "Rockett St George Luxe Needlecord Velvet Burnt Sienna ",
      price: 42898,
      subtitle: "(Single Size, Columbian Walnut Finish)",
      description:
        "A steadfast sidekick, available in an array of neutral upholstery, makes this swivel/glider armchair a trusted seating choice.",
    },
    {
      id: 2,
      image: AccessoriesImage,
      title: "Accessories",
      price: 12898,
      subtitle: "",
      description: "",
    },
    {
      id: 3,
      image: LampImage,
      title: "Lamp",
      price: 22898,
      subtitle: "",
      description: "",
    },
    {
      id: 4,
      image: FurnitureImage,
      title: "Furniture",
      price: 32898,
      subtitle: "",
      description: "",
    },
    {
      id: 5,
      image: FurnishingImage,
      title: "Furnishing",
      price: 42898,
      subtitle: "",
      description: "",
    },
    {
      id: 6,
      image: WardrobesImage,
      title: "Wardrobes",
      price: 52898,
      subtitle: "",
      description: "",
    },
  ];
};
