import { ReactNode } from 'react';
import Sidebar from './Sidebar';
import Header from './Header';
import { motion } from 'motion/react';
import NotificationToast from './NotificationToast';

interface LayoutProps {
  children: ReactNode;
}

export default function Layout({ children }: LayoutProps) {
  return (
    <div className="min-h-screen bg-surface-bright">
      <Sidebar />
      <Header />
      <main className="md:ml-64 p-6 md:p-8 pb-24 md:pb-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="max-w-7xl mx-auto"
        >
          {children}
        </motion.div>
      </main>
      <NotificationToast />
    </div>
  );
}
