import React from 'react';
import styled, { keyframes } from 'styled-components';
import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { Gift, Percent, Clock } from 'lucide-react';

const slideLeft = keyframes`
  0% {
    transform: translateX(100%);
  }
  100% {
    transform: translateX(-100%);
  }
`;

const DiscountBarContainer = styled(motion.div)`
  background: linear-gradient(135deg, ${props => props.theme.colors.dustyRose} 0%, ${props => props.theme.colors.peachCream} 50%, ${props => props.theme.colors.dustyRose} 100%);
  color: ${props => props.theme.colors.white};
  padding: ${props => props.theme.spacing.md} 0;
  margin: ${props => props.theme.spacing.xl} 0;
  border-radius: ${props => props.theme.borderRadius.lg};
  overflow: hidden;
  position: relative;
  box-shadow: ${props => props.theme.shadows.md};

  &.gold {
    background: linear-gradient(135deg, ${props => props.theme.colors.peachCream} 0%, ${props => props.theme.colors.softApricot} 50%, ${props => props.theme.colors.peachCream} 100%);
    color: ${props => props.theme.colors.primary};
  }

  &.green {
    background: linear-gradient(135deg, ${props => props.theme.colors.sageFern} 0%, ${props => props.theme.colors.oliveGreen} 50%, ${props => props.theme.colors.sageFern} 100%);
  }
`;

const ScrollingContent = styled.div`
  display: flex;
  align-items: center;
  white-space: nowrap;
  animation: ${slideLeft} 15s linear infinite;
  font-weight: ${props => props.theme.fontWeights.semibold};
  font-size: ${props => props.theme.fontSizes.lg};

  @media (max-width: ${props => props.theme.breakpoints.md}) {
    font-size: ${props => props.theme.fontSizes.md};
  }
`;

const OfferItem = styled.div`
  display: flex;
  align-items: center;
  margin-right: ${props => props.theme.spacing['4xl']};
  
  .icon {
    margin-right: ${props => props.theme.spacing.sm};
    animation: bounce 2s infinite;
  }

  @keyframes bounce {
    0%, 20%, 50%, 80%, 100% { transform: translateY(0); }
    40% { transform: translateY(-5px); }
    60% { transform: translateY(-3px); }
  }
`;

const DiscountBar = ({ type = 'product', theme = 'pink' }) => {
  const { t } = useTranslation();

  const offers = {
    product: [
      {
        icon: <Gift size={20} />,
        text: t('discountBar.buyTwoGetOne', 'Buy 2 Get 1 Free – Limited Offer!')
      },
      {
        icon: <Percent size={20} />,
        text: t('discountBar.extraDiscount', 'Extra 15% OFF with Code: BEAUTY15')
      },
      {
        icon: <Clock size={20} />,
        text: t('discountBar.limitedTime', 'Limited Time: Free Gift with Purchase')
      }
    ],
    cart: [
      {
        icon: <Percent size={20} />,
        text: t('discountBar.freeShipping', 'Free Shipping on Orders Over 500 EGP')
      },
      {
        icon: <Gift size={20} />,
        text: t('discountBar.memberBonus', 'Members Get Extra 10% OFF Everything')
      }
    ]
  };

  const currentOffers = offers[type] || offers.product;

  return (
    <DiscountBarContainer 
      className={theme}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <ScrollingContent>
        {currentOffers.map((offer, index) => (
          <OfferItem key={index}>
            <span className="icon">{offer.icon}</span>
            {offer.text}
          </OfferItem>
        ))}
        {/* Duplicate for seamless loop */}
        {currentOffers.map((offer, index) => (
          <OfferItem key={`duplicate-${index}`}>
            <span className="icon">{offer.icon}</span>
            {offer.text}
          </OfferItem>
        ))}
      </ScrollingContent>
    </DiscountBarContainer>
  );
};

export default DiscountBar;
