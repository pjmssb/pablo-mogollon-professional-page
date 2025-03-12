
import React from "react";
import AppearingComponent from "./AppearingComponent";
import { Button } from "./ui/button";
import { Download } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

const Skills: React.FC = () => {
  const { t } = useLanguage();

  const skillCategories = [
    {
      titleKey: 'skills.leadership.title',
      descriptionKey: 'skills.leadership.description'
    },
    {
      titleKey: 'skills.technical.title',
      descriptionKey: 'skills.technical.description'
    },
    {
      titleKey: 'skills.product.title',
      descriptionKey: 'skills.product.description'
    },
  ];

  return (
    <section id="skills" className="py-20">
      <div className="container px-4 sm:px-6 lg:px-8 mx-auto">
        <div className="max-w-3xl mx-auto mb-16 text-center">
          <AppearingComponent animation="fade-in-up">
            <span className="inline-block px-3 py-1 text-xs font-medium bg-primary/10 text-primary rounded-full mb-3">
              {t('skills.title')}
            </span>
            <h2 className="text-3xl sm:text-4xl font-display font-bold mb-4">
              {t('skills.title')}
            </h2>
            <p className="text-muted-foreground text-lg mb-6">
              {t('skills.subtitle')}
            </p>
            <Button variant="outline" className="group">
              <Download className="mr-2 h-4 w-4 group-hover:animate-bounce" />
              <a href="/resume.pdf" download className="inline-flex items-center">
                {t('skills.downloadCV')}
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
                <h3 className="text-xl font-bold mb-4">{t(category.titleKey)}</h3>
                <p className="text-muted-foreground">{t(category.descriptionKey)}</p>
              </div>
            </AppearingComponent>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
