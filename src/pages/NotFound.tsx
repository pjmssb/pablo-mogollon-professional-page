
import React, { useEffect } from "react";
import { useLocation } from "react-router-dom";
import AppearingComponent from "@/components/AppearingComponent";

const NotFound: React.FC = () => {
  const location = useLocation();

  useEffect(() => {
    console.error(
      "404 Error: User attempted to access non-existent route:",
      location.pathname
    );
  }, [location.pathname]);

  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <div className="text-center max-w-md">
        <AppearingComponent animation="fade-in-up" delay={100}>
          <h1 className="text-6xl font-display font-bold text-primary mb-4">404</h1>
        </AppearingComponent>
        
        <AppearingComponent animation="fade-in-up" delay={200}>
          <p className="text-xl font-medium mb-6">Page not found</p>
        </AppearingComponent>
        
        <AppearingComponent animation="fade-in-up" delay={300}>
          <p className="text-muted-foreground mb-8">
            The page you're looking for doesn't exist or has been moved.
          </p>
        </AppearingComponent>
        
        <AppearingComponent animation="fade-in-up" delay={400}>
          <a
            href="/"
            className="inline-flex items-center justify-center h-11 px-6 py-3 rounded-full bg-primary text-white font-medium shadow-sm hover:bg-primary/90 transition-colors"
          >
            Return to Home
          </a>
        </AppearingComponent>
      </div>
    </div>
  );
};

export default NotFound;
