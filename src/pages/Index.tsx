
import React from "react";
import Hero from "@/components/Hero";
import Experience from "@/components/Experience";
import Skills from "@/components/Skills";
import Projects from "@/components/Projects";
import FractionalCTO from "@/components/FractionalCTO";
import Contact from "@/components/Contact";
import Opinion from "@/components/Opinion";
import PageLayout from "@/layout/PageLayout";

const Index = () => {
  return (
    <PageLayout>
      <Hero />
      <Experience />
      <Skills />
      <Projects />
      <Opinion />
      <FractionalCTO />
      <Contact />
    </PageLayout>
  );
};

export default Index;
