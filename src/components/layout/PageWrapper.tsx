import React from 'react';
import { motion } from 'framer-motion';

interface PageWrapperProps {
  children: React.ReactNode;
  className?: string;
  title?: string;
}

export const PageWrapper: React.FC<PageWrapperProps> = ({
  children,
  className,
  title
}) => {
  // Update document title for SEO
  React.useEffect(() => {
    if (title) {
      document.title = `${title} | IntelliFinance`;
    } else {
      document.title = 'IntelliFinance | Premium FD/RD Aggregator';
    }
  }, [title]);

  return (
    <motion.main
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8 }}
      transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
      className={className}
    >
      {children}
    </motion.main>
  );
};
