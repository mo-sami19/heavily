import React from 'react';
import { Link } from 'react-router-dom';
import styled from 'styled-components';
import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { Trash2, Plus, Minus, ShoppingBag, ArrowLeft } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useLanguage } from '../context/LanguageContext';

const CartContainer = styled.div`
  min-height: 100vh;
  padding: ${props => props.theme.spacing.xl} 0;
`;

const Container = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 ${props => props.theme.spacing.lg};
`;

const CartHeader = styled.div`
  text-align: center;
  margin-bottom: ${props => props.theme.spacing['3xl']};
`;

const CartTitle = styled.h1`
  font-family: ${props => props.theme.fonts.heading};
  font-size: ${props => props.theme.fontSizes['4xl']};
  font-weight: ${props => props.theme.fontWeights.bold};
  color: ${props => props.theme.colors.primary};
  margin-bottom: ${props => props.theme.spacing.lg};
`;

const CartGrid = styled.div`
  display: grid;
  grid-template-columns: 2fr 1fr;
  gap: ${props => props.theme.spacing['2xl']};

  @media (max-width: ${props => props.theme.breakpoints.lg}) {
    grid-template-columns: 1fr;
  }
`;

const CartItems = styled.div``;

const CartItem = styled(motion.div)`
  display: flex;
  gap: ${props => props.theme.spacing.lg};
  padding: ${props => props.theme.spacing.xl};
  background: ${props => props.theme.colors.white};
  border-radius: ${props => props.theme.borderRadius.lg};
  box-shadow: ${props => props.theme.shadows.sm};
  margin-bottom: ${props => props.theme.spacing.lg};

  @media (max-width: ${props => props.theme.breakpoints.sm}) {
    flex-direction: column;
    gap: ${props => props.theme.spacing.md};
  }
`;

const ItemImage = styled.img`
  width: 120px;
  height: 120px;
  object-fit: cover;
  border-radius: ${props => props.theme.borderRadius.md};
  flex-shrink: 0;

  @media (max-width: ${props => props.theme.breakpoints.sm}) {
    width: 100%;
    height: 200px;
  }
`;

const ItemDetails = styled.div`
  flex: 1;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
`;

const ItemInfo = styled.div`
  h3 {
    font-size: ${props => props.theme.fontSizes.lg};
    font-weight: ${props => props.theme.fontWeights.semibold};
    color: ${props => props.theme.colors.primary};
    margin-bottom: ${props => props.theme.spacing.sm};
  }

  p {
    color: ${props => props.theme.colors.gray[600]};
    font-size: ${props => props.theme.fontSizes.sm};
    margin-bottom: ${props => props.theme.spacing.sm};
  }
`;

const ItemPrice = styled.div`
  display: flex;
  align-items: center;
  gap: ${props => props.theme.spacing.sm};
  margin-bottom: ${props => props.theme.spacing.md};

  .current-price {
    font-size: ${props => props.theme.fontSizes.xl};
    font-weight: ${props => props.theme.fontWeights.bold};
    color: ${props => props.theme.colors.primary};
  }

  .original-price {
    font-size: ${props => props.theme.fontSizes.md};
    color: ${props => props.theme.colors.gray[500]};
    text-decoration: line-through;
  }
`;

const ItemActions = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: ${props => props.theme.spacing.md};

  @media (max-width: ${props => props.theme.breakpoints.sm}) {
    flex-direction: column;
    align-items: stretch;
  }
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
  width: 36px;
  height: 36px;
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

const QuantityDisplay = styled.span`
  display: flex;
  align-items: center;
  justify-content: center;
  width: 50px;
  height: 36px;
  background: ${props => props.theme.colors.white};
  font-weight: ${props => props.theme.fontWeights.medium};
`;

const RemoveButton = styled.button`
  display: flex;
  align-items: center;
  gap: ${props => props.theme.spacing.xs};
  padding: ${props => props.theme.spacing.sm} ${props => props.theme.spacing.md};
  background: none;
  border: 1px solid ${props => props.theme.colors.error};
  border-radius: ${props => props.theme.borderRadius.md};
  color: ${props => props.theme.colors.error};
  cursor: pointer;
  font-size: ${props => props.theme.fontSizes.sm};
  transition: ${props => props.theme.transitions.fast};

  &:hover {
    background: ${props => props.theme.colors.error};
    color: ${props => props.theme.colors.white};
  }
`;

const CartSummary = styled.div`
  background: ${props => props.theme.colors.white};
  border-radius: ${props => props.theme.borderRadius.lg};
  box-shadow: ${props => props.theme.shadows.md};
  padding: ${props => props.theme.spacing.xl};
  height: fit-content;
  position: sticky;
  top: ${props => props.theme.spacing.xl};
`;

const SummaryTitle = styled.h2`
  font-size: ${props => props.theme.fontSizes.xl};
  font-weight: ${props => props.theme.fontWeights.semibold};
  color: ${props => props.theme.colors.primary};
  margin-bottom: ${props => props.theme.spacing.lg};
`;

const SummaryRow = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: ${props => props.theme.spacing.md};
  
  &.total {
    padding-top: ${props => props.theme.spacing.md};
    border-top: 1px solid ${props => props.theme.colors.gray[200]};
    font-size: ${props => props.theme.fontSizes.lg};
    font-weight: ${props => props.theme.fontWeights.semibold};
  }
`;

const CheckoutButton = styled(Link)`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: ${props => props.theme.spacing.sm};
  width: 100%;
  padding: ${props => props.theme.spacing.lg};
  background: ${props => props.theme.colors.primary};
  color: ${props => props.theme.colors.white};
  text-decoration: none;
  border-radius: ${props => props.theme.borderRadius.md};
  font-size: ${props => props.theme.fontSizes.lg};
  font-weight: ${props => props.theme.fontWeights.semibold};
  margin-top: ${props => props.theme.spacing.lg};
  transition: ${props => props.theme.transitions.fast};

  &:hover {
    background: ${props => props.theme.colors.accent};
    transform: translateY(-1px);
  }
`;

const EmptyCart = styled.div`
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

const Cart = () => {
  const { t } = useTranslation();
  const { language } = useLanguage();
  const { items, removeFromCart, updateQuantity, getCartTotal, getCartItemsCount } = useCart();

  const subtotal = getCartTotal();
  const shipping = subtotal > 1000 ? 0 : 50;
  const total = subtotal + shipping;

  if (items.length === 0) {
    return (
      <CartContainer>
        <Container>
          <CartHeader>
            <CartTitle>{t('cart.title')}</CartTitle>
          </CartHeader>
          
          <EmptyCart>
            <ShoppingBag size={80} color="#ccc" style={{ margin: '0 auto 2rem' }} />
            <h2>{t('cart.empty')}</h2>
            <p>Add some beautiful products to your cart and they will appear here.</p>
            <ContinueShoppingButton to="/">
              <ArrowLeft size={20} />
              {t('cart.continueShopping')}
            </ContinueShoppingButton>
          </EmptyCart>
        </Container>
      </CartContainer>
    );
  }

  return (
    <CartContainer>
      <Container>
        <CartHeader>
          <CartTitle>{t('cart.title')} ({getCartItemsCount()})</CartTitle>
        </CartHeader>

        <CartGrid>
          <CartItems>
            {items.map((item, index) => {
              const itemName = language === 'ar' ? item.nameAr : item.name;
              const currentPrice = item.salePrice || item.price;
              
              return (
                <CartItem
                  key={item.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, delay: index * 0.1 }}
                >
                  <ItemImage src={item.image} alt={itemName} />
                  
                  <ItemDetails>
                    <ItemInfo>
                      <h3>{itemName}</h3>
                      <p>{item.category}</p>
                      
                      <ItemPrice>
                        <span className="current-price">
                          {currentPrice.toLocaleString()} {t('product.price')}
                        </span>
                        {item.salePrice && (
                          <span className="original-price">
                            {item.price.toLocaleString()} {t('product.price')}
                          </span>
                        )}
                      </ItemPrice>
                    </ItemInfo>

                    <ItemActions>
                      <QuantityControls>
                        <QuantityButton
                          onClick={() => updateQuantity(item.id, item.quantity - 1)}
                          disabled={item.quantity <= 1}
                        >
                          <Minus size={16} />
                        </QuantityButton>
                        <QuantityDisplay>{item.quantity}</QuantityDisplay>
                        <QuantityButton
                          onClick={() => updateQuantity(item.id, item.quantity + 1)}
                        >
                          <Plus size={16} />
                        </QuantityButton>
                      </QuantityControls>

                      <RemoveButton onClick={() => removeFromCart(item.id)}>
                        <Trash2 size={16} />
                        {t('cart.remove')}
                      </RemoveButton>
                    </ItemActions>
                  </ItemDetails>
                </CartItem>
              );
            })}
          </CartItems>

          <CartSummary>
            <SummaryTitle>Order Summary</SummaryTitle>
            
            <SummaryRow>
              <span>{t('cart.subtotal')}</span>
              <span>{subtotal.toLocaleString()} {t('product.price')}</span>
            </SummaryRow>
            
            <SummaryRow>
              <span>{t('cart.shipping')}</span>
              <span>
                {shipping === 0 ? 'Free' : `${shipping} ${t('product.price')}`}
              </span>
            </SummaryRow>
            
            <SummaryRow className="total">
              <span>{t('cart.total')}</span>
              <span>{total.toLocaleString()} {t('product.price')}</span>
            </SummaryRow>

            <CheckoutButton to="/checkout">
              {t('cart.checkout')}
              <ArrowLeft size={20} style={{ transform: 'rotate(180deg)' }} />
            </CheckoutButton>

            <ContinueShoppingButton to="/" style={{ marginTop: '1rem', width: '100%', justifyContent: 'center' }}>
              <ArrowLeft size={18} />
              {t('cart.continueShopping')}
            </ContinueShoppingButton>
          </CartSummary>
        </CartGrid>
      </Container>
    </CartContainer>
  );
};

export default Cart;
