
type Translation = {
  nav: {
    about: string;
    experience: string;
    skills: string;
    contact: string;
  };
  hero: {
    role: string;
    description: string;
    getInTouch: string;
    learnMore: string;
  };
  experience: {
    title: string;
    subtitle: string;
    sectionTitle: string;
  };
  skills: {
    title: string;
    subtitle: string;
    downloadCV: string;
    leadership: {
      title: string;
      description: string;
    };
    technical: {
      title: string;
      description: string;
    };
    product: {
      title: string;
      description: string;
    };
  };
  contact: {
    title: string;
    subtitle: string;
    email: string;
    location: string;
    connect: string;
  };
};

export const translations: Record<string, Translation> = {
  en: {
    nav: {
      about: "About",
      experience: "Experience",
      skills: "Skills",
      contact: "Contact",
    },
    hero: {
      role: "Chief Technology Officer",
      description: "Spanish technology leader with expertise in building innovative solutions and leading engineering teams to success.",
      getInTouch: "Get in Touch",
      learnMore: "Learn More",
    },
    experience: {
      title: "Career Path",
      subtitle: "A timeline of my professional journey and key career milestones.",
      sectionTitle: "Professional Experience",
    },
    skills: {
      title: "Expertise",
      subtitle: "A comprehensive overview of my professional capabilities and technical expertise.",
      downloadCV: "Download CV",
      leadership: {
        title: "Leadership",
        description: "Leading cross-functional teams to deliver exceptional results through collaborative environments, strategic thinking, and continuous improvement. Experienced in mentoring teams, facilitating agile workflows, and aligning technical solutions with business objectives.",
      },
      technical: {
        title: "Technical",
        description: "Architecting scalable and resilient software systems with a focus on cloud-native solutions, microservices, and DevOps practices. Expert in designing efficient data models, API structures, and implementing robust security measures across the technology stack.",
      },
      product: {
        title: "Product",
        description: "Translating business requirements into technical specifications while ensuring product-market fit. Skilled in feature prioritization, roadmap planning, and bridging communication between technical teams and stakeholders to deliver high-quality products that meet user needs.",
      },
    },
    contact: {
      title: "Get in Touch",
      subtitle: "Interested in working together? Feel free to reach out.",
      email: "Email",
      location: "Location",
      connect: "Connect with me",
    },
  },
  es: {
    nav: {
      about: "Sobre mí",
      experience: "Experiencia",
      skills: "Habilidades",
      contact: "Contacto",
    },
    hero: {
      role: "Director de Tecnología",
      description: "Líder tecnológico español con experiencia en la construcción de soluciones innovadoras y en la dirección de equipos de ingeniería hacia el éxito.",
      getInTouch: "Contactar",
      learnMore: "Saber más",
    },
    experience: {
      title: "Trayectoria Profesional",
      subtitle: "Un recorrido por mi carrera profesional y los hitos más importantes.",
      sectionTitle: "Experiencia Profesional",
    },
    skills: {
      title: "Experiencia",
      subtitle: "Una visión completa de mis capacidades profesionales y experiencia técnica.",
      downloadCV: "Descargar CV",
      leadership: {
        title: "Liderazgo",
        description: "Dirección de equipos multifuncionales para lograr resultados excepcionales a través de entornos colaborativos, pensamiento estratégico y mejora continua. Experiencia en mentoría de equipos, facilitación de flujos de trabajo ágiles y alineación de soluciones técnicas con objetivos empresariales.",
      },
      technical: {
        title: "Técnico",
        description: "Arquitectura de sistemas de software escalables y resilientes con enfoque en soluciones nativas en la nube, microservicios y prácticas DevOps. Experto en diseño de modelos de datos eficientes, estructuras API e implementación de medidas de seguridad robustas en toda la pila tecnológica.",
      },
      product: {
        title: "Producto",
        description: "Traducción de requisitos empresariales en especificaciones técnicas garantizando el ajuste producto-mercado. Capacitado en priorización de funcionalidades, planificación de hojas de ruta y comunicación entre equipos técnicos y stakeholders para entregar productos de alta calidad que satisfagan las necesidades de los usuarios.",
      },
    },
    contact: {
      title: "Contacto",
      subtitle: "¿Interesado en trabajar juntos? No dudes en contactarme.",
      email: "Correo",
      location: "Ubicación",
      connect: "Conéctate conmigo",
    },
  },
  pt: {
    nav: {
      about: "Sobre",
      experience: "Experiência",
      skills: "Competências",
      contact: "Contacto",
    },
    hero: {
      role: "Diretor de Tecnologia",
      description: "Líder tecnológico espanhol com experiência na construção de soluções inovadoras e na liderança de equipas de engenharia para o sucesso.",
      getInTouch: "Contactar",
      learnMore: "Saber mais",
    },
    experience: {
      title: "Percurso Profissional",
      subtitle: "Uma linha do tempo da minha jornada profissional e marcos importantes.",
      sectionTitle: "Experiência Profissional",
    },
    skills: {
      title: "Especialização",
      subtitle: "Uma visão abrangente das minhas capacidades profissionais e experiência técnica.",
      downloadCV: "Baixar CV",
      leadership: {
        title: "Liderança",
        description: "Liderança de equipas multifuncionais para entregar resultados excepcionais através de ambientes colaborativos, pensamento estratégico e melhoria contínua. Experiente em mentoria de equipas, facilitação de fluxos de trabalho ágeis e alinhamento de soluções técnicas com objetivos de negócio.",
      },
      technical: {
        title: "Técnico",
        description: "Arquitetura de sistemas de software escaláveis e resilientes com foco em soluções nativas na nuvem, microsserviços e práticas DevOps. Especialista em design de modelos de dados eficientes, estruturas de API e implementação de medidas de segurança robustas em toda a stack tecnológica.",
      },
      product: {
        title: "Produto",
        description: "Tradução de requisitos de negócio em especificações técnicas garantindo o ajuste produto-mercado. Especializado em priorização de funcionalidades, planeamento de roadmap e comunicação entre equipas técnicas e stakeholders para entregar produtos de alta qualidade que atendam às necessidades dos utilizadores.",
      },
    },
    contact: {
      title: "Contacto",
      subtitle: "Interessado em trabalhar junto? Entre em contacto.",
      email: "Email",
      location: "Localização",
      connect: "Conecte-se comigo",
    },
  },
};

export type Language = keyof typeof translations;
