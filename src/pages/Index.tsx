
import React, { useEffect } from "react";
import PageLayout from "@/layout/PageLayout";
import Hero from "@/components/Hero";
import Experience from "@/components/Experience";
import Skills from "@/components/Skills";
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
        <ContentCard className="mb-12">
          <Hero />
        </ContentCard>
        
        <ContentCard className="mb-12">
          <Experience />
        </ContentCard>
        
        <ContentCard className="mb-12">
          <Skills />
        </ContentCard>
        
        <ContentCard className="mb-12">
          <FractionalCTO />
        </ContentCard>
        
        <ContentCard className="mb-12">
          <Contact />
        </ContentCard>
      </div>
    </PageLayout>
  );
};

export default Index;
