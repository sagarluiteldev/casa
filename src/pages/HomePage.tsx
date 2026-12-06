import React from 'react';
import { HeroSection } from '../components/sections/HeroSection';
import { ShowreelSection } from '../components/sections/ShowreelSection';
import { AboutSection } from '../components/sections/AboutSection';
import { SelectedWorkSection } from '../components/sections/SelectedWorkSection';
import { RecentClientsSection } from '../components/sections/RecentClientsSection';
import { ProcessSection } from '../components/sections/ProcessSection';
import { ServicesSection } from '../components/sections/ServicesSection';
import { StoriesSection } from '../components/sections/StoriesSection';
import { JournalSection } from '../components/sections/JournalSection';
import { BriefCTASection } from '../components/sections/BriefCTASection';

export const HomePage: React.FC = () => {
  return (
    <>
      <HeroSection />
      <ShowreelSection />
      <AboutSection />
      <SelectedWorkSection />
      <RecentClientsSection />
      <ProcessSection />
      <ServicesSection />
      <StoriesSection />
      <JournalSection />
      <BriefCTASection />
    </>
  );
};
