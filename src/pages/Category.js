import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import styled from 'styled-components';
import { motion } from 'framer-motion';
import { Filter, Grid, List } from 'lucide-react';
import ProductCard from '../components/Product/ProductCard';
import { categories, getProductsByCategory } from '../data/products';
import { useLanguage } from '../context/LanguageContext';

const CategoryContainer = styled.div`
  min-height: 100vh;
  padding-top: ${props => props.theme.spacing.xl};
`;

const CategoryHeader = styled.section`
  background: linear-gradient(135deg, #f8f9fa 0%, #e9ecef 100%);
  padding: ${props => props.theme.spacing['3xl']} 0;
  text-align: center;
`;

const Container = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 ${props => props.theme.spacing.lg};
`;

const CategoryTitle = styled(motion.h1)`
  font-family: ${props => props.theme.fonts.heading};
  font-size: ${props => props.theme.fontSizes['5xl']};
  font-weight: ${props => props.theme.fontWeights.bold};
  color: ${props => props.theme.colors.primary};
  margin-bottom: ${props => props.theme.spacing.lg};

  @media (max-width: ${props => props.theme.breakpoints.md}) {
    font-size: ${props => props.theme.fontSizes['4xl']};
  }
`;

const CategoryDescription = styled(motion.p)`
  font-size: ${props => props.theme.fontSizes.xl};
  color: ${props => props.theme.colors.gray[600]};
  max-width: 600px;
  margin: 0 auto;
`;

const ProductsSection = styled.section`
  padding: ${props => props.theme.spacing['3xl']} 0;
`;

const FilterBar = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: ${props => props.theme.spacing['2xl']};
  padding: ${props => props.theme.spacing.lg};
  background: ${props => props.theme.colors.white};
  border-radius: ${props => props.theme.borderRadius.lg};
  box-shadow: ${props => props.theme.shadows.sm};

  @media (max-width: ${props => props.theme.breakpoints.md}) {
    flex-direction: column;
    gap: ${props => props.theme.spacing.lg};
    align-items: stretch;
  }
`;

const FilterLeft = styled.div`
  display: flex;
  align-items: center;
  gap: ${props => props.theme.spacing.lg};

  @media (max-width: ${props => props.theme.breakpoints.sm}) {
    flex-direction: column;
    align-items: stretch;
    gap: ${props => props.theme.spacing.md};
  }
`;

const FilterButton = styled.button`
  display: flex;
  align-items: center;
  gap: ${props => props.theme.spacing.sm};
  padding: ${props => props.theme.spacing.md} ${props => props.theme.spacing.lg};
  background: ${props => props.theme.colors.gray[100]};
  border: none;
  border-radius: ${props => props.theme.borderRadius.md};
  color: ${props => props.theme.colors.primary};
  cursor: pointer;
  font-weight: ${props => props.theme.fontWeights.medium};
  transition: ${props => props.theme.transitions.fast};

  &:hover {
    background: ${props => props.theme.colors.gray[200]};
  }

  &.active {
    background: ${props => props.theme.colors.accent};
    color: ${props => props.theme.colors.white};
  }
`;

const SortSelect = styled.select`
  padding: ${props => props.theme.spacing.md} ${props => props.theme.spacing.lg};
  border: 1px solid ${props => props.theme.colors.gray[300]};
  border-radius: ${props => props.theme.borderRadius.md};
  background: ${props => props.theme.colors.white};
  color: ${props => props.theme.colors.primary};
  cursor: pointer;
  font-size: ${props => props.theme.fontSizes.sm};

  &:focus {
    outline: none;
    border-color: ${props => props.theme.colors.accent};
  }
`;

const ViewToggle = styled.div`
  display: flex;
  gap: ${props => props.theme.spacing.xs};
`;

const ViewButton = styled.button`
  display: flex;
  align-items: center;
  justify-content: center;
  width: 40px;
  height: 40px;
  background: ${props => props.active ? props.theme.colors.accent : props.theme.colors.gray[100]};
  color: ${props => props.active ? props.theme.colors.white : props.theme.colors.primary};
  border: none;
  border-radius: ${props => props.theme.borderRadius.md};
  cursor: pointer;
  transition: ${props => props.theme.transitions.fast};

  &:hover {
    background: ${props => props.active ? props.theme.colors.gold : props.theme.colors.gray[200]};
  }
`;

const ProductsGrid = styled(motion.div)`
  display: grid;
  grid-template-columns: ${props => props.view === 'grid' ? 'repeat(auto-fill, minmax(280px, 1fr))' : '1fr'};
  gap: ${props => props.theme.spacing.xl};
`;

const ResultsInfo = styled.div`
  margin-bottom: ${props => props.theme.spacing.lg};
  color: ${props => props.theme.colors.gray[600]};
  font-size: ${props => props.theme.fontSizes.sm};
`;

const FilterPanel = styled(motion.div)`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.5);
  z-index: ${props => props.theme.zIndex.modal};
  display: flex;
  justify-content: flex-end;

  @media (min-width: ${props => props.theme.breakpoints.lg}) {
    display: none;
  }
`;

const FilterContent = styled(motion.div)`
  background: ${props => props.theme.colors.white};
  width: 300px;
  height: 100%;
  padding: ${props => props.theme.spacing.xl};
  overflow-y: auto;
`;

const FilterGroup = styled.div`
  margin-bottom: ${props => props.theme.spacing.xl};

  h3 {
    font-weight: ${props => props.theme.fontWeights.semibold};
    margin-bottom: ${props => props.theme.spacing.md};
    color: ${props => props.theme.colors.primary};
  }
`;

const PriceRange = styled.div`
  display: flex;
  gap: ${props => props.theme.spacing.md};
  align-items: center;

  input {
    flex: 1;
    padding: ${props => props.theme.spacing.sm};
    border: 1px solid ${props => props.theme.colors.gray[300]};
    border-radius: ${props => props.theme.borderRadius.sm};
  }
`;

const CheckboxGroup = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${props => props.theme.spacing.sm};
`;

const CheckboxItem = styled.label`
  display: flex;
  align-items: center;
  gap: ${props => props.theme.spacing.sm};
  cursor: pointer;

  input {
    margin: 0;
  }
`;

const Category = () => {
  const { categoryName: categoryId } = useParams();
  const { language } = useLanguage();
  const [products, setProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [sortBy, setSortBy] = useState('featured');
  const [view, setView] = useState('grid');
  const [showFilters, setShowFilters] = useState(false);
  const [priceRange, setPriceRange] = useState({ min: '', max: '' });

  const category = categories.find(cat => cat.id === categoryId);

  useEffect(() => {
    const categoryProducts = getProductsByCategory(categoryId);
    setProducts(categoryProducts);
    setFilteredProducts(categoryProducts);
  }, [categoryId]);

  useEffect(() => {
    let filtered = [...products];

    // Price filter
    if (priceRange.min || priceRange.max) {
      filtered = filtered.filter(product => {
        const price = product.salePrice || product.price;
        const min = priceRange.min ? parseInt(priceRange.min) : 0;
        const max = priceRange.max ? parseInt(priceRange.max) : Infinity;
        return price >= min && price <= max;
      });
    }

    // Sort products
    switch (sortBy) {
      case 'price-low':
        filtered.sort((a, b) => (a.salePrice || a.price) - (b.salePrice || b.price));
        break;
      case 'price-high':
        filtered.sort((a, b) => (b.salePrice || b.price) - (a.salePrice || a.price));
        break;
      case 'rating':
        filtered.sort((a, b) => b.rating - a.rating);
        break;
      case 'newest':
        filtered.sort((a, b) => b.isNew - a.isNew);
        break;
      default:
        filtered.sort((a, b) => b.isFeatured - a.isFeatured);
    }

    setFilteredProducts(filtered);
  }, [products, sortBy, priceRange]);

  const categoryName = category ? (language === 'ar' ? category.nameAr : category.name) : '';

  if (!category) {
    return <div>Category not found</div>;
  }

  return (
    <CategoryContainer>
      <CategoryHeader>
        <Container>
          <CategoryTitle
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            {categoryName}
          </CategoryTitle>
          <CategoryDescription
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            {category.description}
          </CategoryDescription>
        </Container>
      </CategoryHeader>

      <ProductsSection>
        <Container>
          <FilterBar>
            <FilterLeft>
              <FilterButton
                onClick={() => setShowFilters(true)}
                className={showFilters ? 'active' : ''}
              >
                <Filter size={18} />
                Filters
              </FilterButton>
              
              <SortSelect value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
                <option value="featured">Featured</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
                <option value="rating">Highest Rated</option>
                <option value="newest">Newest</option>
              </SortSelect>
            </FilterLeft>

            <ViewToggle>
              <ViewButton
                active={view === 'grid'}
                onClick={() => setView('grid')}
              >
                <Grid size={18} />
              </ViewButton>
              <ViewButton
                active={view === 'list'}
                onClick={() => setView('list')}
              >
                <List size={18} />
              </ViewButton>
            </ViewToggle>
          </FilterBar>

          <ResultsInfo>
            Showing {filteredProducts.length} of {products.length} products
          </ResultsInfo>

          <ProductsGrid
            view={view}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
          >
            {filteredProducts.map((product, index) => (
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

          {filteredProducts.length === 0 && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              style={{
                textAlign: 'center',
                padding: '4rem 0',
                color: '#666'
              }}
            >
              <h3>No products found</h3>
              <p>Try adjusting your filters or search criteria</p>
            </motion.div>
          )}
        </Container>
      </ProductsSection>

      {/* Mobile Filter Panel */}
      {showFilters && (
        <FilterPanel
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => setShowFilters(false)}
        >
          <FilterContent
            initial={{ x: 300 }}
            animate={{ x: 0 }}
            exit={{ x: 300 }}
            onClick={(e) => e.stopPropagation()}
          >
            <FilterGroup>
              <h3>Price Range</h3>
              <PriceRange>
                <input
                  type="number"
                  placeholder="Min"
                  value={priceRange.min}
                  onChange={(e) => setPriceRange(prev => ({ ...prev, min: e.target.value }))}
                />
                <span>-</span>
                <input
                  type="number"
                  placeholder="Max"
                  value={priceRange.max}
                  onChange={(e) => setPriceRange(prev => ({ ...prev, max: e.target.value }))}
                />
              </PriceRange>
            </FilterGroup>

            <FilterGroup>
              <h3>Product Type</h3>
              <CheckboxGroup>
                <CheckboxItem>
                  <input type="checkbox" />
                  <span>On Sale</span>
                </CheckboxItem>
                <CheckboxItem>
                  <input type="checkbox" />
                  <span>New Arrivals</span>
                </CheckboxItem>
                <CheckboxItem>
                  <input type="checkbox" />
                  <span>Best Sellers</span>
                </CheckboxItem>
              </CheckboxGroup>
            </FilterGroup>
          </FilterContent>
        </FilterPanel>
      )}
    </CategoryContainer>
  );
};

export default Category;
