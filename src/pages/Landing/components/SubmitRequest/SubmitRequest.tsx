import * as Styles from "./SubmitRequest.styles";

export const SubmitRequest = () => {
  return (
    <Styles.MainContainer>
      <Styles.InnerContainer>
        <Styles.InnerContainerContent>
          <Styles.Text1>
            Ready to kickstart your journey of transformation?
          </Styles.Text1>
          <Styles.Text2>
            We help businesses get from where they are, to where they need to
            be. <br />
            Let’s Connect!
          </Styles.Text2>
        </Styles.InnerContainerContent>
        <Styles.FormWrapper>
          <Styles.FormContainer>
            <Styles.FormGroup>
              <Styles.FormLabel>
                Your Name<span>*</span>
              </Styles.FormLabel>
              <Styles.FormInput type="text" />
            </Styles.FormGroup>
            <Styles.FormGroup>
              <Styles.FormLabel>
                Your Email<span>*</span>
              </Styles.FormLabel>
              <Styles.FormInput type="email" />
            </Styles.FormGroup>
            <Styles.FormGroup>
              <Styles.FormLabel>
                Your Phone<span>*</span>
              </Styles.FormLabel>
              <Styles.FormInput type="tel" />
            </Styles.FormGroup>
            <Styles.FormGroup>
              <Styles.FormLabel>What's your project about</Styles.FormLabel>
              <Styles.FormInput type="text" />
            </Styles.FormGroup>
            <Styles.Terms>
              By submitting your query you agree to Meraab’s <br />
              <a href="#">Privacy Policy</a>
            </Styles.Terms>
            <Styles.FormButton type="submit">Submit</Styles.FormButton>
          </Styles.FormContainer>
        </Styles.FormWrapper>
      </Styles.InnerContainer>
    </Styles.MainContainer>
  );
};
