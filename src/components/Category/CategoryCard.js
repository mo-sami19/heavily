import React from 'react';
import { Link } from 'react-router-dom';
import styled from 'styled-components';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';

const CardContainer = styled(motion.div)`
  position: relative;
  height: 400px;
  border-radius: ${props => props.theme.borderRadius.lg};
  overflow: hidden;
  cursor: pointer;
  box-shadow: ${props => props.theme.shadows.lg};
  transition: ${props => props.theme.transitions.normal};

  &:hover {
    transform: translateY(-5px);
    box-shadow: ${props => props.theme.shadows.luxury};
  }
`;

const CategoryImage = styled.img`
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: ${props => props.theme.transitions.slow};

  ${CardContainer}:hover & {
    transform: scale(1.1);
  }
`;

const CategoryOverlay = styled.div`
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: linear-gradient(
    135deg,
    rgba(0, 0, 0, 0.3) 0%,
    rgba(0, 0, 0, 0.6) 100%
  );
  display: flex;
  flex-direction: column;
  justify-content: flex-end;
  padding: ${props => props.theme.spacing.xl};
  color: ${props => props.theme.colors.white};
`;

const CategoryName = styled.h3`
  font-family: ${props => props.theme.fonts.heading};
  font-size: ${props => props.theme.fontSizes['2xl']};
  font-weight: ${props => props.theme.fontWeights.bold};
  margin-bottom: ${props => props.theme.spacing.sm};
  text-shadow: 0 2px 4px rgba(0, 0, 0, 0.3);
`;

const CategoryDescription = styled.p`
  font-size: ${props => props.theme.fontSizes.md};
  margin-bottom: ${props => props.theme.spacing.lg};
  opacity: 0.9;
  line-height: 1.5;
`;

const ShopButton = styled(motion.div)`
  display: inline-flex;
  align-items: center;
  gap: ${props => props.theme.spacing.sm};
  padding: ${props => props.theme.spacing.md} ${props => props.theme.spacing.lg};
  background: rgba(255, 255, 255, 0.2);
  border: 2px solid rgba(255, 255, 255, 0.3);
  border-radius: ${props => props.theme.borderRadius.full};
  font-weight: ${props => props.theme.fontWeights.medium};
  backdrop-filter: blur(10px);
  transition: ${props => props.theme.transitions.fast};
  width: fit-content;

  &:hover {
    background: rgba(255, 255, 255, 0.3);
    border-color: rgba(255, 255, 255, 0.5);
    transform: translateX(5px);
  }
`;

const CategoryCard = ({ category }) => {
  const { language } = useLanguage();
  const categoryName = language === 'ar' ? category.nameAr : category.name;

  return (
    <CardContainer
      whileHover={{ y: -5 }}
      transition={{ duration: 0.3 }}
    >
      <Link to={`/category/${category.id}`}>
        <CategoryImage src={category.image} alt={categoryName} />
        <CategoryOverlay>
          <CategoryName>{categoryName}</CategoryName>
          <CategoryDescription>{category.description}</CategoryDescription>
          <ShopButton
            whileHover={{ x: 5 }}
            transition={{ duration: 0.2 }}
          >
            Shop Now
            <ArrowRight size={18} />
          </ShopButton>
        </CategoryOverlay>
      </Link>
    </CardContainer>
  );
};

export default CategoryCard;
