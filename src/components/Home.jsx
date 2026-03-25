/**
 * @fileoverview Home/Landing page component
 * @description Static landing page showcasing the app's purpose, features, usage steps, and source information with GitHub link
 * @author Calorie Helper Team
 * @since 2024
 */

import styled from 'styled-components';

/**
 * @description Main container for home page
 */
const HomeContainer = styled.div`
  background: ${props => props.theme.colors.white};
  border-radius: ${props => props.theme.radius['3xl']};
  overflow: hidden;
`;

/**
 * @description Hero section with gradient background
 */
const HeroSection = styled.section`
  background: linear-gradient(to bottom, ${props => props.theme.colors.slate50}, ${props => props.theme.colors.white});
  padding: 6rem 2rem;
  text-align: center;
  
  @media (min-width: 768px) {
    padding: 6rem 2rem;
  }
`;

/**
 * @description Hero title
 */
const HeroTitle = styled.h1`
  font-size: 3rem;
  font-weight: 700;
  color: ${props => props.theme.colors.slate900};
  margin: 0 0 1rem 0;
  letter-spacing: -0.025em;
  
  @media (min-width: 768px) {
    font-size: 4.5rem;
  }
`;

/**
 * @description Hero subtitle
 */
const HeroSubtitle = styled.p`
  font-size: 1.25rem;
  color: ${props => props.theme.colors.slate500};
  max-width: 42rem;
  margin: 0 auto;
  line-height: 1.5;
  
  @media (min-width: 768px) {
    font-size: 1.5rem;
  }
`;

/**
 * @description Image showcase section
 */
const ImageSection = styled.section`
  padding: 4rem 2rem;
  background: linear-gradient(to top, ${props => props.theme.colors.slate100}, ${props => props.theme.colors.white});
`;

/**
 * @description Centered container
 */
const SectionContainer = styled.div`
  max-width: 80rem;
  margin: 0 auto;
`;

/**
 * @description Image wrapper with rounded corners and shadow
 */
const ImageWrapper = styled.div`
  max-width: 64rem;
  margin: 0 auto;
  border-radius: ${props => props.theme.radius['3xl']};
  overflow: hidden;
  box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.25);
  position: relative;
`;

/**
 * @description Hero image
 */
const HeroImage = styled.img`
  width: 100%;
  height: 24rem;
  object-fit: cover;
`;

/**
 * @description Image overlay with food badges
 */
const ImageOverlay = styled.div`
  position: absolute;
  bottom: 1.5rem;
  left: 1.5rem;
  display: flex;
  gap: 0.75rem;
`;

/**
 * @description Food badge
 */
const Badge = styled.span`
  background: rgba(255, 255, 255, 0.9);
  backdrop-filter: blur(8px);
  padding: 0.5rem 1rem;
  border-radius: ${props => props.theme.radius.full};
  font-size: 0.875rem;
  font-weight: 500;
`;

/**
 * @description Section with white background
 */
const WhiteSection = styled.section`
  padding: 6rem 2rem;
  background: ${props => props.theme.colors.white};
`;

/**
 * @description Section title
 */
const SectionTitle = styled.h2`
  font-size: 2.5rem;
  font-weight: 700;
  color: ${props => props.theme.colors.slate900};
  margin: 0 0 1.5rem 0;
  text-align: center;
  
  @media (min-width: 768px) {
    font-size: 3rem;
  }
`;

/**
 * @description Section description
 */
const SectionDesc = styled.p`
  font-size: 1.125rem;
  color: ${props => props.theme.colors.slate600};
  max-width: 48rem;
  margin: 0 auto;
  line-height: 1.75;
  text-align: center;
`;

/**
 * @description Features grid
 */
const FeaturesGrid = styled.div`
  display: grid;
  grid-template-columns: 1fr;
  gap: 3rem;
  
  @media (min-width: 768px) {
    grid-template-columns: repeat(3, 1fr);
  }
`;

/**
 * @description Feature card
 */
const FeatureCard = styled.div`
  text-align: center;
`;

/**
 * @description Feature icon circle
 */
const FeatureIcon = styled.div`
  width: 5rem;
  height: 5rem;
  background: ${props => props.theme.colors.primary}1a;
  border-radius: ${props => props.theme.radius.xl};
  display: flex;
  align-items: center;
  justify-content: center;
  margin: 0 auto 1.5rem auto;
  font-size: 2.5rem;
`;

/**
 * @description Feature title
 */
const FeatureTitle = styled.h3`
  font-size: 1.5rem;
  font-weight: 600;
  color: ${props => props.theme.colors.slate900};
  margin: 0 0 1rem 0;
`;

/**
 * @description Feature description
 */
const FeatureDesc = styled.p`
  font-size: 1rem;
  color: ${props => props.theme.colors.slate600};
  margin: 0;
`;

/**
 * @description Slate background section
 */
const SlateSection = styled.section`
  padding: 6rem 2rem;
  background: ${props => props.theme.colors.slate100};
`;

/**
 * @description Steps grid
 */
const StepsGrid = styled.div`
  display: grid;
  grid-template-columns: 1fr;
  gap: 2rem;
  
  @media (min-width: 768px) {
    grid-template-columns: repeat(3, 1fr);
  }
`;

/**
 * @description Step card
 */
const StepCard = styled.div`
  text-align: center;
`;

/**
 * @description Step number circle
 */
const StepNumber = styled.div`
  width: 6rem;
  height: 6rem;
  background: linear-gradient(135deg, ${props => props.theme.colors.primary}, ${props => props.theme.colors.emerald600});
  border-radius: ${props => props.theme.radius.full};
  display: flex;
  align-items: center;
  justify-content: center;
  margin: 0 auto 1.5rem auto;
  color: ${props => props.theme.colors.white};
  font-size: 2.5rem;
  font-weight: 700;
`;

/**
 * @description Dark footer section
 */
const DarkSection = styled.section`
  padding: 6rem 2rem;
  background: ${props => props.theme.colors.slate900};
  color: ${props => props.theme.colors.white};
  text-align: center;
`;

/**
 * @description GitHub link button
 */
const GithubButton = styled.a`
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  background: ${props => props.theme.colors.white};
  color: ${props => props.theme.colors.slate900};
  padding: 0.75rem 1.5rem;
  border-radius: ${props => props.theme.radius.full};
  font-weight: 500;
  text-decoration: none;
  transition: background-color 0.2s;
  margin-bottom: 3rem;

  &:hover {
    background: ${props => props.theme.colors.slate200};
  }
`;

/**
 * @description Sources text
 */
const SourcesText = styled.div`
  font-size: 0.875rem;
  color: ${props => props.theme.colors.slate500};

  p {
    margin: 0 0 0.5rem 0;
  }
`;

/**
 * @description GitHub icon SVG
 */
const GithubIcon = () => (
  <svg width="24" height="24" fill="currentColor" viewBox="0 0 24 24">
    <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
  </svg>
);

/**
 * @description Home page component displaying app hero section, features overview, usage instructions, and source credits
 * @param {Object} props - Component props
 * @param {function(string): string} props.t - Translator function for i18n strings
 * @returns {JSX.Element} Complete landing page with hero, image showcase, why section, features, how-to steps, and footer
 * @example
 * <Home t={(key) => i18n.zh.home[key]} />
 */
function Home({ t }) {
  return (
    <HomeContainer>
      <HeroSection>
        <HeroTitle>{t('home.heroTitle')}</HeroTitle>
        <HeroSubtitle>{t('home.heroSubtitle')}</HeroSubtitle>
      </HeroSection>

      <ImageSection>
        <SectionContainer>
          <ImageWrapper>
            <HeroImage 
              src="https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=1200&h=600&fit=crop" 
              alt="香港早餐" 
            />
            <ImageOverlay>
              <Badge>🍳 {t('home.imgEgg')}</Badge>
              <Badge>🥛 {t('home.imgMilk')}</Badge>
              <Badge>🍞 {t('home.imgToast')}</Badge>
            </ImageOverlay>
          </ImageWrapper>
        </SectionContainer>
      </ImageSection>

      <WhiteSection>
        <SectionTitle>{t('home.whyTitle')}</SectionTitle>
        <SectionDesc>{t('home.whyDesc')}</SectionDesc>
      </WhiteSection>

      <SlateSection>
        <SectionContainer>
          <SectionTitle style={{ marginBottom: '4rem' }}>{t('home.featuresTitle')}</SectionTitle>
          <FeaturesGrid>
            <FeatureCard>
              <FeatureIcon>📊</FeatureIcon>
              <FeatureTitle>{t('home.feature1Title')}</FeatureTitle>
              <FeatureDesc>{t('home.feature1Desc')}</FeatureDesc>
            </FeatureCard>
            <FeatureCard>
              <FeatureIcon>🍽️</FeatureIcon>
              <FeatureTitle>{t('home.feature2Title')}</FeatureTitle>
              <FeatureDesc>{t('home.feature2Desc')}</FeatureDesc>
            </FeatureCard>
            <FeatureCard>
              <FeatureIcon>🛒</FeatureIcon>
              <FeatureTitle>{t('home.feature3Title')}</FeatureTitle>
              <FeatureDesc>{t('home.feature3Desc')}</FeatureDesc>
            </FeatureCard>
          </FeaturesGrid>
        </SectionContainer>
      </SlateSection>

      <WhiteSection>
        <SectionContainer>
          <SectionTitle style={{ marginBottom: '4rem' }}>{t('home.howTitle')}</SectionTitle>
          <StepsGrid>
            <StepCard>
              <StepNumber>1</StepNumber>
              <FeatureTitle>{t('home.step1Title')}</FeatureTitle>
              <FeatureDesc>{t('home.step1Desc')}</FeatureDesc>
            </StepCard>
            <StepCard>
              <StepNumber>2</StepNumber>
              <FeatureTitle>{t('home.step2Title')}</FeatureTitle>
              <FeatureDesc>{t('home.step2Desc')}</FeatureDesc>
            </StepCard>
            <StepCard>
              <StepNumber>3</StepNumber>
              <FeatureTitle>{t('home.step3Title')}</FeatureTitle>
              <FeatureDesc>{t('home.step3Desc')}</FeatureDesc>
            </StepCard>
          </StepsGrid>
        </SectionContainer>
      </WhiteSection>

      <DarkSection>
        <SectionTitle style={{ color: 'white' }}>{t('home.moreTitle')}</SectionTitle>
        <GithubButton 
          href="https://github.com/roxoctoclaw/calorie-web" 
          target="_blank" 
          rel="noopener noreferrer"
        >
          <GithubIcon />
          {t('home.github')}
        </GithubButton>
        <SourcesText>
          <p>{t('home.sourcesLabel')}</p>
          <p>{t('home.sourcesDesc')}</p>
        </SourcesText>
      </DarkSection>
    </HomeContainer>
  );
}

export default Home;
