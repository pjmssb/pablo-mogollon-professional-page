
import React from "react";
import AppearingComponent from "./AppearingComponent";
import { Button } from "./ui/button";
import { Download } from "lucide-react";

const skillCategories = [
  {
    title: "Leadership",
    description: "Leading cross-functional teams to deliver exceptional results through collaborative environments, strategic thinking, and continuous improvement. Experienced in mentoring teams, facilitating agile workflows, and aligning technical solutions with business objectives."
  },
  {
    title: "Technical",
    description: "Architecting scalable and resilient software systems with a focus on cloud-native solutions, microservices, and DevOps practices. Expert in designing efficient data models, API structures, and implementing robust security measures across the technology stack."
  },
  {
    title: "Product",
    description: "Translating business requirements into technical specifications while ensuring product-market fit. Skilled in feature prioritization, roadmap planning, and bridging communication between technical teams and stakeholders to deliver high-quality products that meet user needs."
  },
];

const Skills: React.FC = () => {
  return (
    <section id="skills" className="py-20">
      <div className="container px-4 sm:px-6 lg:px-8 mx-auto">
        <div className="max-w-3xl mx-auto mb-16 text-center">
          <AppearingComponent animation="fade-in-up">
            <span className="inline-block px-3 py-1 text-xs font-medium bg-primary/10 text-primary rounded-full mb-3">
              Expertise
            </span>
            <h2 className="text-3xl sm:text-4xl font-display font-bold mb-4">
              Skills & Competencies
            </h2>
            <p className="text-muted-foreground text-lg mb-6">
              A comprehensive overview of my professional capabilities and technical expertise.
            </p>
            <Button variant="outline" className="group">
              <Download className="mr-2 h-4 w-4 group-hover:animate-bounce" />
              <a href="/resume.pdf" download className="inline-flex items-center">
                Download CV
              </a>
            </Button>
          </AppearingComponent>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {skillCategories.map((category, catIndex) => (
            <AppearingComponent 
              key={catIndex}
              animation="fade-in-up"
              delay={catIndex * 100}
              className="h-full"
            >
              <div className="h-full bg-white/80 dark:bg-black/80 backdrop-blur-sm rounded-xl p-6 border border-border shadow-sm hover:shadow-md transition-shadow">
                <h3 className="text-xl font-bold mb-4">{category.title}</h3>
                <p className="text-muted-foreground">{category.description}</p>
              </div>
            </AppearingComponent>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
