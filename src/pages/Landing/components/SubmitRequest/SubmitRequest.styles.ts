import styled from "styled-components";

export const MainContainer = styled.div`
  width: 100%;
  padding: 50px;
  @media (max-width: 768px) {
    padding: 20px;
  }
  @media (max-width: 480px) {
    padding: 10px;
  }
`;

export const InnerContainer = styled.div`
  background-color: #f965a6;
  padding: 50px;
  border-radius: 10px;
  position: relative;
  margin: 270px 0px;

  @media (max-width: 768px) {
    margin: 50px 0px;
    padding: 30px;
  }
`;

export const InnerContainerContent = styled.div`
  max-width: 60vw;
  @media (max-width: 768px) {
    max-width: 100%;
  }
`;

export const Text1 = styled.p`
  font-weight: 300;
  font-size: 40px;
  color: white;
  max-width: 50vw;
  @media (max-width: 768px) {
    font-size: 32px;
    max-width: 100%;
  }
`;

export const Text2 = styled.p`
  font-weight: 400;
  color: white;
`;

export const FormWrapper = styled.div`
  max-width: 30vw;
  position: absolute;
  right: 40px;
  top: 0;
  transform: translateY(-25%);
  background-color: white;
  border-radius: 10px;
  padding: 24px;
  box-shadow: 6px 6px 20px 0px #25334b30;
  @media (max-width: 768px) {
    position: initial;
    right: initial;
    top: initial;
    transform: initial;
    margin-top: 40px;
    max-width: 100%;
  }
`;

export const FormContainer = styled.div`
  margin-top: 20px;
  margin-bottom: 20px;
`;

export const FormGroup = styled.div`
  margin-bottom: 20px;
`;

export const FormLabel = styled.label`
  display: block;
  color: #19191980;
  span {
    color: red;
    margin-left: 5px;
  }
`;

export const FormInput = styled.input`
  border: none;
  border-bottom: 1px solid black;
  width: 100%;
  height: 40px;
  font-size: 16px;
  padding: 10px 0px;
  &:focus {
    outline: none;
  }
`;

export const Terms = styled.p`
  font-weight: 400;
  font-size: 15px;
  margin-bottom: 30px;
  color: #19191980;
  a {
    text-decoration: none;
    color: #044db4;
  }
`;

export const FormButton = styled.button`
  display: block;
  margin: auto;
  color: white;
  background-color: #5c345b;
  border-radius: 8px;
  padding: 18px 45px;
  font-weight: 500;
  font-size: 20px;
  text-align: center;
  @media (max-width: 768px) {
    font-size: 16px;
  }
  @media (max-width: 480px) {
    padding: 12px 20px;
  }
`;
