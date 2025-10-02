import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import styled from 'styled-components';
import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { 
  Heart, 
  ShoppingCart, 
  Share2, 
  Star, 
  Plus, 
  Minus, 
  ChevronLeft, 
  ChevronRight,
  ShoppingBag,
  Truck,
  Shield,
  RotateCcw
} from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';
import { useAuth } from '../context/AuthContext';
import { useLanguage } from '../context/LanguageContext';
import ProductCard from '../components/Product/ProductCard';
import ProductZoom from '../components/Product/ProductZoom';
import DiscountBar from '../components/Product/DiscountBar';
import { products, getProductById, getRelatedProducts } from '../data/products';
import toast from 'react-hot-toast';

const ProductContainer = styled.div`
  min-height: 100vh;
  padding: ${props => props.theme.spacing.xl} 0;
`;

const Container = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 ${props => props.theme.spacing.lg};
`;

const ProductGrid = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: ${props => props.theme.spacing['3xl']};
  margin-bottom: ${props => props.theme.spacing['3xl']};

  @media (max-width: ${props => props.theme.breakpoints.lg}) {
    grid-template-columns: 1fr;
    gap: ${props => props.theme.spacing.xl};
  }
`;

const ImageSection = styled.div`
  position: sticky;
  top: ${props => props.theme.spacing.xl};
  height: fit-content;
`;

const MainImage = styled.div`
  position: relative;
  aspect-ratio: 1;
  border-radius: ${props => props.theme.borderRadius.lg};
  overflow: hidden;
  margin-bottom: ${props => props.theme.spacing.lg};
  background: ${props => props.theme.colors.gray[100]};
`;

const ProductImage = styled.img`
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: ${props => props.theme.transitions.normal};
`;

const ImageNavigation = styled.div`
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
  display: flex;
  justify-content: space-between;
  width: 100%;
  padding: 0 ${props => props.theme.spacing.md};
  opacity: 0;
  transition: ${props => props.theme.transitions.fast};

  ${MainImage}:hover & {
    opacity: 1;
  }
`;

const NavButton = styled.button`
  display: flex;
  align-items: center;
  justify-content: center;
  width: 40px;
  height: 40px;
  background: rgba(255, 255, 255, 0.9);
  border: none;
  border-radius: ${props => props.theme.borderRadius.full};
  color: ${props => props.theme.colors.primary};
  cursor: pointer;
  transition: ${props => props.theme.transitions.fast};

  &:hover {
    background: ${props => props.theme.colors.white};
    transform: scale(1.1);
  }
`;

const ImageThumbnails = styled.div`
  display: flex;
  gap: ${props => props.theme.spacing.md};
  overflow-x: auto;
  padding-bottom: ${props => props.theme.spacing.sm};

  &::-webkit-scrollbar {
    height: 4px;
  }
`;

const Thumbnail = styled.img`
  width: 80px;
  height: 80px;
  object-fit: cover;
  border-radius: ${props => props.theme.borderRadius.md};
  cursor: pointer;
  opacity: ${props => props.active ? 1 : 0.6};
  border: 2px solid ${props => props.active ? props.theme.colors.accent : 'transparent'};
  transition: ${props => props.theme.transitions.fast};
  flex-shrink: 0;

  &:hover {
    opacity: 1;
  }
`;

const ProductInfo = styled.div``;

const ProductHeader = styled.div`
  margin-bottom: ${props => props.theme.spacing.xl};
`;

const ProductCategory = styled.p`
  font-size: ${props => props.theme.fontSizes.sm};
  color: ${props => props.theme.colors.gray[500]};
  text-transform: uppercase;
  letter-spacing: 0.5px;
  margin-bottom: ${props => props.theme.spacing.sm};
`;

const ProductName = styled.h1`
  font-family: ${props => props.theme.fonts.heading};
  font-size: ${props => props.theme.fontSizes['4xl']};
  font-weight: ${props => props.theme.fontWeights.bold};
  color: ${props => props.theme.colors.primary};
  margin-bottom: ${props => props.theme.spacing.lg};
  line-height: 1.2;

  @media (max-width: ${props => props.theme.breakpoints.md}) {
    font-size: ${props => props.theme.fontSizes['3xl']};
  }
`;

const RatingSection = styled.div`
  display: flex;
  align-items: center;
  gap: ${props => props.theme.spacing.md};
  margin-bottom: ${props => props.theme.spacing.lg};
`;

const StarRating = styled.div`
  display: flex;
  gap: 2px;
`;

const RatingText = styled.span`
  font-size: ${props => props.theme.fontSizes.sm};
  color: ${props => props.theme.colors.gray[600]};
`;

const PriceSection = styled.div`
  display: flex;
  align-items: center;
  gap: ${props => props.theme.spacing.md};
  margin-bottom: ${props => props.theme.spacing.xl};
`;

const CurrentPrice = styled.span`
  font-size: ${props => props.theme.fontSizes['3xl']};
  font-weight: ${props => props.theme.fontWeights.bold};
  color: ${props => props.theme.colors.primary};
`;

const OriginalPrice = styled.span`
  font-size: ${props => props.theme.fontSizes.xl};
  color: ${props => props.theme.colors.gray[500]};
  text-decoration: line-through;
`;

const DiscountBadge = styled.span`
  padding: ${props => props.theme.spacing.xs} ${props => props.theme.spacing.sm};
  background: ${props => props.theme.colors.error};
  color: ${props => props.theme.colors.white};
  border-radius: ${props => props.theme.borderRadius.full};
  font-size: ${props => props.theme.fontSizes.sm};
  font-weight: ${props => props.theme.fontWeights.bold};
`;

const ProductDescription = styled.div`
  margin-bottom: ${props => props.theme.spacing.xl};

  h3 {
    font-size: ${props => props.theme.fontSizes.lg};
    font-weight: ${props => props.theme.fontWeights.semibold};
    margin-bottom: ${props => props.theme.spacing.md};
    color: ${props => props.theme.colors.primary};
  }

  p {
    color: ${props => props.theme.colors.gray[600]};
    line-height: 1.6;
    margin-bottom: ${props => props.theme.spacing.md};
  }
`;

const QuantitySection = styled.div`
  display: flex;
  align-items: center;
  gap: ${props => props.theme.spacing.lg};
  margin-bottom: ${props => props.theme.spacing.xl};
`;

const QuantityLabel = styled.span`
  font-weight: ${props => props.theme.fontWeights.medium};
  color: ${props => props.theme.colors.primary};
`;

const QuantityControls = styled.div`
  display: flex;
  align-items: center;
  border: 1px solid ${props => props.theme.colors.gray[300]};
  border-radius: ${props => props.theme.borderRadius.md};
  overflow: hidden;
`;

const QuantityButton = styled.button`
  display: flex;
  align-items: center;
  justify-content: center;
  width: 40px;
  height: 40px;
  background: ${props => props.theme.colors.gray[100]};
  border: none;
  color: ${props => props.theme.colors.primary};
  cursor: pointer;
  transition: ${props => props.theme.transitions.fast};

  &:hover {
    background: ${props => props.theme.colors.gray[200]};
  }

  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }
`;

const QuantityInput = styled.input`
  width: 60px;
  height: 40px;
  text-align: center;
  border: none;
  background: ${props => props.theme.colors.white};
  font-size: ${props => props.theme.fontSizes.md};
  font-weight: ${props => props.theme.fontWeights.medium};

  &:focus {
    outline: none;
  }
`;

const ActionButtons = styled.div`
  display: flex;
  gap: ${props => props.theme.spacing.md};
  margin-bottom: ${props => props.theme.spacing.xl};

  @media (max-width: ${props => props.theme.breakpoints.sm}) {
    flex-direction: column;
  }
`;

const AddToCartButton = styled.button`
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: ${props => props.theme.spacing.sm};
  padding: ${props => props.theme.spacing.lg};
  background: ${props => props.theme.colors.primary};
  color: ${props => props.theme.colors.white};
  border: none;
  border-radius: ${props => props.theme.borderRadius.md};
  font-size: ${props => props.theme.fontSizes.lg};
  font-weight: ${props => props.theme.fontWeights.semibold};
  cursor: pointer;
  transition: ${props => props.theme.transitions.fast};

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

const WishlistButton = styled.button`
  display: flex;
  align-items: center;
  justify-content: center;
  width: 56px;
  height: 56px;
  background: ${props => props.active ? props.theme.colors.rose : props.theme.colors.gray[100]};
  color: ${props => props.active ? props.theme.colors.white : props.theme.colors.primary};
  border: none;
  border-radius: ${props => props.theme.borderRadius.md};
  cursor: pointer;
  transition: ${props => props.theme.transitions.fast};

  &:hover {
    background: ${props => props.active ? props.theme.colors.rose : props.theme.colors.gray[200]};
    transform: scale(1.05);
  }
`;

const ShareButton = styled.button`
  display: flex;
  align-items: center;
  justify-content: center;
  width: 56px;
  height: 56px;
  background: ${props => props.theme.colors.gray[100]};
  color: ${props => props.theme.colors.primary};
  border: none;
  border-radius: ${props => props.theme.borderRadius.md};
  cursor: pointer;
  transition: ${props => props.theme.transitions.fast};

  &:hover {
    background: ${props => props.theme.colors.gray[200]};
    transform: scale(1.05);
  }
`;

const ProductFeatures = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: ${props => props.theme.spacing.lg};
  margin-bottom: ${props => props.theme.spacing.xl};
`;

const FeatureItem = styled.div`
  display: flex;
  align-items: center;
  gap: ${props => props.theme.spacing.md};
  padding: ${props => props.theme.spacing.lg};
  background: ${props => props.theme.colors.gray[50]};
  border-radius: ${props => props.theme.borderRadius.md};

  svg {
    color: ${props => props.theme.colors.accent};
  }

  div {
    h4 {
      font-size: ${props => props.theme.fontSizes.sm};
      font-weight: ${props => props.theme.fontWeights.semibold};
      margin-bottom: 2px;
      color: ${props => props.theme.colors.primary};
    }

    p {
      font-size: ${props => props.theme.fontSizes.xs};
      color: ${props => props.theme.colors.gray[600]};
      margin: 0;
    }
  }
`;

const RelatedSection = styled.section`
  padding-top: ${props => props.theme.spacing['3xl']};
  border-top: 1px solid ${props => props.theme.colors.gray[200]};
`;

const SectionTitle = styled.h2`
  font-family: ${props => props.theme.fonts.heading};
  font-size: ${props => props.theme.fontSizes['3xl']};
  font-weight: ${props => props.theme.fontWeights.bold};
  text-align: center;
  margin-bottom: ${props => props.theme.spacing['2xl']};
  color: ${props => props.theme.colors.primary};
`;

const RelatedGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  gap: ${props => props.theme.spacing.xl};
`;

const ProductDetail = () => {
  const { productId } = useParams();
  const navigate = useNavigate();
  const { t } = useTranslation();
  const { language } = useLanguage();
  const { addToCart } = useCart();
  const { addToWishlist, removeFromWishlist, isInWishlist } = useWishlist();
  
  const [product, setProduct] = useState(null);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [relatedProducts, setRelatedProducts] = useState([]);

  useEffect(() => {
    const foundProduct = getProductById(productId);
    if (foundProduct) {
      setProduct(foundProduct);
      // Get related products from same category
      const related = products
        .filter(p => p.category === foundProduct.category && p.id !== foundProduct.id)
        .slice(0, 4);
      setRelatedProducts(related);
    }
  }, [productId]);

  if (!product) {
    return <div>Product not found</div>;
  }

  const isInWishlistState = isInWishlist(product.id);
  const isOnSale = product.salePrice && product.salePrice < product.price;
  const discountPercent = isOnSale ? Math.round(((product.price - product.salePrice) / product.price) * 100) : 0;
  const currentPrice = isOnSale ? product.salePrice : product.price;
  const productName = language === 'ar' ? product.nameAr : product.name;
  const productDescription = language === 'ar' ? product.descriptionAr : product.description;

  const handleAddToCart = () => {
    for (let i = 0; i < quantity; i++) {
      addToCart(product);
    }
  };

  const handleWishlistToggle = () => {
    if (isInWishlistState) {
      removeFromWishlist(product.id);
    } else {
      addToWishlist(product);
    }
  };

  const handleQuantityChange = (change) => {
    const newQuantity = quantity + change;
    if (newQuantity >= 1 && newQuantity <= product.stock) {
      setQuantity(newQuantity);
    }
  };

  const nextImage = () => {
    setCurrentImageIndex((prev) => 
      prev === product.images.length - 1 ? 0 : prev + 1
    );
  };

  const prevImage = () => {
    setCurrentImageIndex((prev) => 
      prev === 0 ? product.images.length - 1 : prev - 1
    );
  };

  const renderStars = (rating) => {
    return Array.from({ length: 5 }, (_, index) => (
      <Star
        key={index}
        size={16}
        fill={index < Math.floor(rating) ? '#ffd700' : 'none'}
        color={index < Math.floor(rating) ? '#ffd700' : '#e5e5e5'}
      />
    ));
  };

  return (
    <ProductContainer>
      <Container>
        <ProductGrid>
          <ImageSection>
            <MainImage>
              <ProductImage
                src={product.images[currentImageIndex]}
                alt={productName}
              />
              {product.images.length > 1 && (
                <ImageNavigation>
                  <NavButton onClick={prevImage}>
                    <ChevronLeft size={20} />
                  </NavButton>
                  <NavButton onClick={nextImage}>
                    <ChevronRight size={20} />
                  </NavButton>
                </ImageNavigation>
              )}
            </MainImage>
            
            {product.images.length > 1 && (
              <ImageThumbnails>
                {product.images.map((image, index) => (
                  <Thumbnail
                    key={index}
                    src={image}
                    alt={`${productName} ${index + 1}`}
                    active={index === currentImageIndex}
                    onClick={() => setCurrentImageIndex(index)}
                  />
                ))}
              </ImageThumbnails>
            )}
          </ImageSection>

          <ProductInfo>
            <ProductHeader>
              <ProductCategory>{product.category}</ProductCategory>
              <ProductName>{productName}</ProductName>
              
              <RatingSection>
                <StarRating>
                  {renderStars(product.rating)}
                </StarRating>
                <RatingText>
                  {product.rating} ({product.reviews} reviews)
                </RatingText>
              </RatingSection>

              <PriceSection>
                <CurrentPrice>
                  {currentPrice.toLocaleString()} {t('product.price')}
                </CurrentPrice>
                {isOnSale && (
                  <>
                    <OriginalPrice>
                      {product.price.toLocaleString()} {t('product.price')}
                    </OriginalPrice>
                    <DiscountBadge>-{discountPercent}%</DiscountBadge>
                  </>
                )}
              </PriceSection>
            </ProductHeader>

            <ProductDescription>
              <h3>Description</h3>
              <p>{productDescription}</p>
              
              <h3>Key Ingredients</h3>
              <p>{product.ingredients.join(', ')}</p>
            </ProductDescription>

            <QuantitySection>
              <QuantityLabel>Quantity:</QuantityLabel>
              <QuantityControls>
                <QuantityButton
                  onClick={() => handleQuantityChange(-1)}
                  disabled={quantity <= 1}
                >
                  <Minus size={16} />
                </QuantityButton>
                <QuantityInput
                  type="number"
                  value={quantity}
                  onChange={(e) => {
                    const value = parseInt(e.target.value);
                    if (value >= 1 && value <= product.stock) {
                      setQuantity(value);
                    }
                  }}
                  min="1"
                  max={product.stock}
                />
                <QuantityButton
                  onClick={() => handleQuantityChange(1)}
                  disabled={quantity >= product.stock}
                >
                  <Plus size={16} />
                </QuantityButton>
              </QuantityControls>
            </QuantitySection>

            <ActionButtons>
              <AddToCartButton
                onClick={handleAddToCart}
                disabled={product.stock === 0}
              >
                <ShoppingBag size={20} />
                {product.stock === 0 ? t('product.outOfStock') : t('product.addToCart')}
              </AddToCartButton>
              
              <WishlistButton
                onClick={handleWishlistToggle}
                active={isInWishlistState}
              >
                <Heart size={20} fill={isInWishlistState ? 'currentColor' : 'none'} />
              </WishlistButton>
              
              <ShareButton onClick={() => navigator.share?.({ url: window.location.href })}>
                <Share2 size={20} />
              </ShareButton>
            </ActionButtons>

            <ProductFeatures>
              <FeatureItem>
                <Truck size={24} />
                <div>
                  <h4>Free Shipping</h4>
                  <p>On orders over 1000 EGP</p>
                </div>
              </FeatureItem>
              
              <FeatureItem>
                <Shield size={24} />
                <div>
                  <h4>Authentic Products</h4>
                  <p>100% genuine guarantee</p>
                </div>
              </FeatureItem>
              
              <FeatureItem>
                <RotateCcw size={24} />
                <div>
                  <h4>Easy Returns</h4>
                  <p>30-day return policy</p>
                </div>
              </FeatureItem>
            </ProductFeatures>
          </ProductInfo>
        </ProductGrid>

        {relatedProducts.length > 0 && (
          <RelatedSection>
            <SectionTitle>Related Products</SectionTitle>
            <RelatedGrid>
              {relatedProducts.map((relatedProduct) => (
                <ProductCard key={relatedProduct.id} product={relatedProduct} />
              ))}
            </RelatedGrid>
          </RelatedSection>
        )}
      </Container>
    </ProductContainer>
  );
};

export default ProductDetail;
