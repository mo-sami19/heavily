import React, { useState } from 'react';
import styled from 'styled-components';
import { motion } from 'framer-motion';
import { Heart, ShoppingBag, Eye, Star } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useCart } from '../../context/CartContext';
import { useWishlist } from '../../context/WishlistContext';
import { useTranslation } from 'react-i18next';
import { useLanguage } from '../../context/LanguageContext';
import ScrollReveal from '../Animation/ScrollReveal';
import { scaleIn } from '../../hooks/useScrollAnimation';

const CardContainer = styled(motion.div)`
  position: relative;
  background: ${props => props.theme.colors.white};
  border-radius: ${props => props.theme.borderRadius.lg};
  overflow: hidden;
  box-shadow: ${props => props.theme.shadows.md};
  transition: ${props => props.theme.transitions.normal};
  cursor: pointer;

  &:hover {
    transform: translateY(-8px);
    box-shadow: ${props => props.theme.shadows.luxury};
  }
`;

const ImageContainer = styled.div`
  position: relative;
  width: 100%;
  height: 280px;
  overflow: hidden;
`;

const ProductImage = styled.img`
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: ${props => props.theme.transitions.slow};

  ${CardContainer}:hover & {
    transform: scale(1.1);
  }
`;

const ImageOverlay = styled.div`
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.3);
  opacity: 0;
  transition: ${props => props.theme.transitions.normal};
  display: flex;
  align-items: center;
  justify-content: center;
  gap: ${props => props.theme.spacing.md};

  ${CardContainer}:hover & {
    opacity: 1;
  }
`;

const ActionButton = styled.button`
  display: flex;
  align-items: center;
  justify-content: center;
  width: 44px;
  height: 44px;
  background: ${props => props.theme.colors.white};
  border: none;
  border-radius: ${props => props.theme.borderRadius.full};
  color: ${props => props.theme.colors.primary};
  cursor: pointer;
  transition: ${props => props.theme.transitions.fast};
  box-shadow: ${props => props.theme.shadows.md};

  &:hover {
    background: ${props => props.theme.colors.accent};
    color: ${props => props.theme.colors.white};
    transform: scale(1.1);
  }

  &.active {
    background: ${props => props.theme.colors.rose};
    color: ${props => props.theme.colors.white};
  }
`;

const BadgeContainer = styled.div`
  position: absolute;
  top: ${props => props.theme.spacing.md};
  left: ${props => props.theme.spacing.md};
  display: flex;
  flex-direction: column;
  gap: ${props => props.theme.spacing.xs};
  z-index: 2;
`;

const Badge = styled.span`
  padding: ${props => props.theme.spacing.xs} ${props => props.theme.spacing.sm};
  border-radius: ${props => props.theme.borderRadius.full};
  font-size: ${props => props.theme.fontSizes.xs};
  font-weight: ${props => props.theme.fontWeights.bold};
  text-transform: uppercase;
  letter-spacing: 0.5px;

  &.sale {
    background: ${props => props.theme.colors.error};
    color: ${props => props.theme.colors.white};
  }

  &.new {
    background: ${props => props.theme.colors.success};
    color: ${props => props.theme.colors.white};
  }
`;

const WishlistButton = styled.button`
  position: absolute;
  top: ${props => props.theme.spacing.md};
  right: ${props => props.theme.spacing.md};
  display: flex;
  align-items: center;
  justify-content: center;
  width: 36px;
  height: 36px;
  background: rgba(255, 255, 255, 0.9);
  border: none;
  border-radius: ${props => props.theme.borderRadius.full};
  color: ${props => props.theme.colors.primary};
  cursor: pointer;
  transition: ${props => props.theme.transitions.fast};
  z-index: 2;

  &:hover {
    background: ${props => props.theme.colors.white};
    transform: scale(1.1);
  }

  &.active {
    background: ${props => props.theme.colors.rose};
    color: ${props => props.theme.colors.white};
  }
`;

const CardContent = styled.div`
  padding: ${props => props.theme.spacing.lg};
`;

const ProductCategory = styled.p`
  font-size: ${props => props.theme.fontSizes.sm};
  color: ${props => props.theme.colors.gray[500]};
  margin-bottom: ${props => props.theme.spacing.xs};
  text-transform: uppercase;
  letter-spacing: 0.5px;
`;

const ProductName = styled.h3`
  font-size: ${props => props.theme.fontSizes.lg};
  font-weight: ${props => props.theme.fontWeights.semibold};
  color: ${props => props.theme.colors.primary};
  margin-bottom: ${props => props.theme.spacing.sm};
  line-height: 1.4;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
`;

const RatingContainer = styled.div`
  display: flex;
  align-items: center;
  gap: ${props => props.theme.spacing.xs};
  margin-bottom: ${props => props.theme.spacing.sm};
`;

const StarRating = styled.div`
  display: flex;
  gap: 2px;
`;

const ReviewCount = styled.span`
  font-size: ${props => props.theme.fontSizes.sm};
  color: ${props => props.theme.colors.gray[500]};
`;

const PriceContainer = styled.div`
  display: flex;
  align-items: center;
  gap: ${props => props.theme.spacing.sm};
  margin-bottom: ${props => props.theme.spacing.lg};
`;

const CurrentPrice = styled.span`
  font-size: ${props => props.theme.fontSizes.xl};
  font-weight: ${props => props.theme.fontWeights.bold};
  color: ${props => props.theme.colors.primary};
`;

const OriginalPrice = styled.span`
  font-size: ${props => props.theme.fontSizes.lg};
  color: ${props => props.theme.colors.gray[500]};
  text-decoration: line-through;
`;

const DiscountPercent = styled.span`
  font-size: ${props => props.theme.fontSizes.sm};
  color: ${props => props.theme.colors.error};
  font-weight: ${props => props.theme.fontWeights.semibold};
`;

const AddToCartButton = styled.button`
  width: 100%;
  padding: ${props => props.theme.spacing.md};
  background: ${props => props.theme.colors.primary};
  color: ${props => props.theme.colors.white};
  border: none;
  border-radius: ${props => props.theme.borderRadius.md};
  font-weight: ${props => props.theme.fontWeights.medium};
  cursor: pointer;
  transition: ${props => props.theme.transitions.fast};
  display: flex;
  align-items: center;
  justify-content: center;
  gap: ${props => props.theme.spacing.sm};

  &:hover {
    background: ${props => props.theme.colors.accent};
    transform: translateY(-1px);
  }

  &:disabled {
    background: ${props => props.theme.colors.gray[400]};
    cursor: not-allowed;
    transform: none;
  }
`;

const ProductCard = ({ product }) => {
  const { t } = useTranslation();
  const { language } = useLanguage();
  const { addToCart } = useCart();
  const { addToWishlist, removeFromWishlist, isInWishlist } = useWishlist();
  const [imageLoaded, setImageLoaded] = useState(false);

  const isInWishlistState = isInWishlist(product.id);
  const isOnSale = product.salePrice && product.salePrice < product.price;
  const discountPercent = isOnSale ? Math.round(((product.price - product.salePrice) / product.price) * 100) : 0;

  const handleAddToCart = (e) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart(product);
  };

  const handleWishlistToggle = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (isInWishlistState) {
      removeFromWishlist(product.id);
    } else {
      addToWishlist(product);
    }
  };

  const renderStars = (rating) => {
    return Array.from({ length: 5 }, (_, index) => (
      <Star
        key={index}
        size={14}
        fill={index < Math.floor(rating) ? '#ffd700' : 'none'}
        color={index < Math.floor(rating) ? '#ffd700' : '#e5e5e5'}
      />
    ));
  };

  const productName = language === 'ar' ? product.nameAr : product.name;
  const currentPrice = isOnSale ? product.salePrice : product.price;

  return (
    <CardContainer
      whileHover={{ y: -8 }}
      transition={{ duration: 0.3 }}
    >
      <Link to={`/product/${product.id}`}>
        <ImageContainer>
          <ProductImage
            src={product.image}
            alt={productName}
            onLoad={() => setImageLoaded(true)}
            style={{ opacity: imageLoaded ? 1 : 0 }}
          />
          
          <ImageOverlay>
            <ActionButton onClick={handleAddToCart}>
              <ShoppingBag size={20} />
            </ActionButton>
            <ActionButton as={Link} to={`/product/${product.id}`}>
              <Eye size={20} />
            </ActionButton>
          </ImageOverlay>

          <BadgeContainer>
            {isOnSale && (
              <Badge className="sale">
                -{discountPercent}%
              </Badge>
            )}
            {product.isNew && (
              <Badge className="new">
                {t('product.new')}
              </Badge>
            )}
          </BadgeContainer>

          <WishlistButton
            onClick={handleWishlistToggle}
            className={isInWishlistState ? 'active' : ''}
          >
            <Heart size={16} fill={isInWishlistState ? 'currentColor' : 'none'} />
          </WishlistButton>
        </ImageContainer>

        <CardContent>
          <ProductCategory>
            {product.category}
          </ProductCategory>
          
          <ProductName>
            {productName}
          </ProductName>

          <RatingContainer>
            <StarRating>
              {renderStars(product.rating)}
            </StarRating>
            <ReviewCount>
              ({product.reviews})
            </ReviewCount>
          </RatingContainer>

          <PriceContainer>
            <CurrentPrice>
              {currentPrice.toLocaleString()} {t('product.price')}
            </CurrentPrice>
            {isOnSale && (
              <>
                <OriginalPrice>
                  {product.price.toLocaleString()} {t('product.price')}
                </OriginalPrice>
                <DiscountPercent>
                  -{discountPercent}%
                </DiscountPercent>
              </>
            )}
          </PriceContainer>

          <AddToCartButton
            onClick={handleAddToCart}
            disabled={product.stock === 0}
          >
            <ShoppingBag size={18} />
            {product.stock === 0 ? t('product.outOfStock') : t('product.addToCart')}
          </AddToCartButton>
        </CardContent>
      </Link>
    </CardContainer>
  );
};

export default ProductCard;
