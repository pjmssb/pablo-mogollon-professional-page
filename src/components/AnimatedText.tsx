
import React, { useEffect, useRef } from "react";

interface AnimatedTextProps {
  text: string;
  className?: string;
  delay?: number;
  once?: boolean;
}

const AnimatedText: React.FC<AnimatedTextProps> = ({ 
  text, 
  className = "", 
  delay = 0,
  once = true
}) => {
  const textRef = useRef<HTMLDivElement>(null);
  
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setTimeout(() => {
              if (textRef.current) {
                textRef.current.style.opacity = "1";
                textRef.current.style.transform = "translateY(0)";
              }
            }, delay);
            
            if (once) {
              observer.unobserve(entry.target);
            }
          } else if (!once) {
            if (textRef.current) {
              textRef.current.style.opacity = "0";
              textRef.current.style.transform = "translateY(20px)";
            }
          }
        });
      },
      {
        threshold: 0.1,
        rootMargin: "0px 0px -50px 0px",
      }
    );

    if (textRef.current) {
      observer.observe(textRef.current);
    }

    return () => {
      if (textRef.current) {
        observer.unobserve(textRef.current);
      }
    };
  }, [delay, once]);

  return (
    <div
      ref={textRef}
      className={`transition-all duration-700 ease-apple opacity-0 transform translate-y-5 ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {text}
    </div>
  );
};

export default AnimatedText;
