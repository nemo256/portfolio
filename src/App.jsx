/* App.jsx */
import { MotionConfig } from 'framer-motion';

import { ThemeProvider } from './components/ThemeContext.jsx';
import ParticleBackground from './components/ParticleBackground.jsx';
import TopNav from './components/TopNav.jsx';
import ScrollBar from './components/ScrollBar.jsx';
import HeroSection from './components/HeroSection.jsx';
import AboutSection from './components/AboutSection.jsx';
import CertificateSection from './components/CertificateSection.jsx';
import ProjectsSection from './components/ProjectsSection.jsx';
import ExperienceSection from './components/ExperienceSection.jsx';
import SkillsSection from './components/SkillsSection.jsx';
import GetInTouch from './components/GetInTouch.jsx';
import Footer from './components/Footer.jsx';

import './styles/app.css';

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <ThemeProvider>
        <div className="app">
          <a href="#main-content" className="skip-link">
            Skip to main content
          </a>
          <ParticleBackground />
          <ScrollBar />
          <TopNav />
          <main id="main-content" className="main-scroll" tabIndex={-1}>
            <section id="home" aria-labelledby="home-heading">
              <HeroSection />
            </section>
            <section id="about" aria-labelledby="about-heading">
              <AboutSection />
            </section>
            <section id="certificate" aria-labelledby="certificates-heading">
              <CertificateSection />
            </section>
            <section id="projects" aria-labelledby="projects-heading">
              <ProjectsSection />
            </section>
            <section id="experience" aria-labelledby="experience-heading">
              <ExperienceSection />
            </section>
            <section id="skills" aria-labelledby="skills-heading">
              <SkillsSection />
            </section>
            <section id="contact" aria-labelledby="contact-heading">
              <GetInTouch />
            </section>
          </main>
          <Footer />
        </div>
      </ThemeProvider>
    </MotionConfig>
  );
}
