
import React from "react";
import AppearingComponent from "./AppearingComponent";

const skillCategories = [
  {
    title: "Leadership",
    skills: [
      { name: "Team Management", level: 95 },
      { name: "Strategic Planning", level: 90 },
      { name: "Agile Methodologies", level: 88 },
      { name: "Product Development", level: 85 },
    ],
  },
  {
    title: "Technical",
    skills: [
      { name: "Software Architecture", level: 92 },
      { name: "Cloud Solutions", level: 90 },
      { name: "DevOps & CI/CD", level: 85 },
      { name: "System Design", level: 88 },
    ],
  },
  {
    title: "Programming",
    skills: [
      { name: "JavaScript/TypeScript", level: 95 },
      { name: "Python", level: 85 },
      { name: "Java", level: 80 },
      { name: "Go", level: 75 },
    ],
  },
];

const Skills: React.FC = () => {
  return (
    <section id="skills" className="py-20">
      <div className="container px-4 sm:px-6 lg:px-8 mx-auto">
        <div className="max-w-3xl mx-auto mb-16 text-center">
          <AppearingComponent animation="fade-in-up">
            <span className="inline-block px-3 py-1 text-xs font-medium bg-primary/10 text-primary rounded-full mb-3">
              Expertise
            </span>
            <h2 className="text-3xl sm:text-4xl font-display font-bold mb-4">
              Skills & Competencies
            </h2>
            <p className="text-muted-foreground text-lg">
              A comprehensive overview of my professional capabilities and technical expertise.
            </p>
          </AppearingComponent>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {skillCategories.map((category, catIndex) => (
            <AppearingComponent 
              key={catIndex}
              animation="fade-in-up"
              delay={catIndex * 100}
              className="h-full"
            >
              <div className="h-full bg-white dark:bg-black rounded-xl p-6 border border-border shadow-sm hover:shadow-md transition-shadow">
                <h3 className="text-xl font-bold mb-6">{category.title}</h3>
                <div className="space-y-5">
                  {category.skills.map((skill, skillIndex) => (
                    <div key={skillIndex}>
                      <div className="flex justify-between mb-1.5">
                        <span className="font-medium">{skill.name}</span>
                        <span className="text-sm text-muted-foreground">{skill.level}%</span>
                      </div>
                      <div className="w-full h-2 bg-secondary rounded-full overflow-hidden">
                        <div 
                          className="h-full bg-primary rounded-full transition-all duration-1000 ease-out"
                          style={{ width: `${skill.level}%`, transitionDelay: `${skillIndex * 100}ms` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </AppearingComponent>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
