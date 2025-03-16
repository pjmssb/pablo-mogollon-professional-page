
import React from "react";
import AppearingComponent from "./AppearingComponent";
import { Button } from "./ui/button";
import { Download } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

const experiences = [
  {
    title: "Chief Technology Officer",
    company: "Smart Voting",
    period: "2022 - Present",
    description:
      "Led technical team development, platform lifecycle, and AWS architecture design serving 35,000+ voters with 100% system availability."
  },
  {
    title: "Software Development Team Lead",
    company: "Vacasa",
    period: "2021 - 2022",
    description:
      "Led remote team, designed APIs, reduced reservation errors from 18% to <1%, migrated monolith to microservices."
  },
  {
    title: "Advanced Analytics Head",
    company: "Option | Expertos en aceleración digital y ecosistemas",
    period: "2019 - 2021",
    description:
      "Led data engineering teams, Machine Learning projects, talent acquisition, and BI initiatives."
  },
  {
    title: "Manager of Software Development - Legacy Systems",
    company: "TransUnion",
    period: "2018 - 2018",
    description:
      "Restructured team with agile practices, resolved backlogged requirements, eliminated legal non-compliance risks."
  },
  {
    title: "Regional IT Plan Manager - LATAM",
    company: "TransUnion",
    period: "2017 - 2018",
    description:
      "Defined technology roadmap, managed regional projects, implemented SAFe methodology across Latin America business units."
  },
  {
    title: "IT & Operations Manager",
    company: "TransUnion",
    period: "2013 - 2016",
    description:
      "Achieved 99.998% uptime, reduced response times below 1 second, launched new credit risk products."
  },
  {
    title: "Project Manager & Software Development Area Leader",
    company: "TransUnion",
    period: "2011 - 2013",
    description:
      "Coordinated platform migration, achieved 99.99% availability, reduced response time by 65%."
  },
  {
    title: "Manager of Regional Systems Tech. & Dev.",
    company: "TransUnion",
    period: "2007 - 2011",
    description:
      "Led high-availability platform, launched regional data center, migrated legacy systems with 99.9% uptime."
  },
  {
    title: "Information Technology Manager",
    company: "TransUnion",
    period: "2006 - 2007",
    description:
      "Led development teams, stabilized platform achieving 99.5% uptime."
  }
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
            <Button variant="outline" className="group">
              <Download className="mr-2 h-4 w-4 group-hover:animate-bounce" />
              <a href="/public/CV(en)PabloMogollon.pdf" download className="inline-flex items-center">
                {t('skills.downloadCV')}
              </a>
            </Button>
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
