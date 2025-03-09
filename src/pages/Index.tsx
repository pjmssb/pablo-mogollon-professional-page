
import React, { useEffect } from "react";
import PageLayout from "@/layout/PageLayout";
import Hero from "@/components/Hero";
import Experience from "@/components/Experience";
import Skills from "@/components/Skills";
import Contact from "@/components/Contact";

const Index: React.FC = () => {
  useEffect(() => {
    document.title = "Pablo Mogollón | Chief Technology Officer";
  }, []);

  return (
    <PageLayout>
      <Hero />
      <Experience />
      <Skills />
      <Contact />
    </PageLayout>
  );
};

export default Index;
