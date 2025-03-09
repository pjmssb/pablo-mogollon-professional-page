
import React, { useEffect, useRef, useState } from "react";

interface AppearingComponentProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  threshold?: number;
  animation?: "fade-in" | "fade-in-up" | "scale-in" | "blur-in";
  once?: boolean;
}

const AppearingComponent: React.FC<AppearingComponentProps> = ({
  children,
  className = "",
  delay = 0,
  threshold = 0.1,
  animation = "fade-in",
  once = true,
}) => {
  const componentRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setTimeout(() => {
              setIsVisible(true);
            }, delay);
            
            if (once) {
              observer.unobserve(entry.target);
            }
          } else if (!once) {
            setIsVisible(false);
          }
        });
      },
      {
        threshold: threshold,
        rootMargin: "0px 0px -50px 0px",
      }
    );

    if (componentRef.current) {
      observer.observe(componentRef.current);
    }

    return () => {
      if (componentRef.current) {
        observer.unobserve(componentRef.current);
      }
    };
  }, [delay, threshold, once]);

  return (
    <div
      ref={componentRef}
      className={`${className} ${isVisible ? `animate-${animation}` : "opacity-0"}`}
      style={isVisible ? {} : { transform: animation === "fade-in-up" ? "translateY(20px)" : undefined }}
    >
      {children}
    </div>
  );
};

export default AppearingComponent;
