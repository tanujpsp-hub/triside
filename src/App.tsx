import { MotionConfig, motion } from 'motion/react';
import { RouterProvider, useRouter } from './context/RouterContext';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { FloatingQuickConnect } from './components/FloatingQuickConnect';
import { HomePage } from './pages/HomePage';
import { InternshipsPage } from './pages/InternshipsPage';
import { InternshipDetailPage } from './pages/InternshipDetailPage';
import { TrainingAcademyPage } from './pages/TrainingAcademyPage';
import { ProgramsPage } from './pages/ProgramsPage';
import { GalleryPage } from './pages/GalleryPage';
import { TestimonialsPage } from './pages/TestimonialsPage';
import { VerifyCertificatePage } from './pages/VerifyCertificatePage';
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';
import { ApplyPage } from './pages/ApplyPage';

function PageRenderer() {
  const { path } = useRouter();

  const renderRoute = () => {
    if (path === '/' || path === '') {
      return <HomePage />;
    }
    if (path === '/internships') {
      return <InternshipsPage />;
    }
    if (path.startsWith('/internships/')) {
      const slug = path.replace('/internships/', '').split('/')[0];
      return <InternshipDetailPage slug={slug} />;
    }
    if (path === '/training') {
      return <TrainingAcademyPage />;
    }
    if (path === '/programs') {
      return <ProgramsPage />;
    }
    if (path === '/gallery') {
      return <GalleryPage />;
    }
    if (path === '/testimonials') {
      return <TestimonialsPage />;
    }
    if (path === '/verify') {
      return <VerifyCertificatePage />;
    }
    if (path === '/about') {
      return <AboutPage />;
    }
    if (path === '/contact') {
      return <ContactPage />;
    }
    if (path === '/apply') {
      return <ApplyPage />;
    }
    return <HomePage />;
  };

  return (
    <motion.main
      key={path}
      initial={{ opacity: 0, y: 6 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
      className="flex-1"
    >
      {renderRoute()}
    </motion.main>
  );
}

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <RouterProvider>
        <div className="min-h-screen flex flex-col bg-white text-navy-900">
          <Navbar />
          <PageRenderer />
          <Footer />
          <FloatingQuickConnect />
        </div>
      </RouterProvider>
    </MotionConfig>
  );
}
