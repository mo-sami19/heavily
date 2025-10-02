import React from 'react';
import styled from 'styled-components';
import { motion, useScroll, useSpring } from 'framer-motion';

const ProgressBarContainer = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  height: 4px;
  background: rgba(255, 255, 255, 0.1);
  z-index: 9999;
  backdrop-filter: blur(10px);
`;

const ProgressBar = styled(motion.div)`
  height: 100%;
  background: linear-gradient(90deg, 
    ${props => props.theme.colors.dustyRose} 0%, 
    ${props => props.theme.colors.peachCream} 50%, 
    ${props => props.theme.colors.softApricot} 100%
  );
  transform-origin: 0%;
  box-shadow: 0 0 10px ${props => props.theme.colors.dustyRose}50;
`;

const ScrollProgressBar = () => {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  return (
    <ProgressBarContainer>
      <ProgressBar style={{ scaleX }} />
    </ProgressBarContainer>
  );
};

export default ScrollProgressBar;
