
import React from "react";
import ContentCard from "./ContentCard";
import { useLanguage } from "@/context/LanguageContext";
import AppearingComponent from "./AppearingComponent";
import { ExternalLink } from "lucide-react";

type OpinionItem = {
  type: "article" | "video" | "podcast" | "book";
  title: string;
  description: string;
  date: string;
  url: string;
  organization?: string;
};

const Opinion: React.FC = () => {
  const { t, language } = useLanguage();
  
  const opinionItems: OpinionItem[] = [
    {
      type: "video",
      title: "Videoconferencia - Blockchain, ¿Qué es realmente?",
      description: "Charla de iniciación a los mecanismos y usos básicos de blockchain para la Fundación Cultural El Cinco a las Cinco",
      date: "Febrero 2025",
      organization: "Fundación Cultural El Cinco a las Cinco",
      url: "https://youtu.be/gMAscxkMBPc"
    },
    {
      type: "article",
      title: "Siguiendo la pista de Satoshi Nakamoto",
      description: "Comentario sobre los efectos prácticos de la transparencia, la anonimicidad e inmutabilidad de la red Ethereum",
      date: "Febrero, 2025",
      url: "https://www.linkedin.com/pulse/siguiendo-la-pista-de-satoshi-nakamoto-pablo-mogollon-x7ctf/"
    },
    {
      type: "article",
      title: "Blockchain: ¿Transparente o Anónima?",
      description: "Explicación de la aparente contradicción entre las características de anonimicidad y transparencia en Blockchain",
      date: "Febrero, 2025",
      url: "https://www.linkedin.com/pulse/blockchain-transparente-o-an%25C3%25B3nima-pablo-mogollon-vblaf/"
    },
    {
      type: "article",
      title: "Finanzas y Blockchain: Guía Simple de TradFi, CeFi y DeFi",
      description: "Pequeña introducción para entender algunas características diferenciadoras entre las nuevas modalidades de servicios financieros basados en blockchain",
      date: "Enero, 2025",
      url: "https://www.linkedin.com/feed/update/urn:li:ugcPost:7290415125570752512/"
    },
    {
      type: "article",
      title: "Blockchain: La paradoja de la seguridad",
      description: "¿Cómo es posible que se ofrezca blockchain como un repositorio de datos ultra-seguro y sin embargo todas las semanas encontramos noticias de servicios basados en blockchain hackeados?",
      date: "Enero, 2025",
      url: "#"
    },
    {
      type: "video",
      title: "Conferencia - Blockchain en entornos empresariales",
      description: "Videoconferencia en español para el Segundo Congreso Internacional de Ingeniería de la Universidad Libre Seccional Cúcuta",
      date: "Noviembre, 2023",
      organization: "Universidad Libre Seccional Cúcuta",
      url: "https://youtu.be/NKUD5Dmxws8"
    },
    {
      type: "article",
      title: "Classical Reads on Software Development Management",
      description: "Comentario sobre diversos libros clásicos sobre Desarrollo de Software y Liderazgo de Tecnología",
      date: "Febrero, 2023",
      url: "#"
    },
    {
      type: "article",
      title: "Coronavirus, data & responsibility",
      description: "Revisión de diversos casos de mala interpretación estadística de datos sobre COVID-19 en los medios, sus potenciales impactos y alternativas para interpretarlos",
      date: "Marzo, 2020",
      url: "#"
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
