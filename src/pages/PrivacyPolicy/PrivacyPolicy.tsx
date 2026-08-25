import React from 'react';
import { motion } from 'framer-motion';
import { Navbar } from '../../components/navigation/Navbar';
import { Footer } from '../../components/footer/Footer';
import styles from './PrivacyPolicy.module.css';

const PrivacyPolicy: React.FC = () => {
  return (
    <div className={styles.page}>
      <Navbar />
      <main className={styles.container}>
        <header className={styles.header}>
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className={styles.label}
          >
            PRIVACY & SECURITY
          </motion.span>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className={styles.title}
          >
            Privacy Policy
          </motion.h1>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className={styles.meta}
          >
            Last Updated: August 2026
          </motion.div>
        </header>

        <div className={styles.content}>
          <section className={styles.section}>
            <h2>1. Introduction</h2>
            <p>Welcome to Shri Sawariya Enterprises. We are committed to protecting your personal information and your right to privacy. If you have any questions or concerns about our policy, or our practices with regards to your personal information, please contact us at contact@shrisawariyaenterprises.com.</p>
          </section>

          <section className={styles.section}>
            <h2>2. Information We Collect</h2>
            <p>We collect personal information that you voluntarily provide to us when expressing an interest in obtaining information about us or our products and services, when participating in activities on the Services or otherwise contacting us.</p>
          </section>

          <section className={styles.section}>
            <h2>3. Information You Provide</h2>
            <p>The personal information that we collect depends on the context of your interactions with us and the choices you make and the products and features you use.</p>
          </section>

          <section className={styles.section}>
            <h2>4. Automatically Collected Information</h2>
            <p>We automatically collect certain information when you visit, use or navigate the Services. This information does not reveal your specific identity but may include device and usage information, such as your IP address, browser and device characteristics, operating system, and language preferences.</p>
          </section>

          <section className={styles.section}>
            <h2>5. How We Use Information</h2>
            <p>We use personal information collected via our Services for a variety of business purposes described below. We process your personal information for these purposes in reliance on our legitimate business interests, in order to enter into or perform a contract with you, with your consent, and/or for compliance with our legal obligations.</p>
          </section>

          <section className={styles.section}>
            <h2>6. Cookies and Similar Technologies</h2>
            <p>We may use cookies and similar tracking technologies to access or store information. Specific information about how we use such technologies and how you can refuse certain cookies is set out in our Cookie Policy.</p>
          </section>

          <section className={styles.section}>
            <h2>7. Third-Party Services</h2>
            <p>We may share your data with third-party vendors, service providers, contractors or agents who perform services for us or on our behalf and require access to such information to do that work.</p>
          </section>

          <section className={styles.section}>
            <h2>8. Data Security</h2>
            <p>We have implemented appropriate technical and organizational security measures designed to protect the security of any personal information we process. However, please also remember that we cannot guarantee that the internet itself is 100% secure.</p>
          </section>

          <section className={styles.section}>
            <h2>9. Data Retention</h2>
            <p>We will only keep your personal information for as long as it is necessary for the purposes set out in this privacy policy, unless a longer retention period is required or permitted by law.</p>
          </section>

          <section className={styles.section}>
            <h2>10. Your Rights</h2>
            <p>In some regions, you have certain rights under applicable data protection laws. These may include the right to request access and obtain a copy of your personal information, to request rectification or erasure; to restrict the processing of your personal information; and if applicable, to data portability.</p>
          </section>

          <section className={styles.section}>
            <h2>11. Children's Privacy</h2>
            <p>We do not knowingly solicit data from or market to children under 18 years of age. By using the Services, you represent that you are at least 18.</p>
          </section>

          <section className={styles.section}>
            <h2>12. External Links</h2>
            <p>Our services may contain links to other websites that are not operated by us. If you click on a third party link, you will be directed to that third party's site. We strongly advise you to review the Privacy Policy of every site you visit.</p>
          </section>

          <section className={styles.section}>
            <h2>13. Changes to Privacy Policy</h2>
            <p>We may update this privacy policy from time to time. The updated version will be indicated by an updated "Revised" date and the updated version will be effective as soon as it is accessible.</p>
          </section>

          <section className={styles.section}>
            <h2>14. Contact Us</h2>
            <p>If you have questions or comments about this policy, you may email us at:</p>
            <p>
              <a href="mailto:contact@shrisawariyaenterprises.com" className={styles.emailLink}>
                contact@shrisawariyaenterprises.com
              </a>
            </p>
          </section>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default PrivacyPolicy;
