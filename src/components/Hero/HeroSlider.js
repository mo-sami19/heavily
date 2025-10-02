import React, { useState, useEffect } from 'react';
import styled from 'styled-components';
import { motion, AnimatePresence } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { ChevronLeft, ChevronRight, ShoppingBag } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const SliderContainer = styled.section`
  position: relative;
  height: 100vh;
  overflow: hidden;
  display: flex;
  align-items: center;
  justify-content: center;
  background: #1a1a1a; /* Fallback background to prevent white flash */

  @media (max-width: ${props => props.theme.breakpoints.md}) {
    height: 70vh;
  }
`;

const SlideWrapper = styled(motion.div)`
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  will-change: transform, opacity;
`;

const SlideBackground = styled.div`
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background-image: url(${props => props.image});
  background-size: cover;
  background-position: center;
  background-repeat: no-repeat;
  background-color: #1a1a1a; /* Fallback color while image loads */
  
  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: linear-gradient(
      135deg,
      rgba(0, 0, 0, 0.4) 0%,
      rgba(0, 0, 0, 0.2) 50%,
      rgba(0, 0, 0, 0.4) 100%
    );
  }
`;

const SlideContent = styled.div`
  position: relative;
  z-index: 2;
  text-align: center;
  color: ${props => props.theme.colors.white};
  max-width: 800px;
  padding: 0 ${props => props.theme.spacing.lg};

  @media (max-width: ${props => props.theme.breakpoints.md}) {
    max-width: 90%;
  }
`;

const SlideTitle = styled(motion.h1)`
  font-family: ${props => props.theme.fonts.heading};
  font-size: ${props => props.theme.fontSizes['6xl']};
  font-weight: ${props => props.theme.fontWeights.bold};
  margin-bottom: ${props => props.theme.spacing.lg};
  text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.5);

  @media (max-width: ${props => props.theme.breakpoints.lg}) {
    font-size: ${props => props.theme.fontSizes['5xl']};
  }

  @media (max-width: ${props => props.theme.breakpoints.md}) {
    font-size: ${props => props.theme.fontSizes['4xl']};
  }
`;

const SlideSubtitle = styled(motion.p)`
  font-size: ${props => props.theme.fontSizes.xl};
  margin-bottom: ${props => props.theme.spacing['2xl']};
  opacity: 0.9;
  text-shadow: 1px 1px 2px rgba(0, 0, 0, 0.5);

  @media (max-width: ${props => props.theme.breakpoints.md}) {
    font-size: ${props => props.theme.fontSizes.lg};
  }
`;

const SlideButton = styled(motion.button)`
  background: linear-gradient(135deg, ${props => props.theme.colors.dustyRose} 0%, ${props => props.theme.colors.peachCream} 100%);
  color: ${props => props.theme.colors.white};
  border: none;
  padding: ${props => props.theme.spacing.lg} ${props => props.theme.spacing['2xl']};
  border-radius: ${props => props.theme.borderRadius.full};
  font-size: ${props => props.theme.fontSizes.lg};
  font-weight: ${props => props.theme.fontWeights.semibold};
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: ${props => props.theme.spacing.sm};
  margin: 0 auto;
  box-shadow: ${props => props.theme.shadows.lg};
  transition: all 0.3s ease;

  &:hover {
    transform: translateY(-2px);
    box-shadow: ${props => props.theme.shadows.xl};
    background: linear-gradient(135deg, ${props => props.theme.colors.accent} 0%, ${props => props.theme.colors.gold} 100%);
  }

  @media (max-width: ${props => props.theme.breakpoints.md}) {
    padding: ${props => props.theme.spacing.md} ${props => props.theme.spacing.xl};
    font-size: ${props => props.theme.fontSizes.md};
  }
`;

const NavigationButton = styled.button`
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
  background: rgba(255, 255, 255, 0.2);
  border: none;
  border-radius: ${props => props.theme.borderRadius.full};
  width: 60px;
  height: 60px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: ${props => props.theme.colors.white};
  cursor: pointer;
  transition: all 0.3s ease;
  z-index: 3;
  backdrop-filter: blur(10px);

  &:hover {
    background: rgba(255, 255, 255, 0.3);
    transform: translateY(-50%) scale(1.1);
  }

  &.prev {
    left: ${props => props.theme.spacing.xl};
  }

  &.next {
    right: ${props => props.theme.spacing.xl};
  }

  @media (max-width: ${props => props.theme.breakpoints.md}) {
    width: 50px;
    height: 50px;
    
    &.prev {
      left: ${props => props.theme.spacing.md};
    }

    &.next {
      right: ${props => props.theme.spacing.md};
    }
  }
`;

const DotsContainer = styled.div`
  position: absolute;
  bottom: ${props => props.theme.spacing.xl};
  left: 50%;
  transform: translateX(-50%);
  display: flex;
  gap: ${props => props.theme.spacing.sm};
  z-index: 3;

  @media (max-width: ${props => props.theme.breakpoints.md}) {
    bottom: ${props => props.theme.spacing.lg};
  }
`;

const Dot = styled.button`
  width: 12px;
  height: 12px;
  border-radius: ${props => props.theme.borderRadius.full};
  border: 2px solid ${props => props.theme.colors.white};
  background: ${props => props.active ? props.theme.colors.white : 'transparent'};
  cursor: pointer;
  transition: all 0.3s ease;

  &:hover {
    background: ${props => props.theme.colors.white};
    transform: scale(1.2);
  }
`;

const HeroSlider = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const [currentSlide, setCurrentSlide] = useState(0);

  const slides = [
    {
      id: 1,
      image: 'https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=1920&h=1080&fit=crop',
      title: t('hero.slide1.title', 'Luxury Beauty Collection'),
      subtitle: t('hero.slide1.subtitle', 'Discover premium cosmetics that enhance your natural beauty'),
      buttonText: t('hero.slide1.button', 'Shop Now'),
      action: () => navigate('/category/makeup')
    },
    {
      id: 2,
      image: 'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=1920&h=1080&fit=crop',
      title: t('hero.slide2.title', 'Skincare Essentials'),
      subtitle: t('hero.slide2.subtitle', 'Nourish your skin with our premium skincare range'),
      buttonText: t('hero.slide2.button', 'Explore Skincare'),
      action: () => navigate('/category/skincare')
    },
    {
      id: 3,
      image: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=1920&h=1080&fit=crop',
      title: t('hero.slide3.title', 'New Arrivals'),
      subtitle: t('hero.slide3.subtitle', 'Be the first to try our latest beauty innovations'),
      buttonText: t('hero.slide3.button', 'View New'),
      action: () => navigate('/category/new-arrivals')
    },
    {
      id: 4,
      image: 'https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?w=1920&h=1080&fit=crop',
      title: t('hero.slide4.title', 'Special Offers'),
      subtitle: t('hero.slide4.subtitle', 'Up to 40% off on selected premium products'),
      buttonText: t('hero.slide4.button', 'Shop Sale'),
      action: () => navigate('/category/sale')
    }
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000);

    return () => clearInterval(timer);
  }, [slides.length]);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  const goToSlide = (index) => {
    setCurrentSlide(index);
  };

  const slideVariants = {
    enter: {
      opacity: 0,
      scale: 1.1
    },
    center: {
      zIndex: 1,
      opacity: 1,
      scale: 1
    },
    exit: {
      zIndex: 0,
      opacity: 0,
      scale: 0.9
    }
  };

  const contentVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        staggerChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 }
    }
  };

  return (
    <SliderContainer>
      <AnimatePresence initial={false} mode="wait">
        <SlideWrapper
          key={currentSlide}
          custom={1}
          variants={slideVariants}
          initial="enter"
          animate="center"
          exit="exit"
          transition={{
            x: { type: "spring", stiffness: 300, damping: 30 },
            opacity: { duration: 0.3 },
            ease: "easeInOut"
          }}
        >
          <SlideBackground image={slides[currentSlide].image} />
          <SlideContent>
            <motion.div
              variants={contentVariants}
              initial="hidden"
              animate="visible"
            >
              <SlideTitle variants={itemVariants}>
                {slides[currentSlide].title}
              </SlideTitle>
              <SlideSubtitle variants={itemVariants}>
                {slides[currentSlide].subtitle}
              </SlideSubtitle>
              <SlideButton
                variants={itemVariants}
                onClick={slides[currentSlide].action}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <ShoppingBag size={20} />
                {slides[currentSlide].buttonText}
              </SlideButton>
            </motion.div>
          </SlideContent>
        </SlideWrapper>
      </AnimatePresence>

      <NavigationButton className="prev" onClick={prevSlide}>
        <ChevronLeft size={24} />
      </NavigationButton>
      
      <NavigationButton className="next" onClick={nextSlide}>
        <ChevronRight size={24} />
      </NavigationButton>

      <DotsContainer>
        {slides.map((_, index) => (
          <Dot
            key={index}
            active={index === currentSlide}
            onClick={() => goToSlide(index)}
          />
        ))}
      </DotsContainer>
    </SliderContainer>
  );
};

export default HeroSlider;
