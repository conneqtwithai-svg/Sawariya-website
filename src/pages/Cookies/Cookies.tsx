import React from 'react';
import { motion } from 'framer-motion';
import { Navbar } from '../../components/navigation/Navbar';
import { Footer } from '../../components/footer/Footer';
import styles from './Cookies.module.css';

const Cookies: React.FC = () => {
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
            PRIVACY TECHNOLOGY
          </motion.span>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className={styles.title}
          >
            Cookies Policy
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

        <div className={styles.divider} />

        <div className={styles.content}>
          <section className={styles.section}>
            <div className={styles.sectionHeader}>
              <span className={styles.sectionNumber}>01</span>
              <h2>What Are Cookies?</h2>
            </div>
            <p>Cookies are small text files that are placed on your computer or mobile device when you visit a website. They are widely used to make websites work, or work more efficiently, as well as to provide information to the owners of the site.</p>
          </section>

          <section className={styles.section}>
            <div className={styles.sectionHeader}>
              <span className={styles.sectionNumber}>02</span>
              <h2>How We Use Cookies</h2>
            </div>
            <p>We use cookies to enhance your browsing experience, serve personalized content, and analyze our traffic. By using our website, you consent to our use of cookies.</p>

            <div className={styles.tableWrapper}>
              <table className={styles.cookieTable}>
                <thead>
                  <tr>
                    <th>Category</th>
                    <th>Purpose</th>
                    <th>Duration</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>Essential</td>
                    <td>Required for core functionality, security, and accessibility.</td>
                    <td>Session</td>
                  </tr>
                  <tr>
                    <td>Preference</td>
                    <td>Remember your settings like language or region for a better experience.</td>
                    <td>1 Year</td>
                  </tr>
                  <tr>
                    <td>Analytics</td>
                    <td>Help us understand how visitors interact with the website, anonymously.</td>
                    <td>2 Years</td>
                  </tr>
                  <tr>
                    <td>Marketing</td>
                    <td>Used to track visitors across websites to display relevant ads.</td>
                    <td>1 Year</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </section>

          <section className={styles.section}>
            <div className={styles.sectionHeader}>
              <span className={styles.sectionNumber}>03</span>
              <h2>Third-Party Cookies</h2>
            </div>
            <p>In addition to our own cookies, we may also use various third-party cookies to report usage statistics of the service, deliver advertisements on and through the service, and so on.</p>
          </section>

          <section className={styles.section}>
            <div className={styles.sectionHeader}>
              <span className={styles.sectionNumber}>04</span>
              <h2>Managing Cookies</h2>
            </div>
            <p>You can choose to have your computer warn you each time a cookie is being sent, or you can choose to turn off all cookies. You do this through your browser settings.</p>
          </section>

          <section className={styles.section}>
            <div className={styles.sectionHeader}>
              <span className={styles.sectionNumber}>05</span>
              <h2>Browser Controls</h2>
            </div>
            <p>Most web browsers allow some control of most cookies through the browser settings. To find out more about cookies, including how to see what cookies have been set, visit www.aboutcookies.org or www.allaboutcookies.org.</p>
          </section>

          <section className={styles.section}>
            <div className={styles.sectionHeader}>
              <span className={styles.sectionNumber}>06</span>
              <h2>Changes to Cookie Policy</h2>
            </div>
            <p>We may update our Cookie Policy from time to time. We will notify you of any changes by posting the new Cookie Policy on this page.</p>
          </section>

          <section className={styles.section}>
            <div className={styles.sectionHeader}>
              <span className={styles.sectionNumber}>07</span>
              <h2>Contact Information</h2>
            </div>
            <p>If you have any questions about our use of cookies, please contact us at:</p>
            <p>
              <a href="mailto:shrisawariyaenterprises25@gmail.com" className={styles.emailLink}>
                shrisawariyaenterprises25@gmail.com
              </a>
            </p>
          </section>
        </div>

      </main>
      <Footer />
    </div>
  );
};

export default Cookies;
