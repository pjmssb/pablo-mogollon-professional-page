
import React from "react";
import ContentCard from "./ContentCard";
import { useLanguage } from "@/context/LanguageContext";
import AppearingComponent from "./AppearingComponent";
import { ExternalLink } from "lucide-react";

const Opinion: React.FC = () => {
  const { t, language } = useLanguage();
  
  // Cast to an array to make TypeScript happy
  const opinionItems = t('opinion.items') as any[];

  const getTypeIcon = (type: string) => {
    switch (type) {
      case "article":
        return "📄";
      case "video":
        return "🎥";
      case "podcast":
        return "🎙️";
      case "book":
        return "📚";
      default:
        return "📌";
    }
  };

  return (
    <section id="opinion" className="py-16">
      <div className="container mx-auto px-4">
        <AppearingComponent>
          <h2 className="text-3xl md:text-4xl font-bold mb-8 text-center">
            {t('opinion.title')}
          </h2>
          <p className="text-lg text-center max-w-3xl mx-auto mb-12">
            {t('opinion.subtitle')}
          </p>
        </AppearingComponent>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {opinionItems.map((item: any, index: number) => (
            <AppearingComponent key={index} delay={index * 0.1}>
              <ContentCard className="h-full flex flex-col">
                <div className="flex items-start">
                  <span className="text-2xl mr-3 mt-1">{getTypeIcon(item.type)}</span>
                  <div className="flex-1">
                    <div className="flex justify-between items-start mb-2">
                      <h3 className="text-xl font-bold">{item.title}</h3>
                      <span className="text-sm text-muted-foreground whitespace-nowrap ml-2">
                        {item.date}
                      </span>
                    </div>
                    <p className="text-muted-foreground mb-3">{item.description}</p>
                    {item.organization && (
                      <p className="text-sm text-primary mb-3">
                        {item.organization}
                      </p>
                    )}
                    <a 
                      href={item.url} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="flex items-center text-primary hover:underline mt-auto"
                    >
                      {t('opinion.readMore')} <ExternalLink className="ml-1 h-4 w-4" />
                    </a>
                  </div>
                </div>
              </ContentCard>
            </AppearingComponent>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Opinion;
