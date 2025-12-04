import HeroImage1 from "@/assets/hero/hero-1.jpeg";
import HeroImage2 from "@/assets/hero/hero-2.jpeg";
import * as Styles from "./HeroCarousel.styles";
import Slider from "react-slick";

const settings = {
  dots: true,
  infinite: true,
  speed: 500,
  slidesToShow: 1,
  slidesToScroll: 1,
  arrows: false,
};

const HeroCarouselData = [
  {
    id: 1,
    image: HeroImage1,
    heading: "Furniture",
    subHeading: "Light form and soul",
    description:
      "Lorem ipsum dolor sit amet consectetur adipisicing elit. Vero optio ipsum quis. Sit fuga, temporibus praesentium tempora a ullam voluptates. Unde placeat enim quod soluta est sed vitae nisi excepturi!",
    button: "Shop Now",
  },
  {
    id: 2,
    image: HeroImage2,
    heading: "Furniture",
    subHeading: "Light form and soul",
    description:
      "Lorem ipsum dolor sit amet consectetur adipisicing elit. Vero optio ipsum quis. Sit fuga, temporibus praesentium tempora a ullam voluptates. Unde placeat enim quod soluta est sed vitae nisi excepturi!",
    button: "Shop Now",
  },
];

export const HeroCarousel = () => {
  return (
    <Styles.CarouselContainer>
      <Slider {...settings}>
        {HeroCarouselData.map((item) => (
          <Styles.Container>
            <Styles.ImageContainer>
              <Styles.Image src={item.image} alt="Hero" />
            </Styles.ImageContainer>
            <Styles.DetailsContainer>
              <h3>{item.subHeading}</h3>
              <h1>{item.heading}</h1>
              <p>{item.description}</p>
              <Styles.Button to="/products">{item.button}</Styles.Button>
            </Styles.DetailsContainer>
          </Styles.Container>
        ))}
      </Slider>
    </Styles.CarouselContainer>
  );
};
