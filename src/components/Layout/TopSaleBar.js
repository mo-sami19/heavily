import React from 'react';
import styled, { keyframes } from 'styled-components';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Zap, Clock } from 'lucide-react';

const scroll = keyframes`
  0% {
    transform: translateX(100%);
  }
  100% {
    transform: translateX(-100%);
  }
`;

const SaleBarContainer = styled.div`
  background: linear-gradient(135deg, ${props => props.theme.colors.dustyRose} 0%, ${props => props.theme.colors.peachCream} 50%, ${props => props.theme.colors.dustyRose} 100%);
  color: ${props => props.theme.colors.primary};
  padding: ${props => props.theme.spacing.sm} 0;
  position: relative;
  overflow: hidden;
  cursor: pointer;
  transition: all 0.3s ease;
  z-index: 1000;

  &:hover {
    background: linear-gradient(135deg, ${props => props.theme.colors.accent} 0%, ${props => props.theme.colors.gold} 50%, ${props => props.theme.colors.accent} 100%);
    transform: scale(1.01);
  }

  &.black-theme {
    background: linear-gradient(135deg, ${props => props.theme.colors.primary} 0%, ${props => props.theme.colors.secondary} 50%, ${props => props.theme.colors.primary} 100%);
    color: ${props => props.theme.colors.white};
  }

  &.rose-theme {
    background: linear-gradient(135deg, ${props => props.theme.colors.dustyRose} 0%, ${props => props.theme.colors.peachCream} 50%, ${props => props.theme.colors.dustyRose} 100%);
    color: ${props => props.theme.colors.white};
  }
`;

const ScrollingContent = styled.div`
  display: flex;
  align-items: center;
  white-space: nowrap;
  animation: ${scroll} 20s linear infinite;
  font-weight: ${props => props.theme.fontWeights.semibold};
  font-size: ${props => props.theme.fontSizes.sm};

  @media (max-width: ${props => props.theme.breakpoints.md}) {
    font-size: ${props => props.theme.fontSizes.xs};
  }
`;

const SaleItem = styled.div`
  display: flex;
  align-items: center;
  margin-right: ${props => props.theme.spacing['4xl']};
  
  .icon {
    margin-right: ${props => props.theme.spacing.xs};
    animation: pulse 2s infinite;
  }

  @keyframes pulse {
    0%, 100% { opacity: 1; }
    50% { opacity: 0.7; }
  }
`;

const TopSaleBar = ({ theme = 'gold' }) => {
  const navigate = useNavigate();
  const { t } = useTranslation();

  const saleItems = [
    {
      icon: <Zap size={16} />,
      text: t('saleBar.flashSale', 'Flash Sale: Up to 40% OFF – Limited Time!')
    },
    {
      icon: <Clock size={16} />,
      text: t('saleBar.freeShipping', 'Free Shipping on Orders Over 500 EGP')
    },
    {
      icon: <Zap size={16} />,
      text: t('saleBar.newArrivals', 'New Arrivals: Exclusive Luxury Collection')
    },
    {
      icon: <Clock size={16} />,
      text: t('saleBar.buyTwoGetOne', 'Buy 2 Get 1 Free on Selected Items')
    },
    {
      icon: <Zap size={16} />,
      text: t('saleBar.memberDiscount', 'Members Get Extra 10% OFF Everything')
    }
  ];

  const handleClick = () => {
    navigate('/category/sale');
  };

  return (
    <SaleBarContainer 
      className={theme === 'black' ? 'black-theme' : theme === 'rose' ? 'rose-theme' : ''}
      onClick={handleClick}
    >
      <ScrollingContent>
        {saleItems.map((item, index) => (
          <SaleItem key={index}>
            <span className="icon">{item.icon}</span>
            {item.text}
          </SaleItem>
        ))}
        {/* Duplicate items for seamless loop */}
        {saleItems.map((item, index) => (
          <SaleItem key={`duplicate-${index}`}>
            <span className="icon">{item.icon}</span>
            {item.text}
          </SaleItem>
        ))}
      </ScrollingContent>
    </SaleBarContainer>
  );
};

export default TopSaleBar;
