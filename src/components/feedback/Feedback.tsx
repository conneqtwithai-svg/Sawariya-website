import React from 'react';
import { motion } from 'framer-motion';
import styles from './Feedback.module.css';

interface Testimonial {
  id: number;
  name: string;
  company: string;
  review: string;
  stars: number;
}

const testimonials: Testimonial[] = [
  {
    id: 1,
    name: "Rajesh Kumar",
    company: "Tech Mahindra",
    review: "Outstanding AI automation implementation that saved our operations countless hours every week. The level of detail and precision Shri Sawariya Enterprises brings is unmatched.",
    stars: 5
  },
  {
    id: 2,
    name: "Sarah Jenkins",
    company: "Nexus Solutions",
    review: "Their SaaS platform transformed the way our company manages customers and workflows. We've seen a 40% increase in productivity since deployment.",
    stars: 5
  },
  {
    id: 3,
    name: "Vikram Singh",
    company: "Global Logistics",
    review: "Professional development team with exceptional communication and execution. They understood our complex requirements perfectly.",
    stars: 5
  },
  {
    id: 4,
    name: "Amanda Chen",
    company: "Fintech Systems",
    review: "Our collection management system now performs flawlessly across all field teams. The mobile experience is smooth and highly reliable.",
    stars: 5
  },
  {
    id: 5,
    name: "David Miller",
    company: "E-com Ventures",
    review: "From concept to deployment, every milestone exceeded our expectations. The UI/UX is world-class and perfectly aligned with our brand.",
    stars: 5
  },
  {
    id: 6,
    name: "Priya Sharma",
    company: "HealthCore AI",
    review: "Highly recommend Shri Sawariya Enterprises for enterprise software and AI solutions. Their expertise in LLM integration helped us launch in record time.",
    stars: 5
  },
  {
    id: 7,
    name: "Marcus Thorne",
    company: "Urban Infrastructure",
    review: "The automation tools they built for our site inspections are robust and user-friendly. A complete game-changer for our civil engineering teams.",
    stars: 5
  },
  {
    id: 8,
    name: "Elena Rodriguez",
    company: "Creative Digital",
    review: "Exceptional quality of code and design. They don't just build products; they build scalable business assets that drive real growth.",
    stars: 5
  },
  {
    id: 9,
    name: "James Wilson",
    company: "Standard Chartered",
    review: "The banking automation modules provided by SSE have drastically reduced our manual processing errors. Their security standards are top-tier.",
    stars: 5
  },
  {
    id: 10,
    name: "Sophie Laurent",
    company: "Luxe Media",
    review: "A truly cinematic web experience. Our conversion rates doubled within the first month of launching the new platform built by Shri Sawariya Enterprises.",
    stars: 5
  }
];

const Card: React.FC<{ testimonial: Testimonial; index: number }> = ({ testimonial, index }) => {
  return (
    <motion.div
      className={styles.card}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: (index % 4) * 0.1 }}
      viewport={{ once: true, margin: "-50px" }}
    >
      <div className={styles.stars}>
        {[...Array(testimonial.stars)].map((_, i) => (
          <span key={i} className={styles.star}>★</span>
        ))}
      </div>
      <p className={styles.review}>"{testimonial.review}"</p>
      <div className={styles.clientInfo}>
        <span className={styles.clientName}>{testimonial.name}</span>
        <span className={styles.clientCompany}>{testimonial.company}</span>
      </div>
      <div className={styles.footer}>
        <span className={styles.verifiedText}>Verified Client</span>
        <div className={styles.verifiedDot} />
      </div>
    </motion.div>
  );
};

export const Feedback: React.FC = () => {
  return (
    <section className={styles.feedbackSection} id="feedback">
      {/* Premium Cinematic Abstract Line Background */}
      <div className={styles.backgroundLines}>
        <svg
          width="100%"
          height="100%"
          viewBox="0 0 1440 900"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          preserveAspectRatio="xMidYMid slice"
        >
          {/* Topographic Elevation Curves */}
          <path
            d="M-100 200C150 150 300 350 500 250C700 150 900 300 1100 200C1300 100 1500 250 1600 200"
            strokeWidth="3"
            strokeLinecap="round"
            className={styles.line}
          />
          <path
            d="M1600 400C1350 350 1100 550 850 450C600 350 350 500 100 400C-150 300 -300 450 -400 400"
            strokeWidth="2.5"
            strokeLinecap="round"
            className={styles.line}
          />
          <path
            d="M-50 550C200 500 450 700 700 600C950 500 1200 650 1450 550"
            strokeWidth="3"
            strokeLinecap="round"
            className={styles.line}
          />
          <path
            d="M1500 750C1200 700 900 900 600 800C300 700 0 850 -200 800"
            strokeWidth="2.5"
            strokeLinecap="round"
            className={styles.line}
          />
          <path
            d="M-100 850C250 800 500 1000 800 900C1100 800 1400 950 1700 850"
            strokeWidth="3"
            strokeLinecap="round"
            className={styles.line}
          />
          <path
            d="M100 50C350 100 600 -50 850 50C1100 150 1350 0 1600 100"
            strokeWidth="2"
            strokeLinecap="round"
            className={styles.line}
          />
          <path
            d="M-200 400C100 300 400 600 700 400C1000 200 1300 500 1600 300"
            strokeWidth="2.8"
            strokeLinecap="round"
            className={styles.line}
          />
        </svg>
      </div>

      <div className={styles.feedbackContent}>
        <header className={styles.header}>
          <motion.span
            className={styles.eyebrow}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            CLIENT FEEDBACK
          </motion.span>
          <motion.h2
            className={styles.mainHeading}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
          >
            Trusted by Businesses.<br />Built for Results.
          </motion.h2>
          <motion.p
            className={styles.subHeading}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            viewport={{ once: true }}
          >
            Every project reflects our commitment to innovation, reliability, performance and long-term business partnerships.
          </motion.p>
        </header>

        <div className={styles.feedbackGrid}>
          {testimonials.map((t, i) => (
            <div key={t.id} className={styles.gridItem}>
              <Card testimonial={t} index={i} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Feedback;
