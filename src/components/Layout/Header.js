import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import styled from 'styled-components';
import { useTranslation } from 'react-i18next';
import { Search, ShoppingBag, Heart, User, Menu, X, Globe } from 'lucide-react';
import { useCart } from '../../context/CartContext';
import { useWishlist } from '../../context/WishlistContext';
import { useAuth } from '../../context/AuthContext';
import { useLanguage } from '../../context/LanguageContext';

const HeaderContainer = styled.header`
  background: ${props => props.theme.colors.white};
  box-shadow: ${props => props.theme.shadows.sm};
  position: sticky;
  top: 0;
  z-index: 100;
  transition: all 0.3s ease;
`;

const TopBar = styled.div`
  background: ${props => props.theme.colors.primary};
  color: ${props => props.theme.colors.white};
  padding: ${props => props.theme.spacing.xs} 0;
  text-align: center;
  font-size: ${props => props.theme.fontSizes.sm};
`;

const Nav = styled.nav`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: ${props => props.theme.spacing.md} ${props => props.theme.spacing.lg};
  max-width: 1200px;
  margin: 0 auto;

  @media (max-width: ${props => props.theme.breakpoints.lg}) {
    padding: ${props => props.theme.spacing.md};
  }
`;

const Logo = styled(Link)`
  display: flex;
  align-items: center;
  text-decoration: none;
  transition: ${props => props.theme.transitions.normal};

  &:hover {
    transform: scale(1.05);
  }
`;

const LogoImage = styled.img`
  height: 40px;
  width: auto;
  object-fit: contain;

  @media (max-width: ${props => props.theme.breakpoints.md}) {
    height: 35px;
  }
`;

const NavLinks = styled.div`
  display: flex;
  align-items: center;
  gap: ${props => props.theme.spacing.lg};

  @media (max-width: ${props => props.theme.breakpoints.lg}) {
    display: none;
  }
`;

const NavLink = styled(Link)`
  color: ${props => props.theme.colors.primary};
  text-decoration: none;
  font-weight: ${props => props.theme.fontWeights.medium};
  transition: ${props => props.theme.transitions.fast};
  position: relative;

  &:hover {
    color: ${props => props.theme.colors.accent};
  }

  &::after {
    content: '';
    position: absolute;
    bottom: -5px;
    left: 0;
    width: 0;
    height: 2px;
    background: ${props => props.theme.colors.accent};
    transition: ${props => props.theme.transitions.fast};
  }

  &:hover::after {
    width: 100%;
  }
`;

const SearchContainer = styled.div`
  display: flex;
  align-items: center;
  background: ${props => props.theme.colors.gray[100]};
  border-radius: ${props => props.theme.borderRadius.full};
  padding: ${props => props.theme.spacing.xs} ${props => props.theme.spacing.md};
  min-width: 300px;

  @media (max-width: ${props => props.theme.breakpoints.md}) {
    min-width: 200px;
  }

  @media (max-width: ${props => props.theme.breakpoints.sm}) {
    display: none;
  }
`;

const SearchInput = styled.input`
  background: none;
  border: none;
  outline: none;
  flex: 1;
  padding: ${props => props.theme.spacing.xs};
  font-size: ${props => props.theme.fontSizes.sm};

  &::placeholder {
    color: ${props => props.theme.colors.gray[500]};
  }
`;

const ActionButtons = styled.div`
  display: flex;
  align-items: center;
  gap: ${props => props.theme.spacing.md};
`;

const ActionButton = styled.button`
  position: relative;
  background: none;
  border: none;
  color: ${props => props.theme.colors.primary};
  cursor: pointer;
  padding: ${props => props.theme.spacing.xs};
  border-radius: ${props => props.theme.borderRadius.md};
  transition: ${props => props.theme.transitions.fast};

  &:hover {
    background: ${props => props.theme.colors.gray[100]};
    color: ${props => props.theme.colors.accent};
  }
`;

const Badge = styled.span`
  position: absolute;
  top: -5px;
  right: -5px;
  background: ${props => props.theme.colors.accent};
  color: ${props => props.theme.colors.white};
  border-radius: ${props => props.theme.borderRadius.full};
  width: 18px;
  height: 18px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: ${props => props.theme.fontSizes.xs};
  font-weight: ${props => props.theme.fontWeights.bold};
`;

const MobileMenuButton = styled.button`
  display: none;
  background: none;
  border: none;
  color: ${props => props.theme.colors.primary};
  cursor: pointer;
  padding: ${props => props.theme.spacing.xs};

  @media (max-width: ${props => props.theme.breakpoints.lg}) {
    display: block;
  }
`;

const MobileMenu = styled.div`
  display: none;
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: ${props => props.theme.colors.white};
  z-index: ${props => props.theme.zIndex.modal};
  padding: ${props => props.theme.spacing.lg};

  &.open {
    display: block;
  }

  @media (min-width: ${props => props.theme.breakpoints.lg}) {
    display: none !important;
  }
`;

const MobileMenuHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: ${props => props.theme.spacing.xl};
`;

const MobileNavLinks = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${props => props.theme.spacing.lg};
`;

const LanguageSelector = styled.select`
  background: none;
  border: 1px solid ${props => props.theme.colors.gray[300]};
  border-radius: ${props => props.theme.borderRadius.md};
  padding: ${props => props.theme.spacing.xs};
  color: ${props => props.theme.colors.primary};
  cursor: pointer;
`;

const Header = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const { getCartItemsCount } = useCart();
  const { items: wishlistItems } = useWishlist();
  const { isAuthenticated, logout } = useAuth();
  const { language, changeLanguage } = useLanguage();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/search?q=${encodeURIComponent(searchQuery)}`);
      setSearchQuery('');
    }
  };

  const handleLanguageChange = (e) => {
    changeLanguage(e.target.value);
  };

  return (
    <HeaderContainer>
      <TopBar>
Free shipping on orders over 1000 EGP
      </TopBar>
      
      <Nav>
        <Logo to="/">
          <LogoImage src="/imgs/logo.png" alt="Helvya" />
        </Logo>

        <NavLinks>
          <NavLink to="/">{t('nav.home')}</NavLink>
          <NavLink to="/category/skincare">{t('nav.skincare')}</NavLink>
          <NavLink to="/category/makeup">{t('nav.makeup')}</NavLink>
          <NavLink to="/category/haircare">{t('nav.haircare')}</NavLink>
          <NavLink to="/category/perfumes">{t('nav.perfumes')}</NavLink>
        </NavLinks>

        <SearchContainer>
          <Search size={20} />
          <form onSubmit={handleSearch} style={{ flex: 1 }}>
            <SearchInput
              type="text"
              placeholder={t('nav.search')}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </form>
        </SearchContainer>

        <ActionButtons>
          <LanguageSelector value={language} onChange={handleLanguageChange}>
            <option value="en">EN</option>
            <option value="ar">AR</option>
          </LanguageSelector>

          <ActionButton onClick={() => navigate('/wishlist')}>
            <Heart size={20} />
            {wishlistItems.length > 0 && <Badge>{wishlistItems.length}</Badge>}
          </ActionButton>

          <ActionButton onClick={() => navigate('/cart')}>
            <ShoppingBag size={20} />
            {getCartItemsCount() > 0 && <Badge>{getCartItemsCount()}</Badge>}
          </ActionButton>

          {isAuthenticated ? (
            <ActionButton onClick={() => navigate('/profile')}>
              <User size={20} />
            </ActionButton>
          ) : (
            <ActionButton onClick={() => navigate('/login')}>
              <User size={20} />
            </ActionButton>
          )}

          <MobileMenuButton onClick={() => setIsMobileMenuOpen(true)}>
            <Menu size={24} />
          </MobileMenuButton>
        </ActionButtons>
      </Nav>

      <MobileMenu className={isMobileMenuOpen ? 'open' : ''}>
        <MobileMenuHeader>
          <Logo to="/" onClick={() => setIsMobileMenuOpen(false)}>
            Luxe<span>Beauty</span>
          </Logo>
          <ActionButton onClick={() => setIsMobileMenuOpen(false)}>
            <X size={24} />
          </ActionButton>
        </MobileMenuHeader>

        <MobileNavLinks>
          <NavLink to="/" onClick={() => setIsMobileMenuOpen(false)}>
            {t('nav.home')}
          </NavLink>
          <NavLink to="/category/skincare" onClick={() => setIsMobileMenuOpen(false)}>
            {t('nav.skincare')}
          </NavLink>
          <NavLink to="/category/makeup" onClick={() => setIsMobileMenuOpen(false)}>
            {t('nav.makeup')}
          </NavLink>
          <NavLink to="/category/haircare" onClick={() => setIsMobileMenuOpen(false)}>
            {t('nav.haircare')}
          </NavLink>
          <NavLink to="/category/perfumes" onClick={() => setIsMobileMenuOpen(false)}>
            {t('nav.perfumes')}
          </NavLink>
          
          <SearchContainer style={{ minWidth: 'auto', width: '100%' }}>
            <Search size={20} />
            <form onSubmit={handleSearch} style={{ flex: 1 }}>
              <SearchInput
                type="text"
                placeholder={t('nav.search')}
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </form>
          </SearchContainer>
        </MobileNavLinks>
      </MobileMenu>
    </HeaderContainer>
  );
};

export default Header;
