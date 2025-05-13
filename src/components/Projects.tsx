import React from "react";
import { useLanguage } from "@/context/LanguageContext";
import AppearingComponent from "./AppearingComponent";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import BlurImage from "./BlurImage";
import { Github } from "lucide-react";

type ProjectCardProps = {
  title: string;
  description: string;
  imageSrc: string;
  delay?: number;
  githubUrl?: string;
};

const ProjectCard: React.FC<ProjectCardProps> = ({ title, description, imageSrc, delay = 0, githubUrl }) => {
  return (
    <AppearingComponent animation="fade-in-up" delay={delay}>
      <Card className="overflow-hidden h-full hover:shadow-lg transition-shadow border-border">
        <div className="h-32 overflow-hidden">
          <BlurImage 
            src={imageSrc} 
            alt={title}
            className="w-full h-32 object-cover"
          />
        </div>
        <CardHeader className="p-4">
          <CardTitle className="text-lg flex items-center justify-between">
            {title}
            {githubUrl && (
              <a
                href={githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-secondary hover:bg-primary hover:text-white transition-colors"
                aria-label="View on GitHub"
              >
                <Github className="w-5 h-5" />
              </a>
            )}
          </CardTitle>
          <CardDescription className="line-clamp-2">{description}</CardDescription>
        </CardHeader>
      </Card>
    </AppearingComponent>
  );
};

const Projects: React.FC = () => {
  const { t } = useLanguage();
  
  const placeholderProjects = [
    {
      title: t('projects.placeholder1.title'),
      description: t('projects.placeholder1.description'),
      imageSrc: "/project_images/smartvoting2.png"
    },
    {
      title: t('projects.placeholder2.title'),
      description: t('projects.placeholder2.description'),
      imageSrc: "/project_images/fcto.jpg"
    },
    {
      title: t('projects.placeholder3.title'),
      description: t('projects.placeholder3.description'),
      imageSrc: "/project_images/miasmoda.jpg"
    },
    {
      title: t('projects.placeholder4.title'),
      description: t('projects.placeholder4.description'),
      imageSrc: "/project_images/smartvoting1.jpg"
    },
    {
      title: t('projects.automaticCatalog.title'),
      description: t('projects.automaticCatalog.description'),
      imageSrc: "/project_images/Catalogo_Automatico.jpg",
      githubUrl: "https://github.com/pjmssb/MiasModa_Catalogo/"
    }
  ];
  
  return (
    <section id="projects" className="py-20">
      <div className="container px-4 sm:px-6 lg:px-8 mx-auto">
        <div className="max-w-3xl mx-auto mb-16 text-center">
          <AppearingComponent animation="fade-in-up">
            <span className="inline-block px-3 py-1 text-xs font-medium bg-primary/10 text-primary rounded-full mb-3">
              {t('projects.badge')}
            </span>
            <h2 className="text-3xl sm:text-4xl font-display font-bold mb-4">
              {t('projects.title')}
            </h2>
            <p className="text-muted-foreground text-lg">
              {t('projects.description')}
            </p>
          </AppearingComponent>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {placeholderProjects.map((project, index) => (
            <ProjectCard
              key={index}
              title={project.title}
              description={project.description}
              imageSrc={project.imageSrc}
              githubUrl={project.githubUrl}
              delay={index * 100}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
