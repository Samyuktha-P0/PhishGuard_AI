import React, { useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import AboutSection from '../components/AboutSection';
import FeaturesSection from '../components/FeaturesSection';
import HeroSection from '../components/HeroSection';
import HowItWorksSection from '../components/HowItWorksSection';
import StatisticsSection from '../components/StatisticsSection';

export default function HomePage({ onNavigateSection }) {
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const targetId = location.state?.scrollTo;
    if (targetId) {
      const timer = setTimeout(() => {
        onNavigateSection(targetId);
        navigate(location.pathname, { replace: true, state: null });
      }, 60);
      return () => clearTimeout(timer);
    }
  }, [location.pathname, location.state, navigate, onNavigateSection]);

  return (
    <>
      <HeroSection />
      <FeaturesSection />
      <HowItWorksSection />
      <StatisticsSection />
      <AboutSection onNavigateSection={onNavigateSection} />
    </>
  );
}
