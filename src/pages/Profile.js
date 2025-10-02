import React, { useState } from 'react';
import styled from 'styled-components';
import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { 
  User, 
  Settings, 
  Package, 
  MapPin, 
  Heart, 
  LogOut, 
  Edit3, 
  Save, 
  X 
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useWishlist } from '../context/WishlistContext';

const ProfileContainer = styled.div`
  min-height: 100vh;
  padding: ${props => props.theme.spacing.xl} 0;
  background: ${props => props.theme.colors.gray[50]};
`;

const Container = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 ${props => props.theme.spacing.lg};
`;

const ProfileGrid = styled.div`
  display: grid;
  grid-template-columns: 300px 1fr;
  gap: ${props => props.theme.spacing['2xl']};

  @media (max-width: ${props => props.theme.breakpoints.lg}) {
    grid-template-columns: 1fr;
  }
`;

const Sidebar = styled.div`
  background: ${props => props.theme.colors.white};
  border-radius: ${props => props.theme.borderRadius.lg};
  box-shadow: ${props => props.theme.shadows.sm};
  padding: ${props => props.theme.spacing.xl};
  height: fit-content;
  position: sticky;
  top: ${props => props.theme.spacing.xl};
`;

const UserInfo = styled.div`
  text-align: center;
  margin-bottom: ${props => props.theme.spacing.xl};
  padding-bottom: ${props => props.theme.spacing.xl};
  border-bottom: 1px solid ${props => props.theme.colors.gray[200]};
`;

const Avatar = styled.div`
  width: 80px;
  height: 80px;
  border-radius: ${props => props.theme.borderRadius.full};
  background: ${props => props.theme.colors.accent};
  color: ${props => props.theme.colors.white};
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: ${props => props.theme.fontSizes['2xl']};
  font-weight: ${props => props.theme.fontWeights.bold};
  margin: 0 auto ${props => props.theme.spacing.md};
`;

const UserName = styled.h2`
  font-size: ${props => props.theme.fontSizes.xl};
  font-weight: ${props => props.theme.fontWeights.semibold};
  color: ${props => props.theme.colors.primary};
  margin-bottom: ${props => props.theme.spacing.xs};
`;

const UserEmail = styled.p`
  color: ${props => props.theme.colors.gray[600]};
  font-size: ${props => props.theme.fontSizes.sm};
`;

const NavMenu = styled.nav``;

const NavItem = styled.button`
  display: flex;
  align-items: center;
  gap: ${props => props.theme.spacing.md};
  width: 100%;
  padding: ${props => props.theme.spacing.md};
  background: ${props => props.active ? props.theme.colors.accent + '20' : 'none'};
  border: none;
  border-radius: ${props => props.theme.borderRadius.md};
  color: ${props => props.active ? props.theme.colors.accent : props.theme.colors.primary};
  cursor: pointer;
  font-size: ${props => props.theme.fontSizes.sm};
  font-weight: ${props => props.theme.fontWeights.medium};
  margin-bottom: ${props => props.theme.spacing.sm};
  transition: ${props => props.theme.transitions.fast};
  text-align: left;

  &:hover {
    background: ${props => props.theme.colors.gray[100]};
  }

  &.logout {
    color: ${props => props.theme.colors.error};
    margin-top: ${props => props.theme.spacing.lg};
    padding-top: ${props => props.theme.spacing.lg};
    border-top: 1px solid ${props => props.theme.colors.gray[200]};

    &:hover {
      background: ${props => props.theme.colors.error + '10'};
    }
  }
`;

const MainContent = styled.div`
  background: ${props => props.theme.colors.white};
  border-radius: ${props => props.theme.borderRadius.lg};
  box-shadow: ${props => props.theme.shadows.sm};
  padding: ${props => props.theme.spacing.xl};
`;

const ContentHeader = styled.div`
  display: flex;
  justify-content: between;
  align-items: center;
  margin-bottom: ${props => props.theme.spacing.xl};
  padding-bottom: ${props => props.theme.spacing.lg};
  border-bottom: 1px solid ${props => props.theme.colors.gray[200]};

  h1 {
    font-size: ${props => props.theme.fontSizes['2xl']};
    font-weight: ${props => props.theme.fontWeights.bold};
    color: ${props => props.theme.colors.primary};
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

  &:disabled {
    background: ${props => props.theme.colors.gray[100]};
    cursor: not-allowed;
  }
`;

const ActionButtons = styled.div`
  display: flex;
  gap: ${props => props.theme.spacing.md};
  margin-top: ${props => props.theme.spacing.xl};
`;

const Button = styled.button`
  display: flex;
  align-items: center;
  gap: ${props => props.theme.spacing.sm};
  padding: ${props => props.theme.spacing.md} ${props => props.theme.spacing.lg};
  border: none;
  border-radius: ${props => props.theme.borderRadius.md};
  font-weight: ${props => props.theme.fontWeights.medium};
  cursor: pointer;
  transition: ${props => props.theme.transitions.fast};

  &.primary {
    background: ${props => props.theme.colors.accent};
    color: ${props => props.theme.colors.white};

    &:hover {
      background: ${props => props.theme.colors.gold};
    }
  }

  &.secondary {
    background: ${props => props.theme.colors.gray[200]};
    color: ${props => props.theme.colors.primary};

    &:hover {
      background: ${props => props.theme.colors.gray[300]};
    }
  }
`;

const OrdersGrid = styled.div`
  display: grid;
  gap: ${props => props.theme.spacing.lg};
`;

const OrderCard = styled.div`
  border: 1px solid ${props => props.theme.colors.gray[200]};
  border-radius: ${props => props.theme.borderRadius.md};
  padding: ${props => props.theme.spacing.lg};

  .order-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: ${props => props.theme.spacing.md};

    h3 {
      font-size: ${props => props.theme.fontSizes.lg};
      font-weight: ${props => props.theme.fontWeights.semibold};
    }

    .status {
      padding: ${props => props.theme.spacing.xs} ${props => props.theme.spacing.sm};
      border-radius: ${props => props.theme.borderRadius.full};
      font-size: ${props => props.theme.fontSizes.xs};
      font-weight: ${props => props.theme.fontWeights.medium};
      background: ${props => props.theme.colors.success + '20'};
      color: ${props => props.theme.colors.success};
    }
  }

  .order-details {
    color: ${props => props.theme.colors.gray[600]};
    font-size: ${props => props.theme.fontSizes.sm};
  }
`;

const StatsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: ${props => props.theme.spacing.lg};
  margin-bottom: ${props => props.theme.spacing.xl};
`;

const StatCard = styled.div`
  text-align: center;
  padding: ${props => props.theme.spacing.lg};
  background: ${props => props.theme.colors.gray[50]};
  border-radius: ${props => props.theme.borderRadius.md};

  .stat-number {
    font-size: ${props => props.theme.fontSizes['2xl']};
    font-weight: ${props => props.theme.fontWeights.bold};
    color: ${props => props.theme.colors.accent};
    margin-bottom: ${props => props.theme.spacing.sm};
  }

  .stat-label {
    color: ${props => props.theme.colors.gray[600]};
    font-size: ${props => props.theme.fontSizes.sm};
  }
`;

const Profile = () => {
  const { t } = useTranslation();
  const { user, logout, updateProfile } = useAuth();
  const { items: wishlistItems } = useWishlist();
  const [activeTab, setActiveTab] = useState('profile');
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({
    firstName: user?.firstName || '',
    lastName: user?.lastName || '',
    email: user?.email || '',
    phone: user?.phone || ''
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSave = () => {
    updateProfile(formData);
    setIsEditing(false);
  };

  const handleCancel = () => {
    setFormData({
      firstName: user?.firstName || '',
      lastName: user?.lastName || '',
      email: user?.email || '',
      phone: user?.phone || ''
    });
    setIsEditing(false);
  };

  const mockOrders = [
    {
      id: '#ORD-001',
      date: '2024-01-15',
      total: 2500,
      status: 'Delivered',
      items: 3
    },
    {
      id: '#ORD-002',
      date: '2024-01-10',
      total: 1200,
      status: 'Shipped',
      items: 2
    }
  ];

  const renderContent = () => {
    switch (activeTab) {
      case 'profile':
        return (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
          >
            <ContentHeader>
              <h1>Profile Information</h1>
            </ContentHeader>

            <FormGrid>
              <FormGroup>
                <Label>{t('form.firstName')}</Label>
                <Input
                  type="text"
                  name="firstName"
                  value={formData.firstName}
                  onChange={handleInputChange}
                  disabled={!isEditing}
                />
              </FormGroup>

              <FormGroup>
                <Label>{t('form.lastName')}</Label>
                <Input
                  type="text"
                  name="lastName"
                  value={formData.lastName}
                  onChange={handleInputChange}
                  disabled={!isEditing}
                />
              </FormGroup>

              <FormGroup>
                <Label>{t('form.email')}</Label>
                <Input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  disabled={!isEditing}
                />
              </FormGroup>

              <FormGroup>
                <Label>{t('form.phone')}</Label>
                <Input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleInputChange}
                  disabled={!isEditing}
                />
              </FormGroup>
            </FormGrid>

            <ActionButtons>
              {isEditing ? (
                <>
                  <Button className="primary" onClick={handleSave}>
                    <Save size={18} />
                    Save Changes
                  </Button>
                  <Button className="secondary" onClick={handleCancel}>
                    <X size={18} />
                    Cancel
                  </Button>
                </>
              ) : (
                <Button className="primary" onClick={() => setIsEditing(true)}>
                  <Edit3 size={18} />
                  Edit Profile
                </Button>
              )}
            </ActionButtons>
          </motion.div>
        );

      case 'orders':
        return (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
          >
            <ContentHeader>
              <h1>Order History</h1>
            </ContentHeader>

            <OrdersGrid>
              {mockOrders.map((order) => (
                <OrderCard key={order.id}>
                  <div className="order-header">
                    <h3>{order.id}</h3>
                    <span className="status">{order.status}</span>
                  </div>
                  <div className="order-details">
                    <p>Date: {order.date}</p>
                    <p>Items: {order.items}</p>
                    <p>Total: {order.total.toLocaleString()} EGP</p>
                  </div>
                </OrderCard>
              ))}
            </OrdersGrid>
          </motion.div>
        );

      case 'dashboard':
        return (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
          >
            <ContentHeader>
              <h1>Dashboard</h1>
            </ContentHeader>

            <StatsGrid>
              <StatCard>
                <div className="stat-number">{mockOrders.length}</div>
                <div className="stat-label">Total Orders</div>
              </StatCard>
              <StatCard>
                <div className="stat-number">{wishlistItems.length}</div>
                <div className="stat-label">Wishlist Items</div>
              </StatCard>
              <StatCard>
                <div className="stat-number">
                  {mockOrders.reduce((sum, order) => sum + order.total, 0).toLocaleString()}
                </div>
                <div className="stat-label">Total Spent (EGP)</div>
              </StatCard>
              <StatCard>
                <div className="stat-number">Gold</div>
                <div className="stat-label">Member Status</div>
              </StatCard>
            </StatsGrid>
          </motion.div>
        );

      default:
        return null;
    }
  };

  if (!user) {
    return <div>Please log in to view your profile.</div>;
  }

  return (
    <ProfileContainer>
      <Container>
        <ProfileGrid>
          <Sidebar>
            <UserInfo>
              <Avatar>
                {user.firstName?.[0]}{user.lastName?.[0]}
              </Avatar>
              <UserName>{user.firstName} {user.lastName}</UserName>
              <UserEmail>{user.email}</UserEmail>
            </UserInfo>

            <NavMenu>
              <NavItem
                active={activeTab === 'dashboard'}
                onClick={() => setActiveTab('dashboard')}
              >
                <Settings size={18} />
                Dashboard
              </NavItem>
              <NavItem
                active={activeTab === 'profile'}
                onClick={() => setActiveTab('profile')}
              >
                <User size={18} />
                Profile
              </NavItem>
              <NavItem
                active={activeTab === 'orders'}
                onClick={() => setActiveTab('orders')}
              >
                <Package size={18} />
                Orders
              </NavItem>
              <NavItem
                active={activeTab === 'addresses'}
                onClick={() => setActiveTab('addresses')}
              >
                <MapPin size={18} />
                Addresses
              </NavItem>
              <NavItem
                active={activeTab === 'wishlist'}
                onClick={() => setActiveTab('wishlist')}
              >
                <Heart size={18} />
                Wishlist
              </NavItem>
              <NavItem className="logout" onClick={logout}>
                <LogOut size={18} />
                {t('nav.logout')}
              </NavItem>
            </NavMenu>
          </Sidebar>

          <MainContent>
            {renderContent()}
          </MainContent>
        </ProfileGrid>
      </Container>
    </ProfileContainer>
  );
};

export default Profile;
