
import React from "react";
import ContentCard from "./ContentCard";
import { useLanguage } from "@/context/LanguageContext";
import AppearingComponent from "./AppearingComponent";
import { ExternalLink } from "lucide-react";

type OpinionItem = {
  title: string;
  description: string;
  link: string;
  type: "article" | "video" | "podcast" | "book";
  date: string;
};

const Opinion: React.FC = () => {
  const { t, language } = useLanguage();
  
  const opinionItems: OpinionItem[] = [
    {
      title: "The Future of Tech Leadership",
      description: "My thoughts on how technical leadership is evolving in the age of AI and remote work.",
      link: "https://example.com/future-tech-leadership",
      type: "article",
      date: "2023-06-15",
    },
    {
      title: "Why MVP Should Mean Minimal Viable Process",
      description: "How lean methodologies can be applied to team processes, not just products.",
      link: "https://example.com/minimal-viable-process",
      type: "article",
      date: "2023-04-22",
    },
    {
      title: "Technical Debt: The Silent Project Killer",
      description: "Understanding when to take on technical debt and when to pay it back.",
      link: "https://example.com/technical-debt",
      type: "video",
      date: "2023-03-10",
    },
    {
      title: "The CTO's Guide to Building Remote Teams",
      description: "Strategies I've used to build effective remote engineering teams across time zones.",
      link: "https://example.com/remote-teams-guide",
      type: "podcast",
      date: "2023-02-05",
    },
    {
      title: "Breaking Down Microservices Myths",
      description: "When microservices make sense and when they're adding unnecessary complexity.",
      link: "https://example.com/microservices-myths",
      type: "article",
      date: "2022-11-18",
    },
    {
      title: "The Psychology of Developer Productivity",
      description: "What actually makes developers productive? It's not what most managers think.",
      link: "https://example.com/developer-productivity",
      type: "video",
      date: "2022-09-30",
    }
  ];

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

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return new Intl.DateTimeFormat(language === 'en' ? 'en-US' : 'es-ES', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    }).format(date);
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
          {opinionItems.map((item, index) => (
            <AppearingComponent key={index} delay={index * 0.1}>
              <ContentCard className="h-full flex flex-col">
                <div className="flex items-start">
                  <span className="text-2xl mr-3 mt-1">{getTypeIcon(item.type)}</span>
                  <div className="flex-1">
                    <div className="flex justify-between items-start mb-2">
                      <h3 className="text-xl font-bold">{item.title}</h3>
                      <span className="text-sm text-muted-foreground whitespace-nowrap ml-2">
                        {formatDate(item.date)}
                      </span>
                    </div>
                    <p className="text-muted-foreground mb-4">{item.description}</p>
                    <a 
                      href={item.link} 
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
