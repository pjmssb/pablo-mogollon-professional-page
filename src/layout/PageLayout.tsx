
import React, { useEffect } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { useTheme } from "next-themes";
import AnimatedBackground from "@/components/AnimatedBackground";
import { AnimationProvider } from "@/context/AnimationContext";

interface PageLayoutProps {
  children: React.ReactNode;
}

const PageLayout: React.FC<PageLayoutProps> = ({ children }) => {
  const { theme, resolvedTheme } = useTheme();
  
  useEffect(() => {
    const root = window.document.documentElement;
    
    if (resolvedTheme === "dark") {
      root.classList.add("dark");
    } else {
      root.classList.remove("dark");
    }
  }, [resolvedTheme]);

  return (
    <AnimationProvider>
      <div className="min-h-screen flex flex-col relative">
        <AnimatedBackground />
        <Navbar />
        <main className="flex-grow relative z-0">{children}</main>
        <Footer />
      </div>
    </AnimationProvider>
  );
};

export default PageLayout;
