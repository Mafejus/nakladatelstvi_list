'use client';
import { motion, AnimatePresence } from 'framer-motion';

export default function PageWrapper({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div>
      <AnimatePresence>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 20 }}
          transition={{ duration: 1, delay: 0.45 }}>
          {children}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
