import React from 'react';
import styled from 'styled-components';
import { motion } from 'framer-motion';
import { Award, Users, Globe, Heart, Star, Shield } from 'lucide-react';

const AboutContainer = styled.div`
  min-height: 100vh;
`;

const HeroSection = styled.section`
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: ${props => props.theme.colors.white};
  padding: ${props => props.theme.spacing['3xl']} 0;
  text-align: center;
`;

const Container = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 ${props => props.theme.spacing.lg};
`;

const HeroTitle = styled(motion.h1)`
  font-family: ${props => props.theme.fonts.heading};
  font-size: ${props => props.theme.fontSizes['5xl']};
  font-weight: ${props => props.theme.fontWeights.bold};
  margin-bottom: ${props => props.theme.spacing.lg};

  @media (max-width: ${props => props.theme.breakpoints.md}) {
    font-size: ${props => props.theme.fontSizes['4xl']};
  }
`;

const HeroSubtitle = styled(motion.p)`
  font-size: ${props => props.theme.fontSizes.xl};
  opacity: 0.9;
  max-width: 600px;
  margin: 0 auto;
`;

const Section = styled.section`
  padding: ${props => props.theme.spacing['3xl']} 0;

  &.gray {
    background: ${props => props.theme.colors.gray[50]};
  }
`;

const SectionTitle = styled.h2`
  font-family: ${props => props.theme.fonts.heading};
  font-size: ${props => props.theme.fontSizes['3xl']};
  font-weight: ${props => props.theme.fontWeights.bold};
  text-align: center;
  margin-bottom: ${props => props.theme.spacing['2xl']};
  color: ${props => props.theme.colors.primary};
`;

const StoryGrid = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: ${props => props.theme.spacing['3xl']};
  align-items: center;

  @media (max-width: ${props => props.theme.breakpoints.lg}) {
    grid-template-columns: 1fr;
    gap: ${props => props.theme.spacing.xl};
  }
`;

const StoryContent = styled(motion.div)`
  h3 {
    font-size: ${props => props.theme.fontSizes['2xl']};
    font-weight: ${props => props.theme.fontWeights.semibold};
    color: ${props => props.theme.colors.primary};
    margin-bottom: ${props => props.theme.spacing.lg};
  }

  p {
    color: ${props => props.theme.colors.gray[600]};
    line-height: 1.7;
    margin-bottom: ${props => props.theme.spacing.md};
  }
`;

const StoryImage = styled(motion.div)`
  aspect-ratio: 4/3;
  border-radius: ${props => props.theme.borderRadius.lg};
  background: url('https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=600&h=450&fit=crop') center/cover;
  box-shadow: ${props => props.theme.shadows.lg};
`;

const ValuesGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: ${props => props.theme.spacing.xl};
`;

const ValueCard = styled(motion.div)`
  background: ${props => props.theme.colors.white};
  padding: ${props => props.theme.spacing.xl};
  border-radius: ${props => props.theme.borderRadius.lg};
  box-shadow: ${props => props.theme.shadows.md};
  text-align: center;

  .icon {
    width: 60px;
    height: 60px;
    background: ${props => props.theme.colors.accent + '20'};
    border-radius: ${props => props.theme.borderRadius.full};
    display: flex;
    align-items: center;
    justify-content: center;
    margin: 0 auto ${props => props.theme.spacing.lg};
    color: ${props => props.theme.colors.accent};
  }

  h3 {
    font-size: ${props => props.theme.fontSizes.xl};
    font-weight: ${props => props.theme.fontWeights.semibold};
    color: ${props => props.theme.colors.primary};
    margin-bottom: ${props => props.theme.spacing.md};
  }

  p {
    color: ${props => props.theme.colors.gray[600]};
    line-height: 1.6;
  }
`;

const StatsSection = styled.section`
  background: ${props => props.theme.colors.primary};
  color: ${props => props.theme.colors.white};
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
    font-size: ${props => props.theme.fontSizes['4xl']};
    font-weight: ${props => props.theme.fontWeights.bold};
    color: ${props => props.theme.colors.accent};
    margin-bottom: ${props => props.theme.spacing.sm};
  }

  p {
    font-size: ${props => props.theme.fontSizes.lg};
    opacity: 0.9;
  }
`;

const TeamSection = styled.section`
  padding: ${props => props.theme.spacing['3xl']} 0;
`;

const TeamGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: ${props => props.theme.spacing.xl};
`;

const TeamMember = styled(motion.div)`
  text-align: center;

  .photo {
    width: 200px;
    height: 200px;
    border-radius: ${props => props.theme.borderRadius.full};
    background: ${props => props.theme.colors.gray[200]};
    margin: 0 auto ${props => props.theme.spacing.lg};
    background-image: url('https://images.unsplash.com/photo-1494790108755-2616b612b786?w=200&h=200&fit=crop&crop=face');
    background-size: cover;
    background-position: center;
  }

  h3 {
    font-size: ${props => props.theme.fontSizes.xl};
    font-weight: ${props => props.theme.fontWeights.semibold};
    color: ${props => props.theme.colors.primary};
    margin-bottom: ${props => props.theme.spacing.xs};
  }

  .role {
    color: ${props => props.theme.colors.accent};
    font-weight: ${props => props.theme.fontWeights.medium};
    margin-bottom: ${props => props.theme.spacing.md};
  }

  p {
    color: ${props => props.theme.colors.gray[600]};
    font-size: ${props => props.theme.fontSizes.sm};
  }
`;

const About = () => {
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
    <AboutContainer>
      {/* Hero Section */}
      <HeroSection>
        <Container>
          <HeroTitle
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            About Luxe Beauty
          </HeroTitle>
          <HeroSubtitle
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            Redefining beauty standards with luxury cosmetics that celebrate individuality and empower confidence
          </HeroSubtitle>
        </Container>
      </HeroSection>

      {/* Our Story */}
      <Section>
        <Container>
          <SectionTitle>Our Story</SectionTitle>
          <StoryGrid>
            <StoryContent
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <h3>Founded on Passion</h3>
              <p>
                Luxe Beauty was born from a simple belief: every person deserves to feel beautiful and confident in their own skin. Founded in 2020 by a team of beauty enthusiasts and industry experts, we set out to create a brand that would revolutionize the cosmetics industry.
              </p>
              <p>
                Our journey began with extensive research into the finest ingredients from around the world, partnering with renowned laboratories and beauty experts to develop formulations that deliver exceptional results while being gentle on the skin.
              </p>
              <p>
                Today, we're proud to serve customers across the Middle East and North Africa, bringing luxury beauty products that combine traditional wisdom with modern innovation.
              </p>
            </StoryContent>
            <StoryImage
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              viewport={{ once: true }}
            />
          </StoryGrid>
        </Container>
      </Section>

      {/* Our Values */}
      <Section className="gray">
        <Container>
          <SectionTitle>Our Values</SectionTitle>
          <ValuesGrid>
            <ValueCard
              variants={itemVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
            >
              <div className="icon">
                <Award size={30} />
              </div>
              <h3>Quality Excellence</h3>
              <p>
                We source only the finest ingredients and maintain the highest standards in product development and manufacturing.
              </p>
            </ValueCard>

            <ValueCard
              variants={itemVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
            >
              <div className="icon">
                <Heart size={30} />
              </div>
              <h3>Customer Care</h3>
              <p>
                Your satisfaction is our priority. We're committed to providing exceptional service and support at every step.
              </p>
            </ValueCard>

            <ValueCard
              variants={itemVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
            >
              <div className="icon">
                <Shield size={30} />
              </div>
              <h3>Trust & Authenticity</h3>
              <p>
                Every product is 100% authentic, and we guarantee the quality and safety of everything we sell.
              </p>
            </ValueCard>

            <ValueCard
              variants={itemVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
            >
              <div className="icon">
                <Globe size={30} />
              </div>
              <h3>Global Standards</h3>
              <p>
                We adhere to international beauty standards while celebrating local preferences and cultural diversity.
              </p>
            </ValueCard>

            <ValueCard
              variants={itemVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              transition={{ delay: 0.4 }}
            >
              <div className="icon">
                <Users size={30} />
              </div>
              <h3>Inclusive Beauty</h3>
              <p>
                Beauty has no boundaries. Our products are designed for all skin types, tones, and beauty preferences.
              </p>
            </ValueCard>

            <ValueCard
              variants={itemVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              transition={{ delay: 0.5 }}
            >
              <div className="icon">
                <Star size={30} />
              </div>
              <h3>Innovation</h3>
              <p>
                We continuously innovate and evolve, bringing you the latest trends and breakthrough formulations.
              </p>
            </ValueCard>
          </ValuesGrid>
        </Container>
      </Section>

      {/* Stats Section */}
      <StatsSection>
        <Container>
          <StatsGrid>
            <StatItem
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <h3>50K+</h3>
              <p>Happy Customers</p>
            </StatItem>
            <StatItem
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              viewport={{ once: true }}
            >
              <h3>500+</h3>
              <p>Premium Products</p>
            </StatItem>
            <StatItem
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              viewport={{ once: true }}
            >
              <h3>100+</h3>
              <p>Luxury Brands</p>
            </StatItem>
            <StatItem
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              viewport={{ once: true }}
            >
              <h3>15+</h3>
              <p>Countries Served</p>
            </StatItem>
          </StatsGrid>
        </Container>
      </StatsSection>

      {/* Team Section */}
      <TeamSection>
        <Container>
          <SectionTitle>Meet Our Team</SectionTitle>
          <TeamGrid>
            <TeamMember
              variants={itemVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
            >
              <div className="photo" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1494790108755-2616b612b786?w=200&h=200&fit=crop&crop=face')" }}></div>
              <h3>Sarah Ahmed</h3>
              <div className="role">Founder & CEO</div>
              <p>Beauty industry veteran with 15+ years of experience in luxury cosmetics and brand development.</p>
            </TeamMember>

            <TeamMember
              variants={itemVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
            >
              <div className="photo" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&h=200&fit=crop&crop=face')" }}></div>
              <h3>Omar Hassan</h3>
              <div className="role">Head of Product Development</div>
              <p>Cosmetic chemist specializing in innovative formulations and sustainable beauty solutions.</p>
            </TeamMember>

            <TeamMember
              variants={itemVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
            >
              <div className="photo" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200&h=200&fit=crop&crop=face')" }}></div>
              <h3>Layla Mohamed</h3>
              <div className="role">Creative Director</div>
              <p>Award-winning makeup artist and beauty consultant with expertise in Middle Eastern beauty trends.</p>
            </TeamMember>

            <TeamMember
              variants={itemVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
            >
              <div className="photo" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200&h=200&fit=crop&crop=face')" }}></div>
              <h3>Ahmed Farid</h3>
              <div className="role">Customer Experience Manager</div>
              <p>Dedicated to ensuring every customer has an exceptional experience with our brand and products.</p>
            </TeamMember>
          </TeamGrid>
        </Container>
      </TeamSection>
    </AboutContainer>
  );
};

export default About;
