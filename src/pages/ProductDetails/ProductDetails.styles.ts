import styled from "styled-components";

export const MainContainer = styled.div``;

export const ProductWrapper = styled.div`
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 20px;
  padding: 40px;
  @media (max-width: 480px) {
    grid-template-columns: repeat(1, 1fr);
    padding: 20px;
  }
`;

export const ImagesWrapper = styled.div``;

export const MainImageContainer = styled.div`
  max-width: 780px;
  max-height: 780px;
  aspect-ratio: 1/1;
  overflow: hidden;
  border: 1px solid #5c345b;
  margin-bottom: 20px;
  padding: 10px;
`;

export const MainImage = styled.img`
  height: 100%;
  width: 100%;
  object-fit: contain;
  object-position: center;
`;

export const ThumbnailImagesWrapper = styled.div`
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 10px;
`;

export const ThumbnailImageContainer = styled.div`
  max-width: 200px;
  max-height: 200px;
  aspect-ratio: 1/1;
  overflow: hidden;
  border: 1px solid #5c345b;
  padding: 10px;
`;

export const ThumbnailImage = styled.img`
  height: 100%;
  width: 100%;
  object-fit: contain;
  object-position: center;
`;

export const DetailsWrapper = styled.div``;

export const Title = styled.h2`
  font-weight: 600;
  font-size: 20px;
  line-height: 20px;
  color: #302f2f;
  margin-bottom: 12px;
`;

export const Subtitle = styled.p`
  font-weight: 400;
  font-size: 18px;
  line-height: 18px;
  color: #797979;
  margin-bottom: 30px;
`;

export const Price = styled.p`
  font-weight: 700;
  font-size: 26px;
  line-height: 26px;
  color: #353434;
  margin-bottom: 8px;
`;

export const Taxnote = styled.p`
  font-weight: 400;
  font-size: 14px;
  line-height: 14px;
  color: #797979;
  margin-bottom: 30px;
`;

export const Button = styled.button`
  width: 100%;
  padding: 16px;
  text-align: center;
  font-size: 22px;
  font-weight: 500;
  background-color: #5c345b;
  color: #fff;
  border-radius: 8px;
  text-transform: uppercase;
  margin-bottom: 30px;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  img {
    width: 24px;
    height: 24px;
    margin-left: 10px;
  }

  @media (max-width: 480px) {
    font-size: 16px;
    img {
      width: 20px;
      height: 20px;
    }
  }
`;

export const DescriptionTitle = styled.p`
  font-weight: 400;
  font-size: 20px;
  line-height: 20px;
  margin-bottom: 24px;
`;

export const Description = styled.div``;

export const ArtisanContainer = styled.div`
  background-color: #fff1f7;
  padding: 30px;
  display: flex;
  gap: 30px;
`;

export const ArtisanDetailsContainer = styled.div``;

export const ArtisanName = styled.p`
  font-weight: 400;
  font-size: 72px;
  line-height: 72px;
  color: #884688;
  margin-bottom: 20px;
  text-transform: uppercase;
`;

export const ArtisanDescription = styled.p`
  font-weight: 400;
  font-size: 22px;
  color: #6d6a6a;
`;

export const ArtisanImageContainer = styled.div`
  max-width: 400px;
  max-height: 400px;
  width: 100%;
  height: 100%;
  aspect-ratio: 1/1;
  overflow: hidden;

  @media (max-width: 1024px) {
  }
`;

export const ArtisanImage = styled.img`
  height: 100%;
  width: 100%;
  object-fit: cover;
  object-position: center;
`;

export const RelatedContainer = styled.div`
  margin-top: 100px;
  padding: 40px;
  @media (max-width: 480px) {
    margin-top: 0px;
    padding: 20px;
  }
`;

export const RelatedTitle = styled.p`
  font-weight: 400;
  font-size: 48px;
  line-height: 48px;
  color: #302f2f;
  margin-bottom: 40px;
  @media (max-width: 480px) {
    font-size: 24px;
    line-height: 24px;
    margin-bottom: 20px;
  }
`;

export const RelatedProductsWrapper = styled.div`
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 20px;
  @media (max-width: 480px) {
    grid-template-columns: repeat(2, 1fr);
  }
`;
