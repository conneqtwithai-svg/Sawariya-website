import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate, useLocation } from 'react-router-dom';
import styles from './Navbar.module.css';
import SSELogo from "../../assets/images/SSEWHITE.svg";
/**
 * Navbar
 * A premium, high-fidelity floating navigation bar.
 * Architecture: Apple / Linear inspired glassmorphism with layoutId transitions.
 */
export const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeItem, setActiveItem] = useState('Services');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 60);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const menuItems = [
    { label: 'Services', href: '/#services' },
    { label: 'Portfolio', href: '/#portfolio' },
    { label: 'Process', href: '/#process' },
    { label: 'Our Mission', href: '/#our mission' },
    { label: 'Feedback', href: '/#feedback' },
    { label: 'About Us', href: '/about' }
  ];

  useEffect(() => {
    if (location.pathname === '/about') {
      setActiveItem('About Us');
    } else if (location.pathname === '/') {
      // Default or based on hash
    } else {
      setActiveItem('');
    }
  }, [location.pathname]);

  const handleNavClick = (e: React.MouseEvent, href: string, label: string) => {
    setActiveItem(label);
    setMobileMenuOpen(false);

    // If it's a cross-page link (like /about)
    if (href.startsWith('/') && !href.includes('#')) {
      e.preventDefault();
      navigate(href);
    }
    // If it's a hash link on a different page (e.g. from /about to /#services)
    else if (href.startsWith('/#') && location.pathname !== '/') {
      e.preventDefault();
      navigate('/');

      // Delay to allow HomePage to mount before scrolling
      setTimeout(() => {
        const id = href.split('#')[1];
        const element = document.getElementById(id);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' });
        }
      }, 100);
    }
  };

  return (
   <motion.header
     className={styles.navWrapper}
     initial={{ opacity: 0, y: -20 }}
     animate={{ opacity: 1, y: 0 }}
     transition={{
       duration: 1.2,
       ease: [0.19, 1, 0.22, 1]
     }}
   >
     <nav className={`${styles.nav} ${isScrolled ? styles.scrolled : ""}`}>

       <div className={styles.leftSection}>
         <a
           href="/"
           className={styles.logo}
           onClick={(e) => handleNavClick(e, "/", "Home")}
         >
           <img
             src={SSELogo}
             alt="Shri Sawariya Enterprises"
             className={styles.logoImage}
           />
         </a>
       </div>

        {/* Center: Menu Items */}
        <div className={styles.menu}>
          {menuItems.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className={`${styles.menuItem} ${activeItem === item.label ? styles.activeText : ''}`}
              onClick={(e) => handleNavClick(e, item.href, item.label)}
            >
              <span className={styles.menuText}>{item.label}</span>

              {/* Active Pill Indicator */}
              {activeItem === item.label && (
                <motion.div
                  layoutId="navActivePill"
                  className={styles.activePill}
                  transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                />
              )}

              {/* Hover Glow Effect */}
              <div className={styles.hoverGlow} />
            </a>
          ))}
        </div>

        {/* Right: CTA */}
        <div className={styles.rightSection}>
          <a
            href="/#contact"
            className={styles.cta}
            onClick={(e) => handleNavClick(e, '/#contact', 'Contact Us')}
          >
            Contact Us
          </a>

          {/* Mobile Toggle */}
          <button
            className={styles.hamburger}
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle Menu"
          >
            <div className={styles.hamburgerInner}>
              <span style={{ transform: mobileMenuOpen ? 'rotate(45deg) translate(0, 6px)' : 'none' }} />
              <span style={{ opacity: mobileMenuOpen ? 0 : 1 }} />
              <span style={{ transform: mobileMenuOpen ? 'rotate(-45deg) translate(0, -6px)' : 'none' }} />
            </div>
          </button>
        </div>
      </nav>

      {/* Mobile Navigation Overlay */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            className={styles.mobileOverlay}
            initial={{ opacity: 0, y: -10, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.98 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className={styles.mobileMenuContent}>
              {menuItems.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  className={styles.mobileItem}
                  onClick={(e) => handleNavClick(e, item.href, item.label)}
                >
                  {item.label}
                </a>
              ))}
              <div className={styles.mobileDivider} />
              <a
                href="/#contact"
                className={styles.mobileCta}
                onClick={(e) => handleNavClick(e, '/#contact', 'Contact Us')}
              >
                Contact Us
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
};

Navbar.displayName = 'Navbar';
