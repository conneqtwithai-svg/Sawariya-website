import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Calendar, Clock, User, Mail, MessageSquare, CheckCircle2, Loader2, ArrowRight } from 'lucide-react';
import styles from './StrategyCallModal.module.css';

interface StrategyCallModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const TIME_SLOTS = [
  '10:00 AM',
  '11:00 AM',
  '12:00 PM',
  '2:00 PM',
  '3:00 PM',
  '4:00 PM'
];

export const StrategyCallModal: React.FC<StrategyCallModalProps> = ({ isOpen, onClose }) => {
  const [step, setStep] = useState<'form' | 'loading' | 'success' | 'error'>('form');
  const [formData, setFormData] = useState({
    date: '',
    timeSlot: '',
    agenda: '',
    name: '',
    email: ''
  });

  // Handle escape key
  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [onClose]);

  // Prevent background scroll
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const isEmailValid = (email: string) => {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  };

  const isFormValid =
    formData.date &&
    formData.timeSlot &&
    formData.name &&
    isEmailValid(formData.email);

  const getDayOfWeek = (dateString: string) => {
    if (!dateString) return '';
    const date = new Date(dateString);
    return new Intl.DateTimeFormat('en-US', { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' }).format(date);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!isFormValid) return;

    setStep('loading');

    // Simulate API call
    try {
      await new Promise(resolve => setTimeout(resolve, 2000));
      setStep('success');
    } catch (error) {
      setStep('error');
    }
  };

  const today = new Date().toISOString().split('T')[0];

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            className={styles.backdrop}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
          />
          <div className={styles.modalWrapper}>
            <motion.div
              className={styles.modal}
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              transition={{ type: 'spring', damping: 25, stiffness: 300 }}
            >
              <button className={styles.closeButton} onClick={onClose} aria-label="Close modal">
                <X size={24} />
              </button>

              {step === 'form' || step === 'loading' || step === 'error' ? (
                <div className={styles.content}>
                  <div className={styles.header}>
                    <h2 className={styles.title}>Book a Strategy Call</h2>
                    <p className={styles.subtitle}>Choose a convenient time and tell us what you'd like to discuss.</p>
                  </div>

                  <form className={styles.form} onSubmit={handleSubmit}>
                    <div className={styles.fieldGroup}>
                      <label className={styles.label}>
                        <Calendar size={16} />
                        Select Date
                      </label>
                      <input
                        type="date"
                        name="date"
                        min={today}
                        className={styles.input}
                        value={formData.date}
                        onChange={handleInputChange}
                        required
                      />
                      {formData.date && (
                        <div className={styles.dateDisplay}>
                          {getDayOfWeek(formData.date)}
                        </div>
                      )}
                    </div>

                    <div className={styles.fieldGroup}>
                      <label className={styles.label}>
                        <Clock size={16} />
                        Select Time
                      </label>
                      <div className={styles.timeSlots}>
                        {TIME_SLOTS.map(slot => (
                          <button
                            key={slot}
                            type="button"
                            className={`${styles.timeSlot} ${formData.timeSlot === slot ? styles.timeSlotActive : ''}`}
                            onClick={() => setFormData(prev => ({ ...prev, timeSlot: slot }))}
                          >
                            {slot}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className={styles.fieldGroup}>
                      <label className={styles.label}>
                        <MessageSquare size={16} />
                        Meeting Agenda (Optional)
                      </label>
                      <textarea
                        name="agenda"
                        placeholder="Tell us what you'd like to discuss, your goals, or any specific questions..."
                        className={styles.textarea}
                        value={formData.agenda}
                        onChange={handleInputChange}
                      />
                    </div>

                    <div className={styles.row}>
                      <div className={styles.fieldGroup}>
                        <label className={styles.label}>
                          <User size={16} />
                          Your Name
                        </label>
                        <input
                          type="text"
                          name="name"
                          placeholder="John Doe"
                          className={styles.input}
                          value={formData.name}
                          onChange={handleInputChange}
                          required
                        />
                      </div>
                      <div className={styles.fieldGroup}>
                        <label className={styles.label}>
                          <Mail size={16} />
                          Email Address
                        </label>
                        <input
                          type="email"
                          name="email"
                          placeholder="john@company.com"
                          className={styles.input}
                          value={formData.email}
                          onChange={handleInputChange}
                          required
                        />
                      </div>
                    </div>

                    {step === 'error' && (
                      <div className={styles.errorMsg}>
                        Something went wrong. Please try again.
                      </div>
                    )}

                    <button
                      type="submit"
                      className={styles.submitButton}
                      disabled={!isFormValid || step === 'loading'}
                    >
                      {step === 'loading' ? (
                        <>
                          <Loader2 className={styles.spinner} size={20} />
                          Booking...
                        </>
                      ) : (
                        <>
                          Confirm Strategy Call
                          <ArrowRight size={20} />
                        </>
                      )}
                    </button>
                  </form>
                </div>
              ) : (
                <div className={styles.successContent}>
                  <div className={styles.successIcon}>
                    <CheckCircle2 size={48} />
                  </div>
                  <h2 className={styles.successTitle}>Strategy Call Requested</h2>
                  <p className={styles.successSubtitle}>
                    Your preferred time has been received. We'll contact you shortly to confirm the meeting.
                  </p>

                  <div className={styles.summaryCard}>
                    <div className={styles.summaryItem}>
                      <span className={styles.summaryLabel}>Date & Day</span>
                      <span className={styles.summaryValue}>{getDayOfWeek(formData.date)}</span>
                    </div>
                    <div className={styles.summaryItem}>
                      <span className={styles.summaryLabel}>Time</span>
                      <span className={styles.summaryValue}>{formData.timeSlot}</span>
                    </div>
                    <div className={styles.summaryItem}>
                      <span className={styles.summaryLabel}>Name</span>
                      <span className={styles.summaryValue}>{formData.name}</span>
                    </div>
                    <div className={styles.summaryItem}>
                      <span className={styles.summaryLabel}>Email</span>
                      <span className={styles.summaryValue}>{formData.email}</span>
                    </div>
                  </div>

                  <button className={styles.doneButton} onClick={onClose}>
                    Done
                  </button>
                </div>
              )}
            </motion.div>
          </div>
        </>
      )}
    </AnimatePresence>
  );
};
