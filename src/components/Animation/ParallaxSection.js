import React, { useEffect, useState } from 'react';
import styled from 'styled-components';
import { motion, useTransform, useScroll } from 'framer-motion';

const ParallaxContainer = styled(motion.div)`
  position: relative;
  overflow: hidden;
`;

const ParallaxBackground = styled(motion.div)`
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  will-change: transform;
`;

const ParallaxContent = styled(motion.div)`
  position: relative;
  z-index: 2;
`;

const ParallaxSection = ({ 
  children, 
  backgroundElement, 
  speed = 0.5, 
  direction = 'up',
  ...props 
}) => {
  const { scrollY } = useScroll();
  const [elementTop, setElementTop] = useState(0);
  const [clientHeight, setClientHeight] = useState(0);

  const initial = elementTop - clientHeight;
  const final = elementTop + window.innerHeight;

  const yRange = useTransform(
    scrollY,
    [initial, final],
    direction === 'up' 
      ? [0, -(final - initial) * speed]
      : [0, (final - initial) * speed]
  );

  useEffect(() => {
    const element = document.getElementById('parallax-section');
    if (element) {
      const onResize = () => {
        setElementTop(element.offsetTop);
        setClientHeight(window.innerHeight);
      };
      onResize();
      window.addEventListener('resize', onResize);
      return () => window.removeEventListener('resize', onResize);
    }
  }, []);

  return (
    <ParallaxContainer id="parallax-section" {...props}>
      {backgroundElement && (
        <ParallaxBackground style={{ y: yRange }}>
          {backgroundElement}
        </ParallaxBackground>
      )}
      <ParallaxContent>
        {children}
      </ParallaxContent>
    </ParallaxContainer>
  );
};

export default ParallaxSection;
