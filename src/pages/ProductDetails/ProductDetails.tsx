import { Navigate, useParams } from "react-router-dom";
import { BlocksRenderer } from "@strapi/blocks-react-renderer";
import { ProductCard } from "../ProductsList/ProductCard/ProductCard";

import * as Styles from "./ProductDetails.styles";
import { useProducts } from "@/store/hooks";
import { Loader } from "@/components/Loader/Loader";

function sendWhatsAppMessage(title: string) {
  const phoneNumber = "+917042500716";
  const message = `Hello, I'm interested in ${title}!`;

  // Encode the message to ensure proper URL formatting
  const encodedMessage = encodeURIComponent(message);

  // Construct the WhatsApp URL
  const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodedMessage}`;

  // Open the URL in a new tab/window
  window.open(whatsappUrl, "_blank");
}

export const ProductDetails = () => {
  const { id } = useParams();
  const { data, isLoading } = useProducts();
  console.log("%%%%%%%%%", data);
  const product = data?.data?.filter(
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    (product: any) => product.id === Number(id)
  );

  console.log("&&&&&&&&", product);

  if (isLoading) return <Loader />;

  if (!product) {
    return <Navigate to="/" />;
  }
  return (
    <Styles.MainContainer>
      <Styles.ProductWrapper>
        {/* product images */}
        <Styles.ImagesWrapper>
          <Styles.MainImageContainer>
            <Styles.MainImage
              src={product[0].images[0].url}
              alt={product[0].title}
            />
          </Styles.MainImageContainer>
          <Styles.ThumbnailImagesWrapper>
            {/* eslint-disable-next-line @typescript-eslint/no-explicit-any */}
            {product[0].images?.map((image: any) => (
              <Styles.ThumbnailImageContainer key={image.id}>
                <Styles.ThumbnailImage src={image.url} alt={product[0].title} />
              </Styles.ThumbnailImageContainer>
            ))}
          </Styles.ThumbnailImagesWrapper>
        </Styles.ImagesWrapper>
        {/* product details */}
        <Styles.DetailsWrapper>
          <Styles.Title>{product[0].title}</Styles.Title>
          <Styles.Subtitle>{product[0].subTitle}</Styles.Subtitle>
          <Styles.Price>₹ {product[0].price}</Styles.Price>
          <Styles.Taxnote>(inclusive of all taxes)</Styles.Taxnote>
          <Styles.Button onClick={() => sendWhatsAppMessage(product[0].title)}>
            contact to buy <img src="/icons/whatsapp.svg" alt="whatsapp" />
          </Styles.Button>
          <Styles.DescriptionTitle>Description</Styles.DescriptionTitle>
          <Styles.Description>
            <BlocksRenderer content={product[0].description} />
          </Styles.Description>
        </Styles.DetailsWrapper>
      </Styles.ProductWrapper>
      {/* artisan */}
      <Styles.ArtisanContainer>
        <Styles.ArtisanDetailsContainer>
          <Styles.ArtisanName>History Of artisan profile</Styles.ArtisanName>
          <Styles.ArtisanDescription>
            <BlocksRenderer content={product[0].artisanProfileDescription} />
          </Styles.ArtisanDescription>
        </Styles.ArtisanDetailsContainer>
        <Styles.ArtisanImageContainer>
          <Styles.ArtisanImage
            src={product[0]?.artisanProfileImage?.url || "/images/artisan.jpg"}
            alt={product[0].title}
          />
        </Styles.ArtisanImageContainer>
      </Styles.ArtisanContainer>
      <Styles.RelatedContainer>
        <Styles.RelatedTitle>Related Products</Styles.RelatedTitle>
        <Styles.RelatedProductsWrapper>
          {/* eslint-disable-next-line @typescript-eslint/no-explicit-any */}
          {data?.data?.slice(1, 5).map((product: any) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </Styles.RelatedProductsWrapper>
      </Styles.RelatedContainer>
    </Styles.MainContainer>
  );
};
