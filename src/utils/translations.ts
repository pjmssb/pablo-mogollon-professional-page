type Translation = {
  nav: {
    about: string;
    experience: string;
    skills: string;
    contact: string;
    fcto: string;
    projects: string;
    opinion: string;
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
  projects: {
    badge: string;
    title: string;
    description: string;
    placeholder1: {
      title: string;
      description: string;
    };
    placeholder2: {
      title: string;
      description: string;
    };
    placeholder3: {
      title: string;
      description: string;
    };
    placeholder4: {
      title: string;
      description: string;
    };
    automaticCatalog?: {
      title: string;
      description: string;
      image: string;
    };
  };
  fcto: {
    title: string;
    description: string;
    what: {
      title: string;
      description: string;
    };
    why: {
      title: string;
    };
    image: {
      alt: string;
    };
    benefits: {
      expertise: string;
      scalable: string;
      choices: string;
      transformation: string;
      strategy: string;
      leadership: string;
    };
  };
  contact: {
    title: string;
    subtitle: string;
    email: string;
    location: string;
    connect: string;
  };
  animations: {
    maze: string;
    attractingSpheres: string;
    gravitySphere: string;
    gameOfLife?: string;
  };
  opinion: {
    title: string;
    subtitle: string;
    readMore: string;
    items: Array<{
      type: string;
      title: string;
      description: string;
      date: string;
      organization?: string;
      url: string;
    }>;
  };
};

export type Translations = Record<string, Translation>;

export const translations: Translations = {
  en: {
    nav: {
      about: "About",
      experience: "Experience",
      skills: "Skills",
      contact: "Contact",
      fcto: "fCTO",
      projects: "Projects",
      opinion: "Opinion",
    },
    hero: {
      role: "Fractional Chief Technology Officer -fCTO",
      description: "Technology leader with 18+ years of international experience managing distributed teams. Expert in cloud architecture, project management, software development, and data analytics. Bilingual professional who combines strategic vision with technical expertise to drive digital transformation and build high-performing teams for startups and enterprises.",
      getInTouch: "Get in Touch",
      learnMore: "Learn More",
    },
    experience: {
      title: "Career Path",
      subtitle: "A timeline of my professional journey and key career milestones.",
      sectionTitle: "Professional Experience",
    },
    skills: {
      title: "Skills",
      subtitle: "I can help you build your technical team with the best combination of internal and external talent so that you have a strong technical team to ensure a solid technological foundation for your ideas and operation. In addition, I train them in the latest technologies and design the organizational structure that will enable long-term growth.",
      leadership: {
        title: "Team Leadership",
        description: "Leading cross-functional teams to deliver exceptional results through collaborative environments, strategic thinking, and continuous improvement. Experienced in mentoring teams, facilitating agile workflows, and aligning technical solutions with business objectives.",
      },
      technical: {
        title: "Technical Decisions",
        description: "I'll design a scalable and resilient software systems architecture, adapted to the reality of your organization and the needs of your business activity.  We always integrate efficient data models, state-of-the-art technologies, and robust security measures throughout the technology stack to ensure the robustness of your systems.",
      },
      product: {
        title: "Digital Product Design",
        description: "I'll work with you to analyze your business and your customers, translate your business needs into technical specifications, and design the digital products that solve your business problems. I will manage the implementation project to prioritize features, plan roadmaps, and communicate between technical teams and stakeholders to deliver the highest quality products that meet user needs.",
      },
    },
    projects: {
      badge: "Portfolio",
      title: "Projects",
      description: "Here I'll be adding links to experiments and proof of concept projects I work to understand technologies and their implementation.",
      placeholder1: {
        title: "SmartVoting 2.0",
        description: "New version of the digital democracy platform supporting bigger voting processes, new business lines, and international expansion. Main Technologies: AWS DynamoDB, Lambda Functions.",
      },
      placeholder2: {
        title: "Professional Website",
        description: "This website developed with AI tools like Lovable and MS Copilot. Main technologies: LLMs, Vite, node.js",
      },
      placeholder3: {
        title: "MiasModa new functionality",
        description: "New theme for fashion on-line store MiasModa.cl and integration of commercial apps and ad-hoc developed software. Main Technologies: LLMs, no-code tool n8n, Shopify, Instagram",
      },
      placeholder4: {
        title: "SmartVoting 1.0",
        description: "First version of a digital democracy platform for Chilean market. Main technologies: AWS RDS, EC2, API Gateway",
      },
      automaticCatalog: {
        title: "Mias Moda - Automatic Fashion Catalog generation",
        description: "A small and efficient process to download all the product variant pictures from the Mias Moda online store and create the catalog cards they share with customers. Before it was hours of designer time, now it takes less than a minute.",
        image: "/project_images/Catalogo_Automatico.jpg",
      },
    },
    fcto: {
      title: "Tailor-made technology leadership",
      description: "In today's digital world, technology is a critical component to the success of any business. However, for emerging start-ups and SMEs, hiring a full-time Chief Technology Officer (CTO) can be a significant financial challenge. This is where the Fractional CTO concept comes in.",
      what: {
        title: "What exactly is a Fractional CTO?",
        description: "A Fractional CTO (Fractional Chief Technology Officer) is an experienced technology professional who offers their services and expertise on a part-time basis, depending on the specific needs of your business. They act as a strategic partner, providing technology leadership without the financial commitment of a full-time employee.",
      },
      why: {
        title: "Why does your startup or SMB need a Fractional CTO?",
      },
      image: {
        alt: "Roles and Benefits of a Fractional CTO.",
      },
      benefits: {
        expertise: "Executive level expertise at an affordable cost: Gain access to a professional with years of technology leadership experience without the cost of a full-time executive salary, reducing your costs by up to 70%.",
        scalable: "Scalable to your needs: Customise hours and services to meet your specific business needs. More commitment during critical projects, less when operations are stable.",
        choices: "Make the right technology choices: Avoid costly mistakes in technology and vendor selection. A Fractional CTO will help you choose the solutions that truly align with your goals.",
        transformation: "Accelerate your digital transformation: Implement new technologies and digital processes with expert guidance, reducing time to adoption and minimising disruption.",
        strategy: "Business-aligned technology strategy: Develop a technology roadmap that meets your business goals and fits your budget, prioritising investments for the greatest impact.",
        leadership: "Technical Team Building and Leadership: Get help hiring, training and managing your internal technical team, laying the foundation for sustainable growth.",
      },
    },
    contact: {
      title: "Get in Touch",
      subtitle: "Interested in working together? Feel free to reach out.",
      email: "Email",
      location: "Location",
      connect: "Connect with me",
    },
    animations: {
      maze: "Maze Pattern",
      attractingSpheres: "Attracting Spheres",
      gravitySphere: "Gravity Sphere",
      gameOfLife: "Game of Life",
    },
    opinion: {
      title: "Opinion",
      subtitle: "My thoughts and perspectives on various technical topics and industry trends.",
      readMore: "Read More",
      items: [
        {
          type: "video",
          title: "Video Conference - Blockchain, What is it really?",
          description: "Introductory talk on blockchain mechanisms and basic uses for the El Cinco a las Cinco Cultural Foundation",
          date: "February 2025",
          organization: "El Cinco a las Cinco Cultural Foundation",
          url: "https://youtu.be/gMAscxkMBPc"
        },
        {
          type: "article",
          title: "Following Satoshi Nakamoto's Trail",
          description: "Commentary on the practical effects of transparency, anonymity, and immutability of the Ethereum network",
          date: "February 2025",
          url: "https://www.linkedin.com/pulse/siguiendo-la-pista-de-satoshi-nakamoto-pablo-mogollon-x7ctf/"
        },
        {
          type: "article",
          title: "Blockchain: Transparent or Anonymous?",
          description: "Explanation of the apparent contradiction between anonymity and transparency characteristics in Blockchain",
          date: "February 2025",
          url: "https://www.linkedin.com/pulse/blockchain-transparente-o-an%25C3%25B3nima-pablo-mogollon-vblaf/"
        },
        {
          type: "article",
          title: "Finance and Blockchain: Simple Guide to TradFi, CeFi, and DeFi",
          description: "Brief introduction to understand some differentiating characteristics between new blockchain-based financial service modalities",
          date: "January 2025",
          url: "https://www.linkedin.com/feed/update/urn:li:ugcPost:7290415125570752512/"
        },
        {
          type: "article",
          title: "Blockchain: The Security Paradox",
          description: "How is it possible that blockchain is offered as an ultra-secure data repository and yet every week we find news of hacked blockchain-based services?",
          date: "January 2025",
          url: "#"
        },
        {
          type: "video",
          title: "Conference - Blockchain in Business Environments",
          description: "Video conference in Spanish for the Second International Engineering Congress of Universidad Libre Seccional Cúcuta",
          date: "November 2023",
          organization: "Universidad Libre Seccional Cúcuta",
          url: "https://youtu.be/NKUD5Dmxws8"
        },
        {
          type: "article",
          title: "Classical Reads on Software Development Management",
          description: "Commentary on various classic books on Software Development and Technology Leadership",
          date: "February 2023",
          url: "#"
        },
        {
          type: "article",
          title: "Coronavirus, Data & Responsibility",
          description: "Review of various cases of statistical misinterpretation of COVID-19 data in the media, their potential impacts, and alternatives for interpreting them",
          date: "March 2020",
          url: "#"
        }
      ]
    }
  },
  es: {
    nav: {
      about: "Sobre mí",
      experience: "Experiencia",
      skills: "Competencias",
      contact: "Contacto",
      fcto: "CTO Fraccional",
      projects: "Proyectos",
      opinion: "Opinión",
    },
    hero: {
      role: "Director de Tecnología Fraccional -fCTO",
      description: "Líder tecnológico con más de 18 años de experiencia internacional en gestión de equipos distribuidos. Experto en arquitectura en la nube, gestión de proyectos, desarrollo de software y análisis de datos. Profesional bilingüe que combina la visión estratégica con la experiencia técnica para impulsar la transformación digital y construir equipos de alto rendimiento para startups y empresas.",
      getInTouch: "Contactar",
      learnMore: "Saber más",
    },
    experience: {
      title: "Trayectoria Profesional",
      subtitle: "Un recorrido por mi carrera profesional y los hitos más importantes.",
      sectionTitle: "Experiencia Profesional",
    },
    skills: {
      title: "Competencias",
      subtitle: "Una visión de mis capacidades profesionales y experiencia técnica.",
      downloadCV: "Descargar CV",
      leadership: {
        title: "Liderazgo de equipos",
        description: "Puedo ayudarle a crear su equipo técnico con la mejor combinación de talento interno y externo para que disponga de un equipo técnico fuerte que garantice una base tecnológica sólida para sus ideas y su funcionamiento. Además, les formo en las últimas tecnologías y diseño la estructura organizativa que permitirá el crecimiento a largo plazo.",
      },
      technical: {
        title: "Decisiones técnicas",
        description: "Diseñaré una arquitectura de sistemas de software escalable y resistente, adaptada a la realidad de su organización y a las necesidades de su actividad empresarial.  Siempre integramos modelos de datos eficientes, tecnologías de vanguardia y medidas de seguridad robustas en toda la pila tecnológica para garantizar la solidez de sus sistemas.",
      },
      product: {
        title: "Diseño de productos digitales",
        description: "Trabajaré con usted para analizar su negocio y sus clientes, traducir sus necesidades empresariales en especificaciones técnicas y diseñar los productos digitales que resuelvan sus problemas empresariales. Gestionaré el proyecto de implementación para priorizar características, planificar hojas de ruta y comunicarme entre los equipos técnicos y las partes interesadas para ofrecer productos de la más alta calidad que satisfagan las necesidades de los usuarios.",
      },
    },
    projects: {
      badge: "Portafolio",
      title: "Proyectos",
      description: "Aquí iré añadiendo enlaces a experimentos y proyectos de prueba de concepto en los que trabajo para entender tecnologías y su implementación.",
      placeholder1: {
        title: "SmartVoting 2.0",
        description: "Nueva versión de la plataforma de democracia digital que soporta mayores procesos de votación, nuevas líneas de negocio y expansión internacional. Tecnologías principales: AWS DynamoDB, Lambda Functions.",
      },
      placeholder2: {
        title: "Sitio web profesional",
        description: "Este mismo Sitio Web desarrollado con herramientas de IA como Lovable y MS Copilot",
      },
      placeholder3: {
        title: "Nueva funcionalidad de MiasModa",
        description: "Nuevo tema para tienda on-line de moda MiasModa.cl e integración de apps comerciales y software desarrollado ad-hoc. Tecnologías principales: LLMs, herramienta no-code n8n, Shopify, Instagram.",
      },
      placeholder4: {
        title: "SmartVoting 1.0",
        description: "Primera versión de una plataforma de democracia digital para el mercado chileno. Tecnologías principales: AWS RDS, EC2, API Gateway.",
      },
      automaticCatalog: {
        title: "Mias Moda - Generación Automática de Catálogo de Moda",
        description: "Un proceso pequeño y eficiente para descargar todas las imágenes de variantes de productos de la tienda en línea de Mias Moda y crear las tarjetas de catálogo que comparten con los clientes. Antes eran horas de tiempo de diseñador, ahora toma menos de un minuto.",
        image: "/project_images/Catalogo_Automatico.jpg",
      },
    },
    fcto: {
      title: "Liderazgo tecnológico a medida",
      description: "En el mundo digital actual, la tecnología es un componente crítico para el éxito de cualquier negocio. Sin embargo, para startups emergentes y las PYMES, contratar un Director de Tecnología (CTO) a tiempo completo puede ser un desafío financiero significativo. Aquí es donde entra el concepto de CTO Fraccional.",
      what: {
        title: "¿Qué es exactamente un CTO Fraccional?",
        description: "Un CTO Fraccional (Director de Tecnología Fraccional) es un profesional tecnológico experimentado que ofrece sus servicios y experiencia a tiempo parcial, según las necesidades específicas de tu negocio. Actúan como un socio estratégico, proporcionando liderazgo tecnológico sin el compromiso financiero de un empleado a tiempo completo.",
      },
      why: {
        title: "¿Por qué tu startup o PYME necesita un CTO Fraccional?",
      },
      image: {
        alt: "Roles y Beneficios de un CTO Fraccional.",
      },
      benefits: {
        expertise: "Experiencia a nivel ejecutivo a un costo asequible: Obtén acceso a un profesional con años de experiencia en liderazgo tecnológico sin el costo de un salario ejecutivo a tiempo completo, reduciendo tus costos hasta en un 70%.",
        scalable: "Escalable según tus necesidades: Personaliza horas y servicios para satisfacer las necesidades específicas de tu negocio. Más dedicación durante proyectos críticos, menos cuando las operaciones son estables.",
        choices: "Toma las decisiones tecnológicas correctas: Evita errores costosos en la selección de tecnología y proveedores. Un CTO Fraccional te ayudará a elegir las soluciones que realmente se alinean con tus objetivos.",
        transformation: "Acelera tu transformación digital: Implementa nuevas tecnologías y procesos digitales con orientación experta, reduciendo el tiempo de adopción y minimizando la interrupción.",
        strategy: "Estrategia tecnológica alineada con el negocio: Desarrolla una hoja de ruta tecnológica que cumpla con los objetivos de tu negocio y se ajuste a tu presupuesto, priorizando inversiones para el mayor impacto.",
        leadership: "Construcción y Liderazgo de Equipos Técnicos: Obtén ayuda para contratar, formar y gestionar tu equipo técnico interno, sentando las bases para un crecimiento sostenible.",
      },
    },
    contact: {
      title: "Contacto",
      subtitle: "¿Interesado en trabajar juntos? No dudes en contactarme.",
      email: "Correo",
      location: "Ubicación",
      connect: "Conéctate conmigo",
    },
    animations: {
      maze: "Patrón Laberinto",
      attractingSpheres: "Esferas Atractivas",
      gravitySphere: "Esfera Gravitatoria",
      gameOfLife: "Juego de la Vida",
    },
    opinion: {
      title: "Opinión",
      subtitle: "Mis pensamientos y perspectivas sobre diversos temas técnicos y tendencias de la industria.",
      readMore: "Leer Más",
      items: [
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
      ]
    }
  },
  pt: {
    nav: {
      about: "Sobre",
      experience: "Experiência",
      skills: "Competências",
      contact: "Contacto",
      fcto: "CTO Fracionário",
      projects: "Projetos",
      opinion: "Opinião",
    },
    hero: {
      role: "Diretor de Tecnologia Fracionário -fCTO",
      description: "Líder tecnológico com mais de 18 anos de experiência internacional na gestão de equipas distribuídas. Especialista em arquitetura de nuvem, gestão de projetos, desenvolvimento de software e análise de dados. Profissional bilingue que combina visão estratégica com conhecimentos técnicos para impulsionar a transformação digital e construir equipas de alto desempenho para startups e empresas.",
      getInTouch: "Contactar",
      learnMore: "Saber mais",
    },
    experience: {
      title: "Percurso Profissional",
      subtitle: "Uma linha do tempo da minha jornada profissional e marcos importantes.",
      sectionTitle: "Experiência Profissional",
    },
    skills: {
      title: "Competências",
      subtitle: "Uma visão das minhas capacidades profissionais e experiência técnica.",
      downloadCV: "Baixar CV",
      leadership: {
        title: "Liderança da equipa",
        description: "Posso ajudá-lo a construir a sua equipa técnica com a melhor combinação de talentos internos e externos, para que tenha uma equipa técnica forte que garanta uma base tecnológica sólida para as suas ideias e operações. Além disso, dou-lhes formação nas mais recentes tecnologias e concebo a estrutura organizacional que permitirá o crescimento a longo prazo.",
      },
      technical: {
        title: "Decisões técnicas",
        description: "Conceberei uma arquitetura de sistemas de software escalável e resiliente, adaptada à realidade da sua organização e às necessidades da sua atividade.  Integramos sempre modelos de dados eficientes, tecnologias de ponta e medidas de segurança robustas em toda a pilha tecnológica para garantir a robustez dos seus sistemas.",
      },
      product: {
        title: "Conceção de produtos digitais",
        description: "Trabalharei consigo para analisar a sua empresa e os seus clientes, traduzir as suas necessidades empresariais em especificações técnicas e conceber os produtos digitais que resolvem os seus problemas empresariais. Vou gerir o projeto de implementação para dar prioridade às funcionalidades, planear roteiros e comunicar entre as equipas técnicas e as partes interessadas para fornecer produtos da mais alta qualidade que satisfaçam as necessidades dos utilizadores.",
      },
    },
    projects: {
      badge: "Portfólio",
      title: "Projetos",
      description: "Aqui adicionarei links para experimentos e projetos de prova de conceito nos quais trabalho para entender tecnologias e sua implementação.",
      placeholder1: {
        title: "SmartVoting 2.0",
        description: "Nova versão da plataforma de democracia digital que suporta processos de votação maiores, novas linhas de negócio e expansão internacional. Principais tecnologias: AWS DynamoDB, Lambda Functions.",
      },
      placeholder2: {
        title: "Site profissional",
        description: "Este mesmo Web site desenvolvido com ferramentas de IA como Lovable e MS Copilot.",
      },
      placeholder3: {
        title: "Nova funcionalidade do MiasModa",
        description: "Novo tema para a loja on-line de moda MiasModa.cl e integração de aplicações comerciais e software desenvolvido ad-hoc. Principais tecnologias: LLMs, ferramenta sem código n8n, Shopify, Instagram.",
      },
      placeholder4: {
        title: "SmartVoting 1.0",
        description: "Primeira versão de uma plataforma de democracia digital para o mercado chileno. Principais tecnologias: AWS RDS, EC2, API Gateway",
      },
      automaticCatalog: {
        title: "Mias Moda - Geração Automática de Catálogo de Moda",
        description: "Um processo pequeno e eficiente para baixar todas as imagens de variantes de produtos da loja online Mias Moda e criar os cartões de catálogo que eles compartilham com os clientes. Antes eram horas de tempo do designer, agora leva menos de um minuto.",
        image: "/project_images/Catalogo_Automatico.jpg",
      },
    },
    fcto: {
      title: "Liderança tecnológica à medida",
      description: "No mundo digital de hoje, a tecnologia é um componente crítico para o sucesso de qualquer negócio. No entanto, para startups emergentes e PMEs, contratar um Diretor de Tecnologia (CTO) a tempo inteiro pode ser um desafio financeiro significativo. É aqui que entra o conceito de CTO Fracionário.",
      what: {
        title: "O que é exatamente um CTO Fracionário?",
        description: "Um CTO Fracionário (Diretor de Tecnologia Fracionário) é um profissional de tecnologia experiente que oferece os seus serviços e experiência em tempo parcial, dependendo das necessidades específicas do seu negócio. Atuam como um parceiro estratégico, proporcionando liderança tecnológica sem o compromisso financeiro de um funcionário a tempo inteiro.",
      },
      why: {
        title: "Por que a sua startup ou PME precisa de um CTO Fracionário?",
      },
      image: {
        alt: "Funções e Benefícios de um CTO Fracionário.",
      },
      benefits: {
        expertise: "Experiência de nível executivo a um custo acessível: Tenha acesso a um profissional com anos de experiência em liderança tecnológica sem o custo de um salário executivo a tempo inteiro, reduzindo os seus custos em até 70%.",
        scalable: "Escalável às suas necessidades: Personalize horas e serviços para atender às necessidades específicas do seu negócio. Mais dedicação durante projetos críticos, menos quando as operações estão estáveis.",
        choices: "Tome as decisões tecnológicas certas: Evite erros dispendiosos na seleção de tecnologia e fornecedores. Um CTO Fracionário ajudará a escolher as soluções que realmente se alinham com os seus objetivos.",
        transformation: "Acelere a sua transformação digital: Implemente novas tecnologias e processos digitais com orientação especializada, reduzindo o tempo de adoção e minimizando a interrupção.",
        strategy: "Estratégia tecnológica alinhada com o negócio: Desenvolva um roteiro tecnológico que atenda aos objetivos do seu negócio e se adeque ao seu orçamento, priorizando investimentos para o maior impacto.",
        leadership: "Construção e Liderança de Equipas Técnicas: Obtenha ajuda para contratar, formar e gerir a sua equipa técnica interna, estabelecendo as bases para um crescimento sustentável.",
      },
    },
    contact: {
      title: "Contacto",
      subtitle: "Interessado em trabalhar junto? Entre em contacto.",
      email: "Email",
      location: "Localização",
      connect: "Conecte-se comigo",
    },
    animations: {
      maze: "Padrão Labirinto",
      attractingSpheres: "Esferas Atraentes",
      gravitySphere: "Esfera Gravitacional",
      gameOfLife: "Jogo da Vida",
    },
    opinion: {
      title: "Opinião",
      subtitle: "Minhas ideias e perspectivas sobre diversos temas técnicos e tendências da indústria.",
      readMore: "Ler Mais",
      items: [
        {
          type: "video",
          title: "Videoconferência - Blockchain, O que é realmente?",
          description: "Palestra introdutória sobre mecanismos e usos básicos de blockchain para a Fundação Cultural El Cinco a las Cinco",
          date: "Fevereiro 2025",
          organization: "Fundação Cultural El Cinco a las Cinco",
          url: "https://youtu.be/gMAscxkMBPc"
        },
        {
          type: "article",
          title: "Seguindo a pista de Satoshi Nakamoto",
          description: "Comentário sobre os efeitos práticos da transparência, anonimato e imutabilidade da rede Ethereum",
          date: "Fevereiro, 2025",
          url: "https://www.linkedin.com/pulse/siguiendo-la-pista-de-satoshi-nakamoto-pablo-mogollon-x7ctf/"
        },
        {
          type: "article",
          title: "Blockchain: Transparente ou Anônima?",
          description: "Explicação da aparente contradição entre as características de anonimato e transparência no Blockchain",
          date: "Fevereiro, 2025",
          url: "https://www.linkedin.com/pulse/blockchain-transparente-o-an%25C3%25B3nima-pablo-mogollon-vblaf/"
        },
        {
          type: "article",
          title: "Finanças e Blockchain: Guia Simples de TradFi, CeFi e DeFi",
          description: "Breve introdução para entender algumas características diferenciadoras entre as novas modalidades de serviços financeiros baseados em blockchain",
          date: "Janeiro, 2025",
          url: "https://www.linkedin.com/feed/update/urn:li:ugcPost:7290415125570752512/"
        },
        {
          type: "article",
          title: "Blockchain: O paradoxo da segurança",
          description: "Como é possível que o blockchain seja oferecido como um repositório de dados ultra-seguro e ainda assim todas as semanas encontramos notícias de serviços baseados em blockchain hackeados?",
          date: "Janeiro, 2025",
          url: "#"
        },
        {
          type: "video",
          title: "Conferência - Blockchain em ambientes empresariais",
          description: "Videoconferência em espanhol para o Segundo Congresso Internacional de Engenharia da Universidade Livre Seccional Cúcuta",
          date: "Novembro, 2023",
          organization: "Universidade Livre Seccional Cúcuta",
          url: "https://youtu.be/NKUD5Dmxws8"
        },
        {
          type: "article",
          title: "Leituras Clássicas sobre Gestão de Desenvolvimento de Software",
          description: "Comentário sobre vários livros clássicos sobre Desenvolvimento de Software e Liderança Tecnológica",
          date: "Fevereiro, 2023",
          url: "#"
        },
        {
          type: "article",
          title: "Coronavírus, dados e responsabilidade",
          description: "Revisão de vários casos de má interpretação estatística de dados sobre COVID-19 na mídia, seus potenciais impactos e alternativas para interpretá-los",
          date: "Março, 2020",
          url: "#"
        }
      ]
    }
  }
};

export type Language = keyof typeof translations;
