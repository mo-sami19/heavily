import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import React, { useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import styled from 'styled-components';
import ScrollReveal from '../components/Animation/ScrollReveal';
import CategoryCard from '../components/Category/CategoryCard';
import HeroSlider from '../components/Hero/HeroSlider';
import ProductCard from '../components/Product/ProductCard';
import { categories, getFeaturedProducts, getNewProducts } from '../data/products';
import { fadeInLeft, fadeInRight, fadeInUp, scaleIn, staggerContainer } from '../hooks/useScrollAnimation';

const HomeContainer = styled.div`
  min-height: 100vh;
`;


const PrimaryButton = styled(Link)`
  display: inline-flex;
  align-items: center;
  gap: ${props => props.theme.spacing.sm};
  padding: ${props => props.theme.spacing.lg} ${props => props.theme.spacing['2xl']};
  background: ${props => props.theme.colors.accent};
  color: ${props => props.theme.colors.white};
  text-decoration: none;
  border-radius: ${props => props.theme.borderRadius.full};
  font-weight: ${props => props.theme.fontWeights.semibold};
  font-size: ${props => props.theme.fontSizes.lg};
  transition: ${props => props.theme.transitions.normal};
  box-shadow: ${props => props.theme.shadows.lg};

  &:hover {
    background: ${props => props.theme.colors.gold};
    transform: translateY(-2px);
    box-shadow: ${props => props.theme.shadows.xl};
  }
`;

const SecondaryButton = styled.button`
  display: inline-flex;
  align-items: center;
  gap: ${props => props.theme.spacing.sm};
  padding: ${props => props.theme.spacing.lg} ${props => props.theme.spacing['2xl']};
  background: rgba(255, 255, 255, 0.2);
  color: ${props => props.theme.colors.white};
  border: 2px solid rgba(255, 255, 255, 0.3);
  border-radius: ${props => props.theme.borderRadius.full};
  font-weight: ${props => props.theme.fontWeights.semibold};
  font-size: ${props => props.theme.fontSizes.lg};
  cursor: pointer;
  transition: ${props => props.theme.transitions.normal};
  backdrop-filter: blur(10px);

  &:hover {
    background: rgba(255, 255, 255, 0.3);
    border-color: rgba(255, 255, 255, 0.5);
  }
`;

const Section = styled.section`
  padding: ${props => props.theme.spacing['3xl']} 0;
`;

const Container = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 ${props => props.theme.spacing.lg};
`;

const SectionTitle = styled(motion.h2)`
  font-family: ${props => props.theme.fonts.heading};
  font-size: ${props => props.theme.fontSizes['4xl']};
  font-weight: ${props => props.theme.fontWeights.bold};
  text-align: center;
  margin-bottom: ${props => props.theme.spacing['2xl']};
  color: ${props => props.theme.colors.primary};

  @media (max-width: ${props => props.theme.breakpoints.md}) {
    font-size: ${props => props.theme.fontSizes['3xl']};
  }
`;

const SectionSubtitle = styled(motion.p)`
  text-align: center;
  font-size: ${props => props.theme.fontSizes.lg};
  color: ${props => props.theme.colors.gray[600]};
  margin-bottom: ${props => props.theme.spacing['3xl']};
  max-width: 600px;
  margin-left: auto;
  margin-right: auto;
`;

const CategoriesGrid = styled(motion.div)`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: ${props => props.theme.spacing.xl};
  margin-bottom: ${props => props.theme.spacing['2xl']};
`;

const ProductsGrid = styled(motion.div)`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  gap: ${props => props.theme.spacing.xl};
`;

const ViewAllButton = styled(Link)`
  display: inline-flex;
  align-items: center;
  gap: ${props => props.theme.spacing.sm};
  margin: ${props => props.theme.spacing['2xl']} auto 0;
  padding: ${props => props.theme.spacing.md} ${props => props.theme.spacing.xl};
  background: ${props => props.theme.colors.primary};
  color: ${props => props.theme.colors.white};
  text-decoration: none;
  border-radius: ${props => props.theme.borderRadius.full};
  font-weight: ${props => props.theme.fontWeights.medium};
  transition: ${props => props.theme.transitions.normal};

  &:hover {
    background: ${props => props.theme.colors.accent};
    transform: translateY(-1px);
  }
`;

const StatsSection = styled(motion.section)`
  background: ${props => props.theme.colors.gray[100]};
  padding: ${props => props.theme.spacing['3xl']} 0;
`;

const StatsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: ${props => props.theme.spacing.xl};
  text-align: center;
`;

const StatItem = styled(motion.div)`
  h3 {
    font-family: ${props => props.theme.fonts.heading};
    font-size: ${props => props.theme.fontSizes['3xl']};
    font-weight: ${props => props.theme.fontWeights.bold};
    color: ${props => props.theme.colors.accent};
    margin-bottom: ${props => props.theme.spacing.sm};
  }

  p {
    font-size: ${props => props.theme.fontSizes.lg};
    color: ${props => props.theme.colors.gray[600]};
  }
`;

const Home = () => {
  const { t } = useTranslation();
  const featuredProducts = getFeaturedProducts();
  const newProducts = getNewProducts();

  useEffect(() => {
    // Add AOS initialization if needed
    window.scrollTo(0, 0);
  }, []);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 }
    }
  };

  return (
    <HomeContainer>
      {/* Hero Slider */}
      <HeroSlider />

      {/* Categories Section */}
      <Section>
        <Container>
          <ScrollReveal animation={fadeInUp}>
            <SectionTitle>
              Shop by Category
            </SectionTitle>
          </ScrollReveal>
          <ScrollReveal animation={fadeInUp} delay={0.2}>
            <SectionSubtitle>
              Explore our carefully curated collection of premium beauty products
            </SectionSubtitle>
          </ScrollReveal>
          <ScrollReveal animation={staggerContainer}>
            <CategoriesGrid>
              {categories.map((category, index) => (
                <ScrollReveal key={category.id} animation={scaleIn} delay={index * 0.1}>
                  <CategoryCard category={category} />
                </ScrollReveal>
              ))}
            </CategoriesGrid>
          </ScrollReveal>
        </Container>
      </Section>

      {/* Stats Section */}
  
      {/* Featured Products */}
      <Section>
        <Container>
          <ScrollReveal animation={fadeInLeft}>
            <SectionTitle>
              Featured Products
            </SectionTitle>
          </ScrollReveal>
          <ScrollReveal animation={fadeInRight} delay={0.2}>
            <SectionSubtitle>
              Discover our most popular and highly-rated beauty essentials
            </SectionSubtitle>
          </ScrollReveal>
          <ScrollReveal animation={staggerContainer}>
            <ProductsGrid>
              {featuredProducts.map((product, index) => (
                <ScrollReveal key={product.id} animation={scaleIn} delay={index * 0.1}>
                  <ProductCard product={product} />
                </ScrollReveal>
              ))}
            </ProductsGrid>
          </ScrollReveal>
          <ScrollReveal animation={fadeInUp} delay={0.5}>
            <div style={{ textAlign: 'center' }}>
              <ViewAllButton to="/category/skincare">
                View All Products
                <ArrowRight size={18} />
              </ViewAllButton>
            </div>
          </ScrollReveal>
        </Container>
      </Section>

      {/* New Arrivals */}
      <Section style={{ background: '#f8f9fa' }}>
        <Container>
          <SectionTitle
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            {t('home.trending.title')}
          </SectionTitle>
          <SectionSubtitle
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
          >
            Be the first to try our latest beauty innovations
          </SectionSubtitle>
          <ProductsGrid
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            {newProducts.map((product, index) => (
              <motion.div key={product.id} variants={itemVariants}>
                <ProductCard product={product} />
              </motion.div>
            ))}
          </ProductsGrid>
        </Container>
      </Section>

    </HomeContainer>
  );
};

export default Home;
