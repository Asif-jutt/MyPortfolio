import React, { useEffect } from 'react';
import { Outlet } from 'react-router-dom';
import { Navbar } from '@/components/Navbar/Navbar';
import { Footer } from '@/components/Footer/Footer';
import { ProjectModal } from '@/components/Projects/ProjectModal';
import { Toast } from '@/components/ui/Toast';
import { useThemeStore } from '@/stores/useThemeStore';

export const RootLayout: React.FC = () => {
  const initTheme = useThemeStore((state) => state.initTheme);

  useEffect(() => {
    initTheme();
  }, [initTheme]);

  return (
    <div className="min-h-screen flex flex-col bg-bg-primary text-text-primary selection:bg-accent-cyan/20 selection:text-accent-cyan">
      <Navbar />
      <main id="main-content" className="flex-1">
        <Outlet />
      </main>
      <Footer />
      <ProjectModal />
      <Toast />
    </div>
  );
};
