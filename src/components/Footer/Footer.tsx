import * as Styles from "./Footer.styles";

export const Footer = () => {
  return (
    <Styles.MainContainer>
      <Styles.InnerContainer>
        <Styles.LogoContainer>
          <Styles.Logo src="/images/logo-2.svg" alt="logo" />
        </Styles.LogoContainer>
        <Styles.AboutContainer>
          <Styles.Heading>ABOUT</Styles.Heading>
          <Styles.Link to="/about">About us</Styles.Link>
          <Styles.Link to="/">Contact us</Styles.Link>
          <Styles.Link to="/">Policies</Styles.Link>
          <Styles.Link to="/">Terms and Conditions</Styles.Link>
        </Styles.AboutContainer>
        <Styles.LegalContainer>
          <Styles.Heading>LEGAL</Styles.Heading>
          <Styles.Link to="/">DMCA Policy</Styles.Link>
          <Styles.Link to="/">Privacy Policy</Styles.Link>
          <Styles.Link to="/">Shipping Policy</Styles.Link>
          <Styles.Link to="/">Return and Refund Policy</Styles.Link>
        </Styles.LegalContainer>
        <Styles.SocialContainer>
          <Styles.Heading>SOCIAL</Styles.Heading>
          <Styles.SocialLinks>
            <Styles.Link to="/">
              <Styles.SocialIcon src="/icons/facebook.svg" />
            </Styles.Link>
            <Styles.Link to="/">
              <Styles.SocialIcon src="/icons/instagram.svg" />
            </Styles.Link>
            <Styles.Link to="/">
              <Styles.SocialIcon src="/icons/linkedin.svg" />
            </Styles.Link>
            <Styles.Link to="/">
              <Styles.SocialIcon src="/icons/twitter.svg" />
            </Styles.Link>
          </Styles.SocialLinks>
        </Styles.SocialContainer>
        <Styles.ContactContainer>
          <Styles.Heading>CONTACT</Styles.Heading>
          <Styles.ContactItem>
            <Styles.SocialIcon src="/icons/mobile.svg" />
            <Styles.ContactText>+91 236547892</Styles.ContactText>
          </Styles.ContactItem>
          <Styles.ContactItem>
            <Styles.SocialIcon src="/icons/email.svg" />
            <Styles.ContactText>info@meraab.com</Styles.ContactText>
          </Styles.ContactItem>
          <Styles.ContactItem>
            <Styles.SocialIcon src="/icons/location.svg" />
            <Styles.ContactText>
              Building112, Mohali, <br /> Pin 123456, Punjab
            </Styles.ContactText>
          </Styles.ContactItem>
        </Styles.ContactContainer>
      </Styles.InnerContainer>
      <Styles.RightsReserved>
        © 2025 Meraab All rights reserved.
      </Styles.RightsReserved>
    </Styles.MainContainer>
  );
};
