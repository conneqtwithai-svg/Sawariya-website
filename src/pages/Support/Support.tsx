import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageSquare, Briefcase, HelpCircle, ChevronDown, Shield, Terminal, Globe } from 'lucide-react';
import { Navbar } from '../../components/navigation/Navbar';
import { Footer } from '../../components/footer/Footer';
import styles from './Support.module.css';

const Support: React.FC = () => {
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const supportCards = [
    {
      icon: <MessageSquare size={32} />,
      title: 'General Support',
      desc: 'Have a question about our platform or services? Our team is here to guide you.',
      cta: 'Contact Support',
      link: 'mailto:shrisawariyaenterprises25@gmail.com'
    },
    {
      icon: <Briefcase size={32} />,
      title: 'Project Support',
      desc: 'Already working with us? Get technical assistance or updates on your active project.',
      cta: 'Get Assistance',
      link: 'mailto:shrisawariyaenterprises25@gmail.com'
    },
    {
      icon: <Terminal size={32} />,
      title: 'Technical Support',
      desc: 'Facing technical hurdles or integration issues? Our engineers are ready to help.',
      cta: 'Open Ticket',
      link: 'mailto:shrisawariyaenterprises25@gmail.com'
    },
    {
      icon: <Shield size={32} />,
      title: 'SaaS Support',
      desc: 'Inquiries regarding our Enterprise SaaS solutions and platform stability.',
      cta: 'View Status',
      link: 'mailto:shrisawariyaenterprises25@gmail.com'
    },
    {
      icon: <Globe size={32} />,
      title: 'Website Support',
      desc: 'Report issues related to our digital presence or web accessibility.',
      cta: 'Report Issue',
      link: 'mailto:shrisawariyaenterprises25@gmail.com'
    },
    {
      icon: <HelpCircle size={32} />,
      title: 'Business Inquiry',
      desc: 'Interested in a new partnership or enterprise solution? Let\'s discuss your vision.',
      cta: 'Start a Project',
      link: '/#contact'
    }
  ];

  const faqs = [
    {
      q: 'How do I start a project?',
      a: 'You can start by reaching out through our contact form or emailing us directly. We\'ll schedule a discovery call to understand your requirements and provide a tailored proposal.'
    },
    {
      q: 'How long does a project usually take?',
      a: 'Project timelines vary based on complexity. A standard web application might take 4-8 weeks, while complex AI enterprise solutions can take 3-6 months.'
    },
    {
      q: 'Do you build custom SaaS products?',
      a: 'Yes, we specialize in building scalable, high-performance SaaS platforms from the ground up, including architecture design, frontend, and backend development.'
    },
    {
      q: 'Do you provide AI automation?',
      a: 'Absolutely. We integrate advanced AI models to automate business processes, improve decision-making, and create intelligent workflows for enterprises.'
    },
    {
      q: 'Do you build websites and web applications?',
      a: 'Yes, we develop cross-platform mobile applications and high-fidelity web experiences using modern frameworks like React and Vite.'
    },
    {
      q: 'Do you provide post-launch support?',
      a: 'Yes, we offer various maintenance and support packages to ensure your digital products remain secure, updated, and high-performing after launch.'
    },
    {
      q: 'How can I contact your team?',
      a: 'The best way is via email at shrisawariyaenterprises25@gmail.com or by filling out the contact form on our homepage.'
    }
  ];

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
            SUPPORT CENTER
          </motion.span>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className={styles.title}
          >
            How can we help?
          </motion.h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className={styles.subtitle}
          >
            Find answers, explore our services, or get in touch with the Shri Sawariya Enterprises team.
          </motion.p>
        </header>

        <div className={styles.divider} />

        <section className={styles.section}>
          <h2>Contact Channels</h2>
          <div className={styles.channelsGrid}>
            {supportCards.map((card, index) => (
              <motion.div
                key={card.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                viewport={{ once: true }}
                className={styles.channelItem}
              >
                <div className={styles.iconWrapper}>
                  {card.icon}
                </div>
                <h3>{card.title}</h3>
                <p>{card.desc}</p>
                <a
                  href={card.link}
                  className={styles.channelCTA}
                  onClick={(e) => {
                    if (card.link.startsWith('/#')) {
                      e.preventDefault();
                      window.location.href = card.link;
                    }
                  }}
                >
                  {card.cta} →
                </a>
              </motion.div>
            ))}
          </div>
        </section>

        <section className={styles.section}>
          <h2>Frequently Asked Questions</h2>
          <div className={styles.faqList}>
            {faqs.map((faq, index) => (
              <div key={index} className={styles.faqItem}>
                <button
                  className={styles.faqHeader}
                  onClick={() => setOpenFaq(openFaq === index ? null : index)}
                >
                  {faq.q}
                  <motion.div
                    animate={{ rotate: openFaq === index ? 180 : 0 }}
                    transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                  >
                    <ChevronDown size={24} />
                  </motion.div>
                </button>
                <AnimatePresence>
                  {openFaq === index && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                      style={{ overflow: 'hidden' }}
                    >
                      <div className={styles.faqContent}>
                        {faq.a}
                        {faq.q.includes('contact') && (
                          <div style={{ marginTop: '1rem' }}>
                            <a href="mailto:shrisawariyaenterprises25@gmail.com" className={styles.emailLink}>
                              shrisawariyaenterprises25@gmail.com
                            </a>
                          </div>
                        )}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </div>
        </section>

      </main>
      <Footer />
    </div>
  );
};

export default Support;
