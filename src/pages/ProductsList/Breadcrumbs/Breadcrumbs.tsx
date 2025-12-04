import { useSearchParams } from "react-router-dom";
import styled from "styled-components";

const Container = styled.div`
  display: flex;
  gap: 10px;
`;

const BreadcrumbItem = styled.div`
  color: #5c345b;
  text-transform: capitalize;
`;

export const Breadcrumbs = () => {
  const [searchParams] = useSearchParams();
  const category = searchParams.get("category");
  return (
    <Container>
      <BreadcrumbItem>Home</BreadcrumbItem>
      <BreadcrumbItem>
        {" > "}
        {category ?? "All"}
      </BreadcrumbItem>
    </Container>
  );
};
