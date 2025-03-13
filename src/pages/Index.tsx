
import React, { useEffect } from "react";
import PageLayout from "@/layout/PageLayout";
import Hero from "@/components/Hero";
import Experience from "@/components/Experience";
import Skills from "@/components/Skills";
import Projects from "@/components/Projects";
import Contact from "@/components/Contact";
import ContentCard from "@/components/ContentCard";
import FractionalCTO from "@/components/FractionalCTO";

const Index: React.FC = () => {
  useEffect(() => {
    document.title = "Pablo Mogollón | Fractional Chief Technology Officer";
  }, []);

  return (
    <PageLayout>
      <div className="container mx-auto px-4 py-8">
        <ContentCard className="mb-12" id="about">
          <Hero />
        </ContentCard>
        
        <ContentCard className="mb-12" id="experience">
          <Experience />
        </ContentCard>
        
        <ContentCard className="mb-12" id="skills">
          <Skills />
        </ContentCard>
        
        <ContentCard className="mb-12" id="projects">
          <Projects />
        </ContentCard>
        
        <ContentCard className="mb-12" id="fcto">
          <FractionalCTO />
        </ContentCard>
        
        <ContentCard className="mb-12" id="contact">
          <Contact />
        </ContentCard>
      </div>
    </PageLayout>
  );
};

export default Index;
