
import React from "react";
import AppearingComponent from "./AppearingComponent";
import { CheckCircle2 } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

const FractionalCTO: React.FC = () => {
  const { t } = useLanguage();

  const benefits = [
    {
      key: 'fcto.benefits.expertise',
    },
    {
      key: 'fcto.benefits.scalable',
    },
    {
      key: 'fcto.benefits.choices',
    },
    {
      key: 'fcto.benefits.transformation',
    },
    {
      key: 'fcto.benefits.strategy',
    },
    {
      key: 'fcto.benefits.leadership',
    },
  ];

  return (
    <section id="fcto" className="py-20">
      <div className="container px-4 sm:px-6 lg:px-8 mx-auto">
        <div className="max-w-3xl mx-auto mb-16 text-center">
          <AppearingComponent animation="fade-in-up">
            <span className="inline-block px-3 py-1 text-xs font-medium bg-primary/10 text-primary rounded-full mb-3">
              fCTO
            </span>
            <h2 className="text-3xl sm:text-4xl font-display font-bold mb-4">
              {t('fcto.title')}
            </h2>
            <p className="text-muted-foreground text-lg mb-10">
              {t('fcto.description')}
            </p>
          </AppearingComponent>
        </div>

        <AppearingComponent 
          animation="fade-in-up" 
          delay={200}
          className="mb-16"
        >
          <div className="bg-white/80 dark:bg-black/80 backdrop-blur-sm rounded-xl p-8 border border-border shadow-md">
            <h3 className="text-2xl font-bold mb-4 text-center">{t('fcto.what.title')}</h3>
            <p className="text-muted-foreground">{t('fcto.what.description')}</p>
            
            <div className="mt-8 flex justify-center">
              <img 
                src="/fcto-roles.png" 
                alt={t('fcto.image.alt')} 
                className="max-w-full h-auto rounded-lg shadow-md border border-border" 
              />
            </div>
          </div>
        </AppearingComponent>

        <AppearingComponent animation="fade-in-up" delay={300}>
          <div className="bg-white/80 dark:bg-black/80 backdrop-blur-sm rounded-xl p-8 border border-border shadow-md">
            <h3 className="text-2xl font-bold mb-6 text-center">{t('fcto.why.title')}</h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {benefits.map((benefit, index) => (
                <div 
                  key={index} 
                  className="flex items-start space-x-3 p-4 rounded-lg hover:bg-primary/5 transition-colors"
                >
                  <CheckCircle2 className="h-6 w-6 text-primary flex-shrink-0 mt-1" />
                  <p className="text-muted-foreground">{t(benefit.key)}</p>
                </div>
              ))}
            </div>
          </div>
        </AppearingComponent>
      </div>
    </section>
  );
};

export default FractionalCTO;
