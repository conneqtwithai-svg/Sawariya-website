import React, { useState, useRef } from 'react';
import { motion, type Variants } from 'framer-motion';
import {
  MapPin,
  Mail,
  CheckCircle2,
  Upload,
  Lock,
  MessageSquare,
  ArrowRight,
  Zap,
  Clock
} from 'lucide-react';
import styles from './ContactSection.module.css';
import { StrategyCallModal } from './StrategyCallModal';

const BUDGET_OPTIONS = [
  '$5k - $10k',
  '$10k - $25k',
  '$25k - $50k',
  '$50k - $100k',
  '$100k+'
];

const TIMELINE_OPTIONS = [
  '< 1 Month',
  '1-3 Months',
  '3-6 Months',
  '6+ Months'
];

export const ContactSection: React.FC = () => {
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    company: '',
    service: '',
    budget: '',
    timeline: '',
    message: '',
    file: null as File | null
  });

  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handlePillSelect = (category: 'budget' | 'timeline', value: string) => {
    setFormData(prev => ({ ...prev, [category]: value }));
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      setFormData(prev => ({ ...prev, file: e.dataTransfer.files[0] }));
    }
  };

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      setFormData(prev => ({ ...prev, file: e.target.files![0] }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      const response = await fetch("/api/enquiries", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          fullName: formData.fullName,
          email: formData.email,
          company: formData.company,
          service: formData.service,
          budget: formData.budget,
          timeline: formData.timeline,
          message: formData.message
        })
      });

      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(
          result.error || "Unable to submit enquiry."
        );
      }

      console.log(
        "Enquiry successfully submitted:",
        result.enquiryId
      );

      setIsSubmitted(true);

    } catch (error) {
      console.error(
        "Enquiry submission failed:",
        error
      );

      alert(
        error instanceof Error
          ? error.message
          : "Something went wrong. Please try again."
      );
    }
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2
      }
    }
  };

  const itemVariants: Variants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: [0.23, 1, 0.32, 1] }
    }
  };

  if (isSubmitted) {
    return (
      <section className={styles.section}>
        <div className={styles.container}>
          <motion.div
            className={styles.successState}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, ease: [0.23, 1, 0.32, 1] }}
          >
            <div className={styles.successIcon}>
              <CheckCircle2 size={40} />
            </div>
            <h3>Message Received</h3>
            <p>
              Thank you for reaching out. An expert from our team will review your project
              and get back to you within the next 2 business hours.
            </p>
            <button
              className={styles.strategyBtn}
              onClick={() => setIsSubmitted(false)}
              style={{ marginTop: '20px' }}
            >
              Back to Home
            </button>
          </motion.div>
        </div>
      </section>
    );
  }

  return (
    <section className={styles.section} id="contact">
      <div className={styles.background}>
        <div className={styles.noise} />
        <div className={styles.gradientMain} />
        <div className={styles.blurAccent1} />
        <div className={styles.blurAccent2} />
      </div>

      <motion.div
        className={styles.container}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        variants={containerVariants}
      >
        <div className={styles.header}>
          <motion.span className={styles.label} variants={itemVariants}>Get In Touch</motion.span>
          <motion.h2 className={styles.heading} variants={itemVariants}>
            Let's Engineer Your AI Future
          </motion.h2>
          <motion.p className={styles.description} variants={itemVariants}>
            Join the elite group of companies leveraging enterprise-grade AI to dominate their markets.
            Start your transformation today.
          </motion.p>
        </div>

        <div className={styles.mainGrid}>
          {/* Left Panel: Stats & Info */}
          <div className={styles.leftPanel}>
            <motion.div className={styles.glassCard} variants={itemVariants}>
              <div className={styles.infoSection}>
                <div className={styles.infoBlock}>
                  <div className={styles.iconBox}>
                    <MapPin size={22} />
                  </div>
                  <div className={styles.infoText}>
                    <h4>HQ Location</h4>
                    <p>Damoh, MP, India</p>
                  </div>
                </div>

                <div className={styles.infoBlock}>
                  <div className={styles.iconBox}>
                    <Mail size={22} />
                  </div>
                  <div className={styles.infoText}>
                    <h4>Direct Email</h4>
                    <a href="mailto:contact@sse.ai">contact@sse.ai</a>
                  </div>
                </div>

                <div className={styles.infoBlock}>
                  <div className={styles.iconBox}>
                    <Clock size={22} />
                  </div>
                  <div className={styles.infoText}>
                    <h4>Global Availability</h4>
                    <p>24/7 Monitoring & Support</p>
                    <div className={styles.badge}>
                      <div className={styles.badgeDot} />
                      <span className={styles.badgeText}>Systems Operational</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className={styles.divider} style={{ margin: '32px 0' }} />

              <div className={styles.panelActions}>
                <a href="https://wa.me/your-number" target="_blank" rel="noopener noreferrer" className={styles.whatsappBtn}>
                  <MessageSquare size={20} />
                  Chat on WhatsApp
                </a>
                <button
                  className={styles.strategyBtn}
                  onClick={() => setIsModalOpen(true)}
                >
                  <Zap size={20} />
                  Book Strategy Call
                </button>
              </div>
            </motion.div>

            <motion.div className={styles.statsGrid} variants={itemVariants}>
              <div className={styles.statCard}>
                <span className={styles.statNumber}>98%</span>
                <span className={styles.statLabel}>Client Retention</span>
              </div>
              <div className={styles.statCard}>
                <span className={styles.statNumber}>2hr</span>
                <span className={styles.statLabel}>Avg. Response</span>
              </div>
              <div className={styles.statCard}>
                <span className={styles.statNumber}>50+</span>
                <span className={styles.statLabel}>AI Deployments</span>
              </div>
              <div className={styles.statCard}>
                <span className={styles.statNumber}>24/7</span>
                <span className={styles.statLabel}>Active Support</span>
              </div>
            </motion.div>
          </div>

          {/* Right Panel: Advanced Form */}
          <motion.div className={styles.rightPanel} variants={itemVariants}>
            <div className={styles.formCard}>
              <form className={styles.form} onSubmit={handleSubmit}>
                <div className={styles.formRow}>
                  <div className={styles.fieldGroup}>
                    <label>Full Name</label>
                    <input
                      type="text"
                      name="fullName"
                      placeholder="e.g. Alexander Pierce"
                      className={styles.input}
                      required
                      onChange={handleInputChange}
                    />
                  </div>
                  <div className={styles.fieldGroup}>
                    <label>Work Email</label>
                    <input
                      type="email"
                      name="email"
                      placeholder="alex@company.com"
                      className={styles.input}
                      required
                      onChange={handleInputChange}
                    />
                  </div>
                </div>

                <div className={styles.formRow}>
                  <div className={styles.fieldGroup}>
                    <label>Company / Organization</label>
                    <input
                      type="text"
                      name="company"
                      placeholder="Your Company Name"
                      className={styles.input}
                      onChange={handleInputChange}
                    />
                  </div>
                  <div className={styles.fieldGroup}>
                    <label>Interested Service</label>
                    <select
                      name="service"
                      className={styles.select}
                      onChange={handleInputChange}
                      required
                    >
                      <option value="">Select Service</option>
                      <option value="ai-automation">AI Automation</option>
                      <option value="enterprise-saas">Enterprise SaaS</option>
                      <option value="custom-software">Custom Software</option>
                      <option value="ai-agents">AI Agents</option>
                      <option value="digital-transformation">Digital Transformation</option>
                    </select>
                  </div>
                </div>

                <div className={styles.pillGroup}>
                  <label>Project Budget Range</label>
                  <div className={styles.pills}>
                    {BUDGET_OPTIONS.map(option => (
                      <div
                        key={option}
                        className={`${styles.pill} ${formData.budget === option ? styles.pillActive : ''}`}
                        onClick={() => handlePillSelect('budget', option)}
                      >
                        {option}
                      </div>
                    ))}
                  </div>
                </div>

                <div className={styles.pillGroup}>
                  <label>Expected Timeline</label>
                  <div className={styles.pills}>
                    {TIMELINE_OPTIONS.map(option => (
                      <div
                        key={option}
                        className={`${styles.pill} ${formData.timeline === option ? styles.pillActive : ''}`}
                        onClick={() => handlePillSelect('timeline', option)}
                      >
                        {option}
                      </div>
                    ))}
                  </div>
                </div>

                <div className={styles.fieldGroup}>
                  <label>Project Details</label>
                  <textarea
                    name="message"
                    placeholder="Tell us about your objectives, current challenges, and desired outcomes..."
                    className={styles.textarea}
                    required
                    onChange={handleInputChange}
                  />
                </div>

                <div
                  className={`${styles.uploadArea} ${isDragging ? styles.dragging : ''}`}
                  onDragOver={handleDragOver}
                  onDragLeave={handleDragLeave}
                  onDrop={handleDrop}
                  onClick={() => fileInputRef.current?.click()}
                >
                  <input
                    type="file"
                    hidden
                    ref={fileInputRef}
                    onChange={handleFileSelect}
                  />
                  <Upload className={styles.uploadIcon} size={28} />
                  <div className={styles.uploadText}>
                    {formData.file ? (
                      <span style={{ color: '#2563EB', fontWeight: 600 }}>{formData.file.name}</span>
                    ) : (
                      <>Drop project brief or <span>Browse files</span></>
                    )}
                  </div>
                  <span className={styles.uploadSubtext}>PDF, DOCX or ZIP (Max 10MB)</span>
                </div>

                <div className={styles.privacyNote}>
                  <Lock size={16} className={styles.lockIcon} />
                  <p className={styles.privacyText}>
                    Your data is encrypted and secure. We never share your information
                    with third parties.
                  </p>
                </div>

                <button type="submit" className={styles.submitBtn}>
                  Send Project Inquiry
                  <ArrowRight size={20} className={styles.btnIcon} />
                </button>
              </form>
            </div>
          </motion.div>
        </div>
      </motion.div>

      <StrategyCallModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
      />
    </section>
  );
};
