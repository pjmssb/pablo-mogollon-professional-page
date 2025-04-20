
import React from "react";
import AnimatedText from "./AnimatedText";
import AppearingComponent from "./AppearingComponent";
import RandomProfilePicture from "./RandomProfilePicture";
import { useLanguage } from "@/context/LanguageContext";

const Hero: React.FC = () => {
  const { t } = useLanguage();
  
  return (
    <section id="hero" className="relative min-h-screen flex items-center pt-24 pb-12 overflow-hidden">
      {/* Background elements */}
      <div className="absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute top-1/4 -right-32 w-96 h-96 bg-primary/10 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 -left-32 w-96 h-96 bg-primary/10 rounded-full blur-3xl" />
      </div>

      <div className="container px-4 sm:px-6 lg:px-8 mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-8 items-center">
          <div className="space-y-6 text-center lg:text-left relative p-6 rounded-xl bg-background/85 backdrop-blur-sm shadow-sm">
            <AppearingComponent animation="fade-in-up" delay={100}>
              <span className="inline-block px-3 py-1 text-xs font-medium bg-primary/10 text-primary rounded-full mb-2">
                {t('hero.role')}
              </span>
            </AppearingComponent>
            
            <AppearingComponent animation="fade-in-up" delay={200}>
              <h1 className="text-4xl sm:text-5xl md:text-6xl font-display font-bold tracking-tight leading-tight text-foreground">
                Pablo <span className="text-primary">Mogollón</span>
              </h1>
            </AppearingComponent>
            
            <AppearingComponent animation="fade-in-up" delay={300}>
              <p className="text-lg sm:text-xl text-foreground/90 max-w-2xl mx-auto lg:mx-0">
                {t('hero.description')}
              </p>
            </AppearingComponent>
            
            <AppearingComponent animation="fade-in-up" delay={400}>
              <div className="flex flex-wrap gap-4 justify-center lg:justify-start">
                <a
                  href="#contact"
                  className="inline-flex items-center justify-center h-11 px-6 py-3 rounded-full bg-primary text-white font-medium shadow-sm hover:bg-primary/90 transition-colors"
                >
                  {t('hero.getInTouch')}
                </a>
                <a
                  href="#experience"
                  className="inline-flex items-center justify-center h-11 px-6 py-3 rounded-full bg-secondary text-secondary-foreground font-medium hover:bg-secondary/80 transition-colors"
                >
                  {t('hero.learnMore')}
                </a>
              </div>
            </AppearingComponent>
          </div>
          
          <AppearingComponent 
            animation="scale-in" 
            delay={500}
            className="relative flex justify-center lg:justify-end"
          >
            <div className="relative w-64 h-64 sm:w-80 sm:h-80 rounded-2xl overflow-hidden border border-border shadow-lg">
              <RandomProfilePicture 
                alt="Pablo Mogollón"
                interval={7000} // Change image every 7 seconds
              />
            </div>
            <div className="absolute -bottom-6 -right-6 w-64 h-64 sm:w-80 sm:h-80 border border-primary/20 rounded-2xl" />
          </AppearingComponent>
        </div>
      </div>
    </section>
  );
};

export default Hero;
