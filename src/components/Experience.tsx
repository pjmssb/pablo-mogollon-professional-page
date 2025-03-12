
import React from "react";
import AppearingComponent from "./AppearingComponent";
import AnimatedText from "./AnimatedText";
import { useLanguage } from "@/context/LanguageContext";

const experiences = [
  {
    title: "Chief Technology Officer",
    company: "Tech Innovations Spain",
    period: "2020 - Present",
    description:
      "Leading the technology strategy and engineering teams across multiple product lines. Responsible for architectural decisions, team growth, and technology innovation.",
  },
  {
    title: "VP of Engineering",
    company: "Digital Solutions Madrid",
    period: "2017 - 2020",
    description:
      "Managed a team of 40+ engineers, implemented agile methodologies, and drove the technical direction for the company's flagship products.",
  },
  {
    title: "Senior Software Architect",
    company: "Barcelona Systems",
    period: "2014 - 2017",
    description:
      "Designed and implemented scalable backend systems serving millions of users. Led architectural reviews and mentored junior developers.",
  },
  {
    title: "Lead Developer",
    company: "Innovation Labs",
    period: "2011 - 2014",
    description:
      "Led development of cutting-edge web applications using modern JavaScript frameworks and cloud-native technologies.",
  },
];

const Experience: React.FC = () => {
  const { t } = useLanguage();
  
  return (
    <section id="experience" className="py-20 bg-secondary/30">
      <div className="container px-4 sm:px-6 lg:px-8 mx-auto">
        <div className="max-w-3xl mx-auto mb-16 text-center">
          <AppearingComponent animation="fade-in-up">
            <span className="inline-block px-3 py-1 text-xs font-medium bg-primary/10 text-primary rounded-full mb-3">
              {t('experience.title')}
            </span>
            <h2 className="text-3xl sm:text-4xl font-display font-bold mb-4">
              {t('experience.sectionTitle')}
            </h2>
            <p className="text-muted-foreground text-lg">
              {t('experience.subtitle')}
            </p>
          </AppearingComponent>
        </div>

        <div className="relative max-w-4xl mx-auto">
          {/* Timeline line */}
          <div className="absolute left-0 md:left-1/2 top-0 bottom-0 w-px bg-border md:-translate-x-px" />

          {/* Experience items */}
          <div className="space-y-12">
            {experiences.map((exp, index) => (
              <AppearingComponent 
                key={index}
                animation="fade-in-up"
                delay={index * 100}
                className="relative"
              >
                <div className={`md:w-1/2 ${index % 2 === 0 ? 'md:pr-12 md:ml-auto' : 'md:pl-12'}`}>
                  <div className="absolute left-0 md:left-1/2 top-0 w-4 h-4 rounded-full bg-primary -translate-x-1.5 md:-translate-x-2" />
                  
                  <div className="bg-white dark:bg-black rounded-xl p-6 border border-border shadow-sm hover:shadow-md transition-shadow">
                    <div className="mb-1 flex justify-between items-center">
                      <h3 className="font-bold text-xl">{exp.title}</h3>
                      <span className="text-xs font-medium bg-secondary px-2 py-1 rounded-full">
                        {exp.period}
                      </span>
                    </div>
                    <p className="text-primary font-medium mb-3">{exp.company}</p>
                    <p className="text-muted-foreground">{exp.description}</p>
                  </div>
                </div>
              </AppearingComponent>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;
