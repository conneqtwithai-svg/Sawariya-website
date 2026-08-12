import React from 'react';
import { motion } from 'framer-motion';
import {
  BrainCircuit,
  Code2,
  MonitorSmartphone,
  BotMessageSquare,
  Layers3,
  MapPinned,
  ArrowRight
} from 'lucide-react';
import styles from './Services.module.css';

interface ServiceCardProps {
  title: string;
  description: string;
  icon: React.ReactNode;
  index: number;
}

const ServiceCard: React.FC<ServiceCardProps> = ({ title, description, icon, index }) => {
  return (
    <motion.div
      className={styles.card}
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{
        duration: 0.8,
        delay: index * 0.12,
        ease: [0.16, 1, 0.3, 1]
      }}
    >
      <div className={styles.iconWrapper}>
        {icon}
      </div>

      <h3 className={styles.cardTitle}>{title}</h3>

      <p className={styles.cardDescription}>
        {description}
      </p>

      <div className={styles.cta}>
        <span>Explore Service</span>
        <ArrowRight size={18} className={styles.arrow} />
      </div>
    </motion.div>
  );
};

export const Services: React.FC = () => {
  const services = [
    {
      title: 'AI Automation',
      description: 'Automate business workflows using AI agents, intelligent integrations, enterprise automation and process optimization.',
      icon: <BrainCircuit size={28} />
    },
    {
      title: 'Vibe Coding',
      description: 'Rapid AI-assisted software development with clean architecture, scalable code and production-ready engineering.',
      icon: <Code2 size={28} />
    },
    {
      title: 'Web & App Development',
      description: 'Custom websites, Android, iOS and enterprise web applications built for performance, scalability and modern user experiences.',
      icon: <MonitorSmartphone size={28} />
    },
    {
      title: 'AI Chatbots',
      description: 'Intelligent AI chat assistants for websites, WhatsApp, customer support, CRM and business automation.',
      icon: <BotMessageSquare size={28} />
    },
    {
      title: 'SaaS Platform & ERP Solutions',
      description: 'Multi-tenant SaaS products, ERP systems, dashboards and cloud platforms engineered for modern enterprises.',
      icon: <Layers3 size={28} />
    },
    {
      title: 'Field Collection Services',
      description: 'Technology-enabled field collection solutions with live tracking, reporting, recovery management and operational automation.',
      icon: <MapPinned size={28} />
    }
  ];

  return (
    <section className={styles.section} id="services">
      <div className={styles.header}>
        <motion.span
          className={styles.label}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          Our Services
        </motion.span>

        <motion.h2 className={styles.heading}>
          {[
            'AI-First Digital',
            'Solutions',
            'For Modern Businesses'
          ].map((line, i) => (
            <motion.span
              key={i}
              className={styles.headingLine}
              initial={{ opacity: 0, y: 40, filter: 'blur(10px)' }}
              whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              viewport={{ once: true }}
              transition={{
                duration: 0.7,
                delay: i * 0.08,
                ease: [0.16, 1, 0.3, 1]
              }}
            >
              {line}
            </motion.span>
          ))}
        </motion.h2>

        <motion.p
          className={styles.description}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          We design, build and automate intelligent software ecosystems—from AI automation
          and enterprise SaaS platforms to mobile applications, AI chatbots
          and enterprise collection systems.
        </motion.p>
      </div>

      <div className={styles.grid}>
        {services.map((service, index) => (
          <ServiceCard
            key={service.title}
            title={service.title}
            description={service.description}
            icon={service.icon}
            index={index}
          />
        ))}
      </div>
    </section>
  );
};

Services.displayName = 'Services';
