import { HeroCarousel } from "./components/HeroCarousel/HeroCarousel";
import { ProductCategories } from "./components/ProductCategories/ProductCategories";
import { Collections } from "./components/Collections/Collections";
import { VisitStore } from "./components/VisitStore/VisitStore";
import { OurDreams } from "./components/OurDreams/OurDreams";
import { NewDrops } from "./components/NewDrops/NewDrops";
import { ArtisanMap } from "./components/ArtisanMap/ArtisanMap";
// import { Blogs } from "./components/Blogs/Blogs";
import { JoinInstagram } from "./components/JoinInstagram/JoinInstagram";
import { SubmitRequest } from "./components/SubmitRequest/SubmitRequest";

export const Landing = () => {
  return (
    <>
      <HeroCarousel />
      <NewDrops />
      <ProductCategories />
      <Collections />
      <VisitStore />
      <OurDreams />
      <ArtisanMap />
      <JoinInstagram />
      <SubmitRequest />
      {/* <Blogs /> */}
    </>
  );
};
