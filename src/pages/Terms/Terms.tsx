import React from 'react';
import { motion } from 'framer-motion';
import { Navbar } from '../../components/navigation/Navbar';
import { Footer } from '../../components/footer/Footer';
import styles from './Terms.module.css';

const Terms: React.FC = () => {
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
            LEGAL FRAMEWORK
          </motion.span>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className={styles.title}
          >
            Terms & Conditions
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
              <h2>Introduction</h2>
            </div>
            <p>Welcome to Shri Sawariya Enterprises. By accessing our website and using our services, you agree to comply with and be bound by the following terms and conditions.</p>
          </section>

          <section className={styles.section}>
            <div className={styles.sectionHeader}>
              <span className={styles.sectionNumber}>02</span>
              <h2>Acceptance of Terms</h2>
            </div>
            <p>By using this website, you signify your acceptance of these terms. If you do not agree to these terms, please do not use our website.</p>
          </section>

          <section className={styles.section}>
            <div className={styles.sectionHeader}>
              <span className={styles.sectionNumber}>03</span>
              <h2>Services</h2>
            </div>
            <p>Shri Sawariya Enterprises provides AI-powered software, enterprise SaaS, and intelligent automation solutions. We reserve the right to modify or discontinue any service without notice.</p>
          </section>

          <section className={styles.section}>
            <div className={styles.sectionHeader}>
              <span className={styles.sectionNumber}>04</span>
              <h2>Website Usage</h2>
            </div>
            <p>You agree to use the website only for lawful purposes and in a way that does not infringe the rights of, restrict or inhibit anyone else's use and enjoyment of the website.</p>
          </section>

          <section className={styles.section}>
            <div className={styles.sectionHeader}>
              <span className={styles.sectionNumber}>05</span>
              <h2>User Responsibilities</h2>
            </div>
            <p>You are responsible for maintaining the confidentiality of any account information and for all activities that occur under your account.</p>
          </section>

          <section className={styles.section}>
            <div className={styles.sectionHeader}>
              <span className={styles.sectionNumber}>06</span>
              <h2>Intellectual Property</h2>
            </div>
            <p>The content, layout, design, data, graphics and products on this website are protected by intellectual property laws and are owned by Shri Sawariya Enterprises unless otherwise stated.</p>
          </section>

          <section className={styles.section}>
            <div className={styles.sectionHeader}>
              <span className={styles.sectionNumber}>07</span>
              <h2>Third-Party Services</h2>
            </div>
            <p>We may use third-party services to provide certain features. We are not responsible for the content or practices of these third parties.</p>
          </section>

          <section className={styles.section}>
            <div className={styles.sectionHeader}>
              <span className={styles.sectionNumber}>08</span>
              <h2>Payments and Commercial Engagements</h2>
            </div>
            <p>All commercial engagements are subject to specific contracts and agreements signed between Shri Sawariya Enterprises and the client.</p>
          </section>

          <section className={styles.section}>
            <div className={styles.sectionHeader}>
              <span className={styles.sectionNumber}>09</span>
              <h2>Project Deliverables</h2>
            </div>
            <p>Deliverables for projects will be defined in the respective Statements of Work (SOW) or Service Level Agreements (SLA).</p>
          </section>

          <section className={styles.section}>
            <div className={styles.sectionHeader}>
              <span className={styles.sectionNumber}>10</span>
              <h2>Confidentiality</h2>
            </div>
            <p>We maintain strict confidentiality regarding client data and project details as per our internal security protocols and signed NDAs.</p>
          </section>

          <section className={styles.section}>
            <div className={styles.sectionHeader}>
              <span className={styles.sectionNumber}>11</span>
              <h2>Disclaimer</h2>
            </div>
            <p>The information on this website is provided "as is" without any representations or warranties, express or implied.</p>
          </section>

          <section className={styles.section}>
            <div className={styles.sectionHeader}>
              <span className={styles.sectionNumber}>12</span>
              <h2>Limitation of Liability</h2>
            </div>
            <p>Shri Sawariya Enterprises will not be liable for any consequential, indirect or special loss or damage arising out of the use of this website.</p>
          </section>

          <section className={styles.section}>
            <div className={styles.sectionHeader}>
              <span className={styles.sectionNumber}>13</span>
              <h2>Indemnification</h2>
            </div>
            <p>You agree to indemnify Shri Sawariya Enterprises against any loss, damage, or cost incurred by us arising out of your use of the website or violation of these terms.</p>
          </section>

          <section className={styles.section}>
            <div className={styles.sectionHeader}>
              <span className={styles.sectionNumber}>14</span>
              <h2>Termination</h2>
            </div>
            <p>We reserve the right to terminate your access to the website or services at any time, without notice, for conduct that we believe violates these Terms.</p>
          </section>

          <section className={styles.section}>
            <div className={styles.sectionHeader}>
              <span className={styles.sectionNumber}>15</span>
              <h2>Changes to Terms</h2>
            </div>
            <p>We may revise these terms at any time by updating this page. You should check this page regularly to ensure you are familiar with the current version.</p>
          </section>

          <section className={styles.section}>
            <div className={styles.sectionHeader}>
              <span className={styles.sectionNumber}>16</span>
              <h2>Governing Law</h2>
            </div>
            <p>These terms and conditions are governed by and construed in accordance with the laws of India.</p>
          </section>

          <section className={styles.section}>
            <div className={styles.sectionHeader}>
              <span className={styles.sectionNumber}>17</span>
              <h2>Contact</h2>
            </div>
            <p>For any questions regarding these Terms, please contact us at:</p>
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

export default Terms;
