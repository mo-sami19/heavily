import React from 'react';
import { Link } from 'react-router-dom';
import styled from 'styled-components';
import { useTranslation } from 'react-i18next';
import { Facebook, Instagram, Twitter, Youtube, Mail, Phone, MapPin } from 'lucide-react';

const FooterContainer = styled.footer`
  background: ${props => props.theme.colors.secondary};
  color: ${props => props.theme.colors.white};
  padding: ${props => props.theme.spacing['3xl']} 0 ${props => props.theme.spacing.lg};
`;

const FooterContent = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 ${props => props.theme.spacing.lg};
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: ${props => props.theme.spacing['2xl']};

  @media (max-width: ${props => props.theme.breakpoints.lg}) {
    grid-template-columns: repeat(2, 1fr);
  }

  @media (max-width: ${props => props.theme.breakpoints.md}) {
    grid-template-columns: 1fr;
    gap: ${props => props.theme.spacing.xl};
  }
`;

const FooterSection = styled.div`
  h3 {
    font-family: ${props => props.theme.fonts.heading};
    font-size: ${props => props.theme.fontSizes.xl};
    font-weight: ${props => props.theme.fontWeights.semibold};
    margin-bottom: ${props => props.theme.spacing.lg};
    color: ${props => props.theme.colors.accent};
  }

  p {
    margin-bottom: ${props => props.theme.spacing.md};
    line-height: 1.6;
    color: ${props => props.theme.colors.gray[300]};
  }
`;

const FooterLinks = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${props => props.theme.spacing.md};
`;

const FooterLink = styled(Link)`
  color: ${props => props.theme.colors.gray[300]};
  text-decoration: none;
  transition: ${props => props.theme.transitions.fast};

  &:hover {
    color: ${props => props.theme.colors.accent};
  }
`;

const SocialLinks = styled.div`
  display: flex;
  gap: ${props => props.theme.spacing.md};
  margin-top: ${props => props.theme.spacing.lg};
`;

const SocialLink = styled.a`
  display: flex;
  align-items: center;
  justify-content: center;
  width: 40px;
  height: 40px;
  background: ${props => props.theme.colors.gray[800]};
  border-radius: ${props => props.theme.borderRadius.md};
  color: ${props => props.theme.colors.white};
  text-decoration: none;
  transition: ${props => props.theme.transitions.fast};

  &:hover {
    background: ${props => props.theme.colors.accent};
    transform: translateY(-2px);
  }
`;


const ContactInfo = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${props => props.theme.spacing.md};
  margin-top: ${props => props.theme.spacing.lg};
`;

const ContactItem = styled.div`
  display: flex;
  align-items: center;
  gap: ${props => props.theme.spacing.md};
  color: ${props => props.theme.colors.gray[300]};

  svg {
    color: ${props => props.theme.colors.accent};
  }
`;

const FooterBottom = styled.div`
  border-top: 1px solid ${props => props.theme.colors.gray[800]};
  margin-top: ${props => props.theme.spacing['2xl']};
  padding-top: ${props => props.theme.spacing.lg};
  text-align: center;
  color: ${props => props.theme.colors.gray[400]};
  font-size: ${props => props.theme.fontSizes.sm};
`;

const Logo = styled.div`
  font-family: ${props => props.theme.fonts.heading};
  font-size: ${props => props.theme.fontSizes['2xl']};
  font-weight: ${props => props.theme.fontWeights.bold};
  margin-bottom: ${props => props.theme.spacing.md};
  
  span {
    color: ${props => props.theme.colors.accent};
  }
`;

const Footer = () => {
  const { t } = useTranslation();


  return (
    <FooterContainer>
      <FooterContent>
        <FooterSection>
          <Logo>
            Hel<span>vya</span>
          </Logo>
          <p>
            Discover the world of luxury cosmetics with our premium collection of beauty products. 
            We bring you the finest skincare, makeup, haircare, and fragrances from around the globe.
          </p>
          <SocialLinks>
            <SocialLink href="https://facebook.com" target="_blank" rel="noopener noreferrer">
              <Facebook size={20} />
            </SocialLink>
            <SocialLink href="https://instagram.com" target="_blank" rel="noopener noreferrer">
              <Instagram size={20} />
            </SocialLink>
            <SocialLink href="https://twitter.com" target="_blank" rel="noopener noreferrer">
              <Twitter size={20} />
            </SocialLink>
            <SocialLink href="https://youtube.com" target="_blank" rel="noopener noreferrer">
              <Youtube size={20} />
            </SocialLink>
          </SocialLinks>
        </FooterSection>

        <FooterSection>
          <h3>Quick Links</h3>
          <FooterLinks>
            <FooterLink to="/">{t('nav.home')}</FooterLink>
            <FooterLink to="/category/skincare">{t('nav.skincare')}</FooterLink>
            <FooterLink to="/category/makeup">{t('nav.makeup')}</FooterLink>
            <FooterLink to="/category/haircare">{t('nav.haircare')}</FooterLink>
            <FooterLink to="/category/perfumes">{t('nav.perfumes')}</FooterLink>
            <FooterLink to="/about">{t('footer.about')}</FooterLink>
            <FooterLink to="/contact">{t('footer.contact')}</FooterLink>
          </FooterLinks>
        </FooterSection>

        <FooterSection>
          <h3>Customer Service</h3>
          <FooterLinks>
            <FooterLink to="/shipping">Shipping Information</FooterLink>
            <FooterLink to="/returns">Returns & Exchanges</FooterLink>
            <FooterLink to="/size-guide">Size Guide</FooterLink>
            <FooterLink to="/faq">FAQ</FooterLink>
            <FooterLink to="/privacy">{t('footer.privacy')}</FooterLink>
            <FooterLink to="/terms">{t('footer.terms')}</FooterLink>
          </FooterLinks>
        </FooterSection>


        <FooterSection>
          <h3>Contact Us</h3>
          <ContactInfo>
            <ContactItem>
              <Mail size={16} />
              <span>info@helvya.com</span>
            </ContactItem>
            <ContactItem>
              <Phone size={16} />
              <span>+20 123 456 7890</span>
            </ContactItem>
            <ContactItem>
              <MapPin size={16} />
              <span>Cairo, Egypt</span>
            </ContactItem>
          </ContactInfo>
        </FooterSection>
      </FooterContent>

      <FooterBottom>
        <p>{t('footer.copyright')}</p>
      </FooterBottom>
    </FooterContainer>
  );
};

export default Footer;
