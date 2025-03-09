
import React from "react";
import AnimatedText from "./AnimatedText";
import AppearingComponent from "./AppearingComponent";
import BlurImage from "./BlurImage";

const Hero: React.FC = () => {
  return (
    <section className="relative min-h-screen flex items-center pt-24 pb-12 overflow-hidden">
      {/* Background elements */}
      <div className="absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute top-1/4 -right-32 w-96 h-96 bg-primary/10 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 -left-32 w-96 h-96 bg-primary/10 rounded-full blur-3xl" />
      </div>

      <div className="container px-4 sm:px-6 lg:px-8 mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-8 items-center">
          <div className="space-y-6 text-center lg:text-left">
            <AppearingComponent animation="fade-in-up" delay={100}>
              <span className="inline-block px-3 py-1 text-xs font-medium bg-primary/10 text-primary rounded-full mb-2">
                Chief Technology Officer
              </span>
            </AppearingComponent>
            
            <AppearingComponent animation="fade-in-up" delay={200}>
              <h1 className="text-4xl sm:text-5xl md:text-6xl font-display font-bold tracking-tight leading-tight">
                Pablo <span className="text-primary">Mogollón</span>
              </h1>
            </AppearingComponent>
            
            <AppearingComponent animation="fade-in-up" delay={300}>
              <p className="text-lg sm:text-xl text-muted-foreground max-w-2xl mx-auto lg:mx-0">
                Spanish technology leader with expertise in building innovative solutions
                and leading engineering teams to success.
              </p>
            </AppearingComponent>
            
            <AppearingComponent animation="fade-in-up" delay={400}>
              <div className="flex flex-wrap gap-4 justify-center lg:justify-start">
                <a
                  href="#contact"
                  className="inline-flex items-center justify-center h-11 px-6 py-3 rounded-full bg-primary text-white font-medium shadow-sm hover:bg-primary/90 transition-colors"
                >
                  Get in Touch
                </a>
                <a
                  href="#about"
                  className="inline-flex items-center justify-center h-11 px-6 py-3 rounded-full bg-secondary text-secondary-foreground font-medium hover:bg-secondary/80 transition-colors"
                >
                  Learn More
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
              <BlurImage
                src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=1974&auto=format&fit=crop"
                alt="Pablo Mogollón"
                className="w-full h-full object-cover"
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
