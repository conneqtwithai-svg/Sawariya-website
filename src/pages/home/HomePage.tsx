import React from 'react';
import { Layout } from '../../components/layout/Layout';
import { BackgroundEngine } from '../../components/background/BackgroundEngine';
import { HeroPortal } from '../../components/hero/HeroPortal';
import { HeroSection } from '../../components/hero/HeroSection/HeroSection';
import { Navbar } from '../../components/navigation';
import { Services } from '../../components/services';
import { Portfolio } from '../../components/portfolio/Portfolio';
import { Process } from '../../components/process/Process';
import { Mission } from '../../components/mission/Mission';
import { Feedback } from '../../components/feedback/Feedback';
import { TrustedBy } from '../../components/trusted';
import { ContactSection } from '../about/components/ContactSection/ContactSection';
import { Footer } from '../../components/footer/Footer';
import { TrustedMarquee } from '../../components/trusted-marquee/TrustedMarquee';

export const HomePage: React.FC = () => {
  return (
    <>
      <BackgroundEngine />
      <Navbar />
      <Layout>
        <HeroSection>
          <HeroPortal />
        </HeroSection>
        <Services />
        <Portfolio />
        <Process />
        <Mission />
        <Feedback />
        <TrustedMarquee />
        <TrustedBy />
        <ContactSection />
      </Layout>
      <Footer />
    </>
  );
};

export default HomePage;
