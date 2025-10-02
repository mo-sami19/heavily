import React from 'react';
import { Link } from 'react-router-dom';
import styled from 'styled-components';
import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { Heart, ShoppingBag, ArrowLeft } from 'lucide-react';
import { useWishlist } from '../context/WishlistContext';
import ProductCard from '../components/Product/ProductCard';

const WishlistContainer = styled.div`
  min-height: 100vh;
  padding: ${props => props.theme.spacing.xl} 0;
`;

const Container = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 ${props => props.theme.spacing.lg};
`;

const WishlistHeader = styled.div`
  text-align: center;
  margin-bottom: ${props => props.theme.spacing['3xl']};
`;

const WishlistTitle = styled.h1`
  font-family: ${props => props.theme.fonts.heading};
  font-size: ${props => props.theme.fontSizes['4xl']};
  font-weight: ${props => props.theme.fontWeights.bold};
  color: ${props => props.theme.colors.primary};
  margin-bottom: ${props => props.theme.spacing.lg};
`;

const WishlistSubtitle = styled.p`
  color: ${props => props.theme.colors.gray[600]};
  font-size: ${props => props.theme.fontSizes.lg};
`;

const ProductsGrid = styled(motion.div)`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  gap: ${props => props.theme.spacing.xl};
`;

const EmptyWishlist = styled.div`
  text-align: center;
  padding: ${props => props.theme.spacing['3xl']} 0;

  h2 {
    font-size: ${props => props.theme.fontSizes['2xl']};
    color: ${props => props.theme.colors.gray[600]};
    margin-bottom: ${props => props.theme.spacing.lg};
  }

  p {
    color: ${props => props.theme.colors.gray[500]};
    margin-bottom: ${props => props.theme.spacing.xl};
  }
`;

const ContinueShoppingButton = styled(Link)`
  display: inline-flex;
  align-items: center;
  gap: ${props => props.theme.spacing.sm};
  padding: ${props => props.theme.spacing.lg} ${props => props.theme.spacing.xl};
  background: ${props => props.theme.colors.accent};
  color: ${props => props.theme.colors.white};
  text-decoration: none;
  border-radius: ${props => props.theme.borderRadius.md};
  font-weight: ${props => props.theme.fontWeights.medium};
  transition: ${props => props.theme.transitions.fast};

  &:hover {
    background: ${props => props.theme.colors.gold};
    transform: translateY(-1px);
  }
`;

const Wishlist = () => {
  const { t } = useTranslation();
  const { items } = useWishlist();

  if (items.length === 0) {
    return (
      <WishlistContainer>
        <Container>
          <WishlistHeader>
            <WishlistTitle>{t('nav.wishlist')}</WishlistTitle>
            <WishlistSubtitle>Your favorite products</WishlistSubtitle>
          </WishlistHeader>
          
          <EmptyWishlist>
            <Heart size={80} color="#ccc" style={{ margin: '0 auto 2rem' }} />
            <h2>Your wishlist is empty</h2>
            <p>Save your favorite products and they will appear here.</p>
            <ContinueShoppingButton to="/">
              <ArrowLeft size={20} />
              Continue Shopping
            </ContinueShoppingButton>
          </EmptyWishlist>
        </Container>
      </WishlistContainer>
    );
  }

  return (
    <WishlistContainer>
      <Container>
        <WishlistHeader>
          <WishlistTitle>{t('nav.wishlist')} ({items.length})</WishlistTitle>
          <WishlistSubtitle>Your favorite products</WishlistSubtitle>
        </WishlistHeader>

        <ProductsGrid
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6 }}
        >
          {items.map((product, index) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
            >
              <ProductCard product={product} />
            </motion.div>
          ))}
        </ProductsGrid>
      </Container>
    </WishlistContainer>
  );
};

export default Wishlist;
