import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import styled from 'styled-components';
import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { CreditCard, Truck, Shield, Check, ArrowLeft } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import toast from 'react-hot-toast';

const CheckoutContainer = styled.div`
  min-height: 100vh;
  padding: ${props => props.theme.spacing.xl} 0;
  background: ${props => props.theme.colors.gray[50]};
`;

const Container = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 ${props => props.theme.spacing.lg};
`;

const CheckoutHeader = styled.div`
  text-align: center;
  margin-bottom: ${props => props.theme.spacing['2xl']};
`;

const CheckoutTitle = styled.h1`
  font-family: ${props => props.theme.fonts.heading};
  font-size: ${props => props.theme.fontSizes['4xl']};
  font-weight: ${props => props.theme.fontWeights.bold};
  color: ${props => props.theme.colors.primary};
  margin-bottom: ${props => props.theme.spacing.lg};
`;

const CheckoutGrid = styled.div`
  display: grid;
  grid-template-columns: 2fr 1fr;
  gap: ${props => props.theme.spacing['2xl']};

  @media (max-width: ${props => props.theme.breakpoints.lg}) {
    grid-template-columns: 1fr;
  }
`;

const CheckoutForm = styled.div``;

const FormSection = styled(motion.div)`
  background: ${props => props.theme.colors.white};
  border-radius: ${props => props.theme.borderRadius.lg};
  box-shadow: ${props => props.theme.shadows.sm};
  padding: ${props => props.theme.spacing.xl};
  margin-bottom: ${props => props.theme.spacing.lg};
`;

const SectionTitle = styled.h2`
  display: flex;
  align-items: center;
  gap: ${props => props.theme.spacing.md};
  font-size: ${props => props.theme.fontSizes.xl};
  font-weight: ${props => props.theme.fontWeights.semibold};
  color: ${props => props.theme.colors.primary};
  margin-bottom: ${props => props.theme.spacing.lg};
  padding-bottom: ${props => props.theme.spacing.md};
  border-bottom: 1px solid ${props => props.theme.colors.gray[200]};

  svg {
    color: ${props => props.theme.colors.accent};
  }
`;

const FormGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: ${props => props.theme.spacing.lg};
`;

const FormGroup = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${props => props.theme.spacing.sm};
`;

const Label = styled.label`
  font-weight: ${props => props.theme.fontWeights.medium};
  color: ${props => props.theme.colors.primary};
  font-size: ${props => props.theme.fontSizes.sm};
`;

const Input = styled.input`
  padding: ${props => props.theme.spacing.md};
  border: 1px solid ${props => props.theme.colors.gray[300]};
  border-radius: ${props => props.theme.borderRadius.md};
  font-size: ${props => props.theme.fontSizes.md};
  transition: ${props => props.theme.transitions.fast};

  &:focus {
    outline: none;
    border-color: ${props => props.theme.colors.accent};
    box-shadow: 0 0 0 3px rgba(212, 175, 55, 0.1);
  }

  &::placeholder {
    color: ${props => props.theme.colors.gray[400]};
  }
`;

const Select = styled.select`
  padding: ${props => props.theme.spacing.md};
  border: 1px solid ${props => props.theme.colors.gray[300]};
  border-radius: ${props => props.theme.borderRadius.md};
  font-size: ${props => props.theme.fontSizes.md};
  background: ${props => props.theme.colors.white};
  cursor: pointer;
  transition: ${props => props.theme.transitions.fast};

  &:focus {
    outline: none;
    border-color: ${props => props.theme.colors.accent};
    box-shadow: 0 0 0 3px rgba(212, 175, 55, 0.1);
  }
`;

const PaymentMethods = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
  gap: ${props => props.theme.spacing.md};
  margin-bottom: ${props => props.theme.spacing.lg};
`;

const PaymentMethod = styled.label`
  display: flex;
  align-items: center;
  gap: ${props => props.theme.spacing.md};
  padding: ${props => props.theme.spacing.lg};
  border: 2px solid ${props => props.checked ? props.theme.colors.accent : props.theme.colors.gray[200]};
  border-radius: ${props => props.theme.borderRadius.md};
  cursor: pointer;
  transition: ${props => props.theme.transitions.fast};
  background: ${props => props.checked ? props.theme.colors.accent + '10' : props.theme.colors.white};

  &:hover {
    border-color: ${props => props.theme.colors.accent};
  }

  input {
    margin: 0;
  }

  span {
    font-weight: ${props => props.theme.fontWeights.medium};
  }
`;

const PromoSection = styled.div`
  display: flex;
  gap: ${props => props.theme.spacing.md};
  margin-bottom: ${props => props.theme.spacing.lg};

  @media (max-width: ${props => props.theme.breakpoints.sm}) {
    flex-direction: column;
  }
`;

const PromoInput = styled(Input)`
  flex: 1;
`;

const PromoButton = styled.button`
  padding: ${props => props.theme.spacing.md} ${props => props.theme.spacing.lg};
  background: ${props => props.theme.colors.accent};
  color: ${props => props.theme.colors.white};
  border: none;
  border-radius: ${props => props.theme.borderRadius.md};
  font-weight: ${props => props.theme.fontWeights.medium};
  cursor: pointer;
  transition: ${props => props.theme.transitions.fast};

  &:hover {
    background: ${props => props.theme.colors.gold};
  }
`;

const OrderSummary = styled.div`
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

const OrderItem = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: ${props => props.theme.spacing.md} 0;
  border-bottom: 1px solid ${props => props.theme.colors.gray[100]};

  &:last-child {
    border-bottom: none;
  }

  .item-info {
    flex: 1;
    
    h4 {
      font-size: ${props => props.theme.fontSizes.sm};
      font-weight: ${props => props.theme.fontWeights.medium};
      margin-bottom: 2px;
    }
    
    p {
      font-size: ${props => props.theme.fontSizes.xs};
      color: ${props => props.theme.colors.gray[500]};
    }
  }

  .item-price {
    font-weight: ${props => props.theme.fontWeights.semibold};
    color: ${props => props.theme.colors.primary};
  }
`;

const SummaryRow = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin: ${props => props.theme.spacing.md} 0;
  
  &.total {
    padding-top: ${props => props.theme.spacing.md};
    border-top: 2px solid ${props => props.theme.colors.gray[200]};
    font-size: ${props => props.theme.fontSizes.lg};
    font-weight: ${props => props.theme.fontWeights.bold};
    color: ${props => props.theme.colors.primary};
  }

  &.discount {
    color: ${props => props.theme.colors.success};
  }
`;

const PlaceOrderButton = styled.button`
  width: 100%;
  padding: ${props => props.theme.spacing.lg};
  background: ${props => props.theme.colors.primary};
  color: ${props => props.theme.colors.white};
  border: none;
  border-radius: ${props => props.theme.borderRadius.md};
  font-size: ${props => props.theme.fontSizes.lg};
  font-weight: ${props => props.theme.fontWeights.semibold};
  cursor: pointer;
  margin-top: ${props => props.theme.spacing.lg};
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

const BackButton = styled.button`
  display: flex;
  align-items: center;
  gap: ${props => props.theme.spacing.sm};
  padding: ${props => props.theme.spacing.md} ${props => props.theme.spacing.lg};
  background: none;
  border: 1px solid ${props => props.theme.colors.gray[300]};
  border-radius: ${props => props.theme.borderRadius.md};
  color: ${props => props.theme.colors.primary};
  cursor: pointer;
  margin-bottom: ${props => props.theme.spacing.lg};
  transition: ${props => props.theme.transitions.fast};

  &:hover {
    background: ${props => props.theme.colors.gray[50]};
  }
`;

const SecurityBadges = styled.div`
  display: flex;
  justify-content: center;
  gap: ${props => props.theme.spacing.lg};
  margin-top: ${props => props.theme.spacing.lg};
  padding-top: ${props => props.theme.spacing.lg};
  border-top: 1px solid ${props => props.theme.colors.gray[200]};

  .badge {
    display: flex;
    align-items: center;
    gap: ${props => props.theme.spacing.xs};
    font-size: ${props => props.theme.fontSizes.xs};
    color: ${props => props.theme.colors.gray[600]};

    svg {
      color: ${props => props.theme.colors.success};
    }
  }
`;

const Checkout = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const { items, getCartTotal, clearCart } = useCart();
  const { user } = useAuth();
  
  const [formData, setFormData] = useState({
    email: user?.email || '',
    firstName: user?.firstName || '',
    lastName: user?.lastName || '',
    phone: user?.phone || '',
    address: '',
    city: '',
    country: 'Egypt',
    zipCode: '',
    paymentMethod: 'card',
    cardNumber: '',
    expiryDate: '',
    cvv: '',
    cardName: ''
  });
  
  const [promoCode, setPromoCode] = useState('');
  const [discount, setDiscount] = useState(0);
  const [isProcessing, setIsProcessing] = useState(false);

  const subtotal = getCartTotal();
  const shipping = subtotal > 1000 ? 0 : 50;
  const total = subtotal + shipping - discount;

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handlePromoCode = () => {
    // Simulate promo code validation
    if (promoCode.toLowerCase() === 'welcome15') {
      setDiscount(subtotal * 0.15);
      toast.success('Promo code applied! 15% discount');
    } else if (promoCode.toLowerCase() === 'save10') {
      setDiscount(100);
      toast.success('Promo code applied! 100 EGP discount');
    } else {
      toast.error('Invalid promo code');
    }
  };

  const handlePlaceOrder = async (e) => {
    e.preventDefault();
    setIsProcessing(true);

    // Simulate order processing
    setTimeout(() => {
      clearCart();
      toast.success('Order placed successfully!');
      navigate('/profile?tab=orders');
      setIsProcessing(false);
    }, 2000);
  };

  if (items.length === 0) {
    navigate('/cart');
    return null;
  }

  return (
    <CheckoutContainer>
      <Container>
        <CheckoutHeader>
          <BackButton onClick={() => navigate('/cart')}>
            <ArrowLeft size={18} />
            Back to Cart
          </BackButton>
          <CheckoutTitle>{t('checkout.title')}</CheckoutTitle>
        </CheckoutHeader>

        <CheckoutGrid>
          <CheckoutForm>
            <form onSubmit={handlePlaceOrder}>
              {/* Contact Information */}
              <FormSection
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3 }}
              >
                <SectionTitle>
                  <CreditCard size={24} />
                  Contact Information
                </SectionTitle>
                
                <FormGrid>
                  <FormGroup>
                    <Label>{t('form.email')}</Label>
                    <Input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      required
                      placeholder="your@email.com"
                    />
                  </FormGroup>
                </FormGrid>
              </FormSection>

              {/* Shipping Information */}
              <FormSection
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: 0.1 }}
              >
                <SectionTitle>
                  <Truck size={24} />
                  {t('checkout.shipping')}
                </SectionTitle>
                
                <FormGrid>
                  <FormGroup>
                    <Label>{t('form.firstName')}</Label>
                    <Input
                      type="text"
                      name="firstName"
                      value={formData.firstName}
                      onChange={handleInputChange}
                      required
                    />
                  </FormGroup>
                  
                  <FormGroup>
                    <Label>{t('form.lastName')}</Label>
                    <Input
                      type="text"
                      name="lastName"
                      value={formData.lastName}
                      onChange={handleInputChange}
                      required
                    />
                  </FormGroup>
                  
                  <FormGroup style={{ gridColumn: '1 / -1' }}>
                    <Label>{t('form.address')}</Label>
                    <Input
                      type="text"
                      name="address"
                      value={formData.address}
                      onChange={handleInputChange}
                      required
                      placeholder="Street address"
                    />
                  </FormGroup>
                  
                  <FormGroup>
                    <Label>{t('form.city')}</Label>
                    <Input
                      type="text"
                      name="city"
                      value={formData.city}
                      onChange={handleInputChange}
                      required
                    />
                  </FormGroup>
                  
                  <FormGroup>
                    <Label>{t('form.country')}</Label>
                    <Select
                      name="country"
                      value={formData.country}
                      onChange={handleInputChange}
                      required
                    >
                      <option value="Egypt">Egypt</option>
                      <option value="UAE">UAE</option>
                      <option value="Saudi Arabia">Saudi Arabia</option>
                    </Select>
                  </FormGroup>
                  
                  <FormGroup>
                    <Label>{t('form.phone')}</Label>
                    <Input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleInputChange}
                      required
                      placeholder="+20 123 456 7890"
                    />
                  </FormGroup>
                </FormGrid>
              </FormSection>

              {/* Payment Method */}
              <FormSection
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: 0.2 }}
              >
                <SectionTitle>
                  <Shield size={24} />
                  {t('checkout.payment')}
                </SectionTitle>
                
                <PaymentMethods>
                  <PaymentMethod checked={formData.paymentMethod === 'card'}>
                    <input
                      type="radio"
                      name="paymentMethod"
                      value="card"
                      checked={formData.paymentMethod === 'card'}
                      onChange={handleInputChange}
                    />
                    <span>Credit Card</span>
                  </PaymentMethod>
                  
                  <PaymentMethod checked={formData.paymentMethod === 'cod'}>
                    <input
                      type="radio"
                      name="paymentMethod"
                      value="cod"
                      checked={formData.paymentMethod === 'cod'}
                      onChange={handleInputChange}
                    />
                    <span>Cash on Delivery</span>
                  </PaymentMethod>
                </PaymentMethods>

                {formData.paymentMethod === 'card' && (
                  <FormGrid>
                    <FormGroup style={{ gridColumn: '1 / -1' }}>
                      <Label>Card Number</Label>
                      <Input
                        type="text"
                        name="cardNumber"
                        value={formData.cardNumber}
                        onChange={handleInputChange}
                        required
                        placeholder="1234 5678 9012 3456"
                      />
                    </FormGroup>
                    
                    <FormGroup>
                      <Label>Expiry Date</Label>
                      <Input
                        type="text"
                        name="expiryDate"
                        value={formData.expiryDate}
                        onChange={handleInputChange}
                        required
                        placeholder="MM/YY"
                      />
                    </FormGroup>
                    
                    <FormGroup>
                      <Label>CVV</Label>
                      <Input
                        type="text"
                        name="cvv"
                        value={formData.cvv}
                        onChange={handleInputChange}
                        required
                        placeholder="123"
                      />
                    </FormGroup>
                    
                    <FormGroup style={{ gridColumn: '1 / -1' }}>
                      <Label>Cardholder Name</Label>
                      <Input
                        type="text"
                        name="cardName"
                        value={formData.cardName}
                        onChange={handleInputChange}
                        required
                        placeholder="Name on card"
                      />
                    </FormGroup>
                  </FormGrid>
                )}
              </FormSection>
            </form>
          </CheckoutForm>

          <OrderSummary>
            <SummaryTitle>Order Summary</SummaryTitle>
            
            {items.map((item) => (
              <OrderItem key={item.id}>
                <div className="item-info">
                  <h4>{item.name}</h4>
                  <p>Qty: {item.quantity}</p>
                </div>
                <div className="item-price">
                  {((item.salePrice || item.price) * item.quantity).toLocaleString()} {t('product.price')}
                </div>
              </OrderItem>
            ))}

            <PromoSection>
              <PromoInput
                type="text"
                placeholder={t('checkout.promoCode')}
                value={promoCode}
                onChange={(e) => setPromoCode(e.target.value)}
              />
              <PromoButton onClick={handlePromoCode}>
                {t('checkout.applyPromo')}
              </PromoButton>
            </PromoSection>
            
            <SummaryRow>
              <span>Subtotal</span>
              <span>{subtotal.toLocaleString()} {t('product.price')}</span>
            </SummaryRow>
            
            <SummaryRow>
              <span>Shipping</span>
              <span>
                {shipping === 0 ? 'Free' : `${shipping} ${t('product.price')}`}
              </span>
            </SummaryRow>
            
            {discount > 0 && (
              <SummaryRow className="discount">
                <span>Discount</span>
                <span>-{discount.toLocaleString()} {t('product.price')}</span>
              </SummaryRow>
            )}
            
            <SummaryRow className="total">
              <span>Total</span>
              <span>{total.toLocaleString()} {t('product.price')}</span>
            </SummaryRow>

            <PlaceOrderButton
              onClick={handlePlaceOrder}
              disabled={isProcessing}
            >
              {isProcessing ? 'Processing...' : t('checkout.placeOrder')}
            </PlaceOrderButton>

            <SecurityBadges>
              <div className="badge">
                <Shield size={16} />
                <span>Secure Payment</span>
              </div>
              <div className="badge">
                <Check size={16} />
                <span>SSL Encrypted</span>
              </div>
            </SecurityBadges>
          </OrderSummary>
        </CheckoutGrid>
      </Container>
    </CheckoutContainer>
  );
};

export default Checkout;
