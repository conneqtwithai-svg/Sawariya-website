import React from 'react';
import { motion } from 'framer-motion';
import styles from './Portfolio.module.css';
import celloraImage from '../../components/portfolio/cellora.png';
import imgImage from '../../components/portfolio/img.png';
import aivedioImage from '../../components/portfolio/aivedio.png';
import erpImage from '../../components/portfolio/erp.png';
import aiautomationImage from '../../components/portfolio/aiautomation.png';
import premiumImage from '../../components/portfolio/premium.png';

interface Project {
  id: number;
  title: string;
  category: string;
  description: string;
  tags: string[];
  image: string;
}

const projects: Project[] = [
  {
    id: 1,
    title: 'Cellora AI',
    category: 'SaaS Platform',
    description: 'Prompt-driven Spreadsheet SaaS for intelligent data analysis and automation.',
    tags: ['Next.js', 'OpenAI', 'PostgreSQL'],
    image: celloraImage,
  },

  {
    id: 2,
    title: 'SSE Enterprise Portal',
    category: 'Enterprise Software',
    description: 'Field Collection Management Platform with live tracking and reporting.',
    tags: ['React Native', 'Node.js', 'Google Maps'],
    image: imgImage,
  },
  {
    id: 3,
    title: 'AI Video Studio',
    category: 'Cinematic Production',
    description: 'Generative AI Cinematic Production tool for high-fidelity video content.',
    tags: ['Python', 'Stable Diffusion', 'FFmpeg'],
    image: aivedioImage,
  },
  {
    id: 4,
    title: 'Modern ERP',
    category: 'Automation System',
    description: 'Enterprise Workflow Automation system engineered for modern business scale.',
    tags: ['TypeScript', 'Azure', 'Docker'],
    image: erpImage,
  },
  {
    id: 5,
    title: 'AI Chatbot Suite',
    category: 'Customer Automation',
    description: 'Intelligent customer automation platform for multi-channel business support.',
    tags: ['GPT-4', 'WebSocket', 'Redis'],
    image: aiautomationImage,
  },
  {
    id: 6,
    title: 'Premium Business Website',
    category: 'Digital Experience',
    description: 'Corporate Digital Experience built with high-fidelity motion and design.',
    tags: ['React', 'Framer Motion', 'GSAP'],
    image: premiumImage,
  }
];

const PortfolioCard: React.FC<{ project: Project; index: number }> = ({ project, index }) => {
  return (
    <motion.div
      className={styles.portfolioCard}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
    >
    {/* Project Image */}
        <div className={styles.imageContainer}>
          <img
            src={project.image}
            alt={project.title}
            className={styles.projectImage}
          />
        </div>
      <div className={styles.imageArea}>
        <div className={styles.imagePlaceholder} />
      </div>

      <div className={styles.cardContent}>
        <span className={styles.category}>{project.category}</span>
        <h3 className={styles.cardTitle}>{project.title}</h3>
        <p className={styles.cardDesc}>{project.description}</p>

        <div className={styles.techStack}>
          {project.tags.map(tag => (
            <span key={tag} className={styles.techTag}>{tag}</span>
          ))}
        </div>
      </div>
    </motion.div>
  );
};

export const Portfolio: React.FC = () => {
  return (
    <section className={styles.section} id="portfolio">
      <div className={styles.cardContainer}>
        {/* Background Effects */}
        <div className={styles.background}>
          <div className={styles.gridTexture} />
          <div className={styles.glow} />
          <div className={styles.noise} />
        </div>

        <header className={styles.header}>
          <motion.span
            className={styles.label}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            Our Portfolio
          </motion.span>

          <motion.h2
            className={styles.heading}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            {[
              ["REAL", "PROJECTS"],
              ["THAT", "SPEAK"],
              ["FOR", "THEMSELVES"]
            ].map((line, li) => (
              <div key={li} className={styles.headingLine}>
                {line.map((word, wi) => (
                  <span key={wi} className={styles.word}>{word}</span>
                ))}
              </div>
            ))}
          </motion.h2>

          <motion.p
            className={styles.description}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            Showcase of our best AI products, SaaS platforms, enterprise software,
            automation systems, cinematic productions and digital experiences
            engineered for modern businesses.
          </motion.p>
        </header>

        <div className={styles.grid}>
          {projects.map((project, index) => (
            <PortfolioCard key={project.id} project={project} index={index} />
          ))}
        </div>

        <div className={styles.footer}>
          <motion.button
            className={styles.viewAllBtn}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            VIEW ALL PROJECTS
          </motion.button>
        </div>
      </div>
    </section>
  );
};

Portfolio.displayName = 'Portfolio';
