import styled from "styled-components";

const Container = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  min-height: 300px;
  width: 100%;
`;

export const Loader = () => {
  return (
    <Container>
      <img src="/icons/loader.svg" alt="loader" />
    </Container>
  );
};
