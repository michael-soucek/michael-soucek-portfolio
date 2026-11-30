import React from 'react';
import TopNav from '../components/TopNav';
import HeroSection from '../components/HeroSection';
import AtAGlanceSection from '../components/AtAGlanceSection';
import ExperienceSection from '../components/ExperienceSection';
import ProjectsSection from '../components/ProjectsSection';
import FeaturedBuild from '../components/FeaturedBuild';
import SkillsSection from '../components/SkillsSection';
import ContactSection from '../components/ContactSection';
import Footer from '../components/Footer';

const Home: React.FC = () => (
  <>
    <a href="#main" className="skip-link">Skip to content</a>
    <TopNav />
    <main id="main">
      <HeroSection />
      <AtAGlanceSection />
      <ExperienceSection />
      <ProjectsSection />
      <FeaturedBuild />
      <SkillsSection />
      <ContactSection />
    </main>
    <Footer />
  </>
);

export default Home;
