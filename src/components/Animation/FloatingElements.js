import React from 'react';
import styled, { keyframes } from 'styled-components';
import { motion } from 'framer-motion';

const float = keyframes`
  0%, 100% {
    transform: translateY(0px);
  }
  50% {
    transform: translateY(-20px);
  }
`;

const rotate = keyframes`
  0% {
    transform: rotate(0deg);
  }
  100% {
    transform: rotate(360deg);
  }
`;

const pulse = keyframes`
  0%, 100% {
    opacity: 0.4;
    transform: scale(1);
  }
  50% {
    opacity: 0.8;
    transform: scale(1.1);
  }
`;

const FloatingContainer = styled.div`
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  pointer-events: none;
  overflow: hidden;
  z-index: 1;
`;

const FloatingElement = styled(motion.div)`
  position: absolute;
  border-radius: 50%;
  background: linear-gradient(135deg, ${props => props.theme.colors.dustyRose}40, ${props => props.theme.colors.peachCream}40);
  animation: ${float} ${props => props.duration || '6s'} ease-in-out infinite;
  animation-delay: ${props => props.delay || '0s'};
`;

const RotatingElement = styled(motion.div)`
  position: absolute;
  border: 2px solid ${props => props.theme.colors.dustyRose}30;
  border-radius: 50%;
  animation: ${rotate} ${props => props.duration || '20s'} linear infinite;
  animation-delay: ${props => props.delay || '0s'};
`;

const PulsingElement = styled(motion.div)`
  position: absolute;
  border-radius: 50%;
  background: ${props => props.theme.colors.peachCream}20;
  animation: ${pulse} ${props => props.duration || '4s'} ease-in-out infinite;
  animation-delay: ${props => props.delay || '0s'};
`;

const FloatingElements = ({ density = 'medium' }) => {
  const elementCount = density === 'low' ? 3 : density === 'high' ? 8 : 5;
  
  const elements = Array.from({ length: elementCount }, (_, i) => ({
    id: i,
    type: ['floating', 'rotating', 'pulsing'][i % 3],
    size: Math.random() * 60 + 20,
    top: Math.random() * 100,
    left: Math.random() * 100,
    duration: Math.random() * 10 + 5,
    delay: Math.random() * 5
  }));

  return (
    <FloatingContainer>
      {elements.map(element => {
        const commonProps = {
          key: element.id,
          style: {
            width: `${element.size}px`,
            height: `${element.size}px`,
            top: `${element.top}%`,
            left: `${element.left}%`,
          },
          duration: `${element.duration}s`,
          delay: `${element.delay}s`,
          initial: { opacity: 0, scale: 0 },
          animate: { opacity: 1, scale: 1 },
          transition: { duration: 2, delay: element.delay }
        };

        switch (element.type) {
          case 'rotating':
            return <RotatingElement {...commonProps} />;
          case 'pulsing':
            return <PulsingElement {...commonProps} />;
          default:
            return <FloatingElement {...commonProps} />;
        }
      })}
    </FloatingContainer>
  );
};

export default FloatingElements;
