import React from 'react';
import { motion } from 'framer-motion';
import { useScrollAnimation, fadeInUp } from '../../hooks/useScrollAnimation';

const ScrollReveal = ({ 
  children, 
  animation = fadeInUp, 
  threshold = 0.1, 
  triggerOnce = true,
  delay = 0,
  ...props 
}) => {
  const [ref, controls] = useScrollAnimation(threshold, triggerOnce);

  const animationWithDelay = {
    ...animation,
    visible: {
      ...animation.visible,
      transition: {
        ...animation.visible.transition,
        delay
      }
    }
  };

  return (
    <motion.div
      ref={ref}
      initial="hidden"
      animate={controls}
      variants={animationWithDelay}
      {...props}
    >
      {children}
    </motion.div>
  );
};

export default ScrollReveal;
