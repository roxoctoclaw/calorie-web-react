/**
 * @description Home page component displaying hero section, features, and how-to guide
 * @param {Object} props - Component props
 * @param {function} props.t - Translation function
 * @param {boolean} props.darkMode - Whether dark mode is active
 * @returns {JSX.Element} Home page with hero, image, features, and info sections
 * @example
 * <Home t={t} darkMode={false} />
 */
import styled from 'styled-components';

/**
 * @description Main container for home page content
 */
const HomeContainer = styled.div`
  background-color: ${props => props.$dark ? '#0f172a' : 'white'};
  border-radius: 1.5rem;
  overflow: hidden;
`;

/**
 * @description Hero section with gradient background
 */
const HeroSection = styled.div`
  position: relative;
  background: ${props => props.$dark 
    ? 'linear-gradient(to bottom, #1e293b, #0f172a)' 
    : 'linear-gradient(to bottom, #f8fafc, white)'};
  padding: 6rem 2rem;
  text-align: center;
`;

/**
 * @description Hero title text
 */
const HeroTitle = styled.h1`
  font-size: 3.75rem;
  font-weight: 700;
  color: ${props => props.$dark ? 'white' : '#0f172a'};
  margin-bottom: 1rem;
  letter-spacing: -0.025em;
  font-family: -apple-system, BlinkMacSystemFont, 'SF Pro Display', sans-serif;

  @media (min-width: 768px) {
    font-size: 6rem;
  }
`;

/**
 * @description Hero subtitle text
 */
const HeroSubtitle = styled.p`
  font-size: 1.25rem;
  color: ${props => props.$dark ? '#94a3b8' : '#64748b'};
  max-width: 42rem;
  margin: 0 auto;
  line-height: 1.625;
  font-family: -apple-system, BlinkMacSystemFont, 'SF Pro Text', sans-serif;

  @media (min-width: 768px) {
    font-size: 1.5rem;
  }
`;

/**
 * @description Image section container
 */
const ImageSection = styled.div`
  position: relative;
  padding: 4rem 2rem;
  background: ${props => props.$dark 
    ? 'linear-gradient(to top, #1e293b, #0f172a)' 
    : 'linear-gradient(to top, #f1f5f9, white)'};
`;

/**
 * @description Image container wrapper
 */
const ImageWrapper = styled.div`
  max-width: 56rem;
  margin: 0 auto;
`;

/**
 * @description Rounded image with shadow
 */
const HeroImage = styled.div`
  position: relative;
  border-radius: 1.5rem;
  overflow: hidden;
  box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.25);

  img {
    width: 100%;
    height: 24rem;
    object-fit: cover;
    display: block;
  }
`;

/**
 * @description Image overlay badges container
 */
const ImageBadges = styled.div`
  position: absolute;
  bottom: 1.5rem;
  left: 1.5rem;
  display: flex;
  gap: 0.75rem;
`;

/**
 * @description Individual badge on image
 */
const ImageBadge = styled.span`
  background: ${props => props.$dark ? 'rgba(30, 41, 59, 0.9)' : 'rgba(255, 255, 255, 0.9)'};
  backdrop-filter: blur(4px);
  padding: 0.5rem 1rem;
  border-radius: 9999px;
  font-size: 0.875rem;
  font-weight: 500;
`;

/**
 * @description General section wrapper
 */
const Section = styled.section`
  padding: 6rem 2rem;
  background-color: ${props => props.$dark ? '#0f172a' : 'white'};
`;

/**
 * @description Section with slate background
 */
const SectionSlate = styled.section`
  padding: 6rem 2rem;
  background-color: ${props => props.$dark ? '#1e293b' : '#f8fafc'};
`;

/**
 * @description Dark section with near-black background
 */
const SectionDark = styled.section`
  padding: 6rem 2rem;
  background-color: #0f172a;
  color: white;
`;

/**
 * @description Section content container
 */
const SectionContent = styled.div`
  max-width: 56rem;
  margin: 0 auto;
  text-align: center;
`;

/**
 * @description Section title
 */
const SectionTitle = styled.h2`
  font-size: 2.25rem;
  font-weight: 700;
  color: ${props => props.$dark ? 'white' : '#0f172a'};
  margin-bottom: 1.5rem;

  @media (min-width: 768px) {
    font-size: 3rem;
  }
`;

/**
 * @description Section description text
 */
const SectionDesc = styled.p`
  font-size: 1.125rem;
  color: ${props => props.$dark ? '#94a3b8' : '#64748b'};
  line-height: 1.625;
  max-width: 48rem;
  margin: 0 auto;
`;

/**
 * @description Features grid container
 */
const FeaturesGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(1, 1fr);
  gap: 3rem;

  @media (min-width: 768px) {
    grid-template-columns: repeat(3, 1fr);
  }
`;

/**
 * @description Individual feature card
 */
const FeatureCard = styled.div`
  text-align: center;
`;

/**
 * @description Feature icon container
 */
const FeatureIcon = styled.div`
  width: 5rem;
  height: 5rem;
  background-color: rgba(16, 185, 129, 0.1);
  border-radius: 1rem;
  display: flex;
  align-items: center;
  justify-content: center;
  margin: 0 auto 1.5rem;
  font-size: 2.5rem;
`;

/**
 * @description Feature card title
 */
const FeatureTitle = styled.h3`
  font-size: 1.5rem;
  font-weight: 600;
  color: ${props => props.$dark ? 'white' : '#0f172a'};
  margin-bottom: 1rem;
`;

/**
 * @description Feature card description
 */
const FeatureDesc = styled.p`
  color: ${props => props.$dark ? '#94a3b8' : '#64748b'};
`;

/**
 * @description How-to steps grid
 */
const StepsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(1, 1fr);
  gap: 2rem;

  @media (min-width: 768px) {
    grid-template-columns: repeat(3, 1fr);
  }
`;

/**
 * @description Individual step card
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
  background: linear-gradient(to bottom right, #10b981, #059669);
  border-radius: 9999px;
  display: flex;
  align-items: center;
  justify-content: center;
  margin: 0 auto 1.5rem;
  color: white;
  font-size: 2.5rem;
  font-weight: 700;
`;

/**
 * @description GitHub link button
 */
const GitHubLink = styled.a`
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  background-color: white;
  color: #0f172a;
  padding: 0.75rem 1.5rem;
  border-radius: 9999px;
  font-weight: 500;
  transition: all 0.2s;
  text-decoration: none;

  &:hover {
    background-color: #e2e8f0;
  }

  svg {
    width: 1.5rem;
    height: 1.5rem;
  }
`;

/**
 * @description Footer text container
 */
const FooterText = styled.div`
  font-size: 0.875rem;
  color: #64748b;

  p {
    margin-bottom: 0.5rem;
  }
`;

/**
 * @description Home page component
 * @param {Object} props - Component props
 * @returns {JSX.Element} Rendered home page
 */
function Home({ t, darkMode }) {
  return (
    <HomeContainer $dark={darkMode}>
      {/* Hero Section */}
      <HeroSection $dark={darkMode}>
        <HeroTitle $dark={darkMode}>{t('home.heroTitle')}</HeroTitle>
        <HeroSubtitle $dark={darkMode}>{t('home.heroSubtitle')}</HeroSubtitle>
      </HeroSection>

      {/* Image Section */}
      <ImageSection $dark={darkMode}>
        <ImageWrapper>
          <HeroImage>
            <img 
              src="https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=1200&h=600&fit=crop" 
              alt="香港早餐" 
            />
            <ImageBadges $dark={darkMode}>
              <ImageBadge $dark={darkMode}>🍳 {t('home.imgEgg')}</ImageBadge>
              <ImageBadge $dark={darkMode}>🥛 {t('home.imgMilk')}</ImageBadge>
              <ImageBadge $dark={darkMode}>🍞 {t('home.imgToast')}</ImageBadge>
            </ImageBadges>
          </HeroImage>
        </ImageWrapper>
      </ImageSection>

      {/* Why Section */}
      <Section $dark={darkMode}>
        <SectionContent>
          <SectionTitle $dark={darkMode}>{t('home.whyTitle')}</SectionTitle>
          <SectionDesc $dark={darkMode}>{t('home.whyDesc')}</SectionDesc>
        </SectionContent>
      </Section>

      {/* Features Section */}
      <SectionSlate $dark={darkMode}>
        <SectionContent>
          <SectionTitle $dark={darkMode}>{t('home.featuresTitle')}</SectionTitle>
          <FeaturesGrid>
            <FeatureCard>
              <FeatureIcon>📊</FeatureIcon>
              <FeatureTitle $dark={darkMode}>{t('home.feature1Title')}</FeatureTitle>
              <FeatureDesc $dark={darkMode}>{t('home.feature1Desc')}</FeatureDesc>
            </FeatureCard>
            <FeatureCard>
              <FeatureIcon>🍽️</FeatureIcon>
              <FeatureTitle $dark={darkMode}>{t('home.feature2Title')}</FeatureTitle>
              <FeatureDesc $dark={darkMode}>{t('home.feature2Desc')}</FeatureDesc>
            </FeatureCard>
            <FeatureCard>
              <FeatureIcon>🛒</FeatureIcon>
              <FeatureTitle $dark={darkMode}>{t('home.feature3Title')}</FeatureTitle>
              <FeatureDesc $dark={darkMode}>{t('home.feature3Desc')}</FeatureDesc>
            </FeatureCard>
          </FeaturesGrid>
        </SectionContent>
      </SectionSlate>

      {/* How to Use Section */}
      <Section $dark={darkMode}>
        <SectionContent>
          <SectionTitle $dark={darkMode}>{t('home.howTitle')}</SectionTitle>
          <StepsGrid>
            <StepCard>
              <StepNumber>1</StepNumber>
              <FeatureTitle $dark={darkMode}>{t('home.step1Title')}</FeatureTitle>
              <FeatureDesc $dark={darkMode}>{t('home.step1Desc')}</FeatureDesc>
            </StepCard>
            <StepCard>
              <StepNumber>2</StepNumber>
              <FeatureTitle $dark={darkMode}>{t('home.step2Title')}</FeatureTitle>
              <FeatureDesc $dark={darkMode}>{t('home.step2Desc')}</FeatureDesc>
            </StepCard>
            <StepCard>
              <StepNumber>3</StepNumber>
              <FeatureTitle $dark={darkMode}>{t('home.step3Title')}</FeatureTitle>
              <FeatureDesc $dark={darkMode}>{t('home.step3Desc')}</FeatureDesc>
            </StepCard>
          </StepsGrid>
        </SectionContent>
      </Section>

      {/* More Info Section */}
      <SectionDark>
        <SectionContent>
          <SectionTitle>{t('home.moreTitle')}</SectionTitle>
          <div style={{ display: 'flex', justifyContent: 'center', gap: '1.5rem', marginBottom: '3rem' }}>
            <GitHubLink 
              href="https://github.com/roxoctoclaw/calorie-web" 
              target="_blank" 
              rel="noopener noreferrer"
            >
              <svg fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
              </svg>
              {t('home.github')}
            </GitHubLink>
          </div>
          <FooterText>
            <p>{t('home.sourcesLabel')}</p>
            <p>{t('home.sourcesDesc')}</p>
          </FooterText>
        </SectionContent>
      </SectionDark>
    </HomeContainer>
  );
}

export default Home;
