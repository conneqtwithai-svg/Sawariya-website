import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import { Layout } from '../../components/layout/Layout';
import { Navbar } from '../../components/navigation';
import { AboutHero } from './components/AboutHero/AboutHero';
import { MissionVision } from './components/MissionVision/MissionVision';
import { JourneyGallery } from './components/JourneyGallery/JourneyGallery';
import { AboutCTA } from './components/AboutCTA/AboutCTA';
import { Footer } from '../../components/footer/Footer';
import styles from './AboutPage.module.css';

const AboutPage: React.FC = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className={styles.page}>
      <Navbar />
      <Layout>
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1 }}
        >
          <AboutHero />
          <JourneyGallery />
          <MissionVision />
          <AboutCTA />
        </motion.div>
      </Layout>
      <Footer />
    </div>
  );
};

export default AboutPage;
