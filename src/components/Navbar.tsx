
import React, { useState, useEffect } from "react";
import { useTheme } from "next-themes";
import { Menu, X } from "lucide-react";
import ThemeToggle from "./ThemeToggle";
import ContentCard from "./ContentCard";
import { useIsMobile } from "@/hooks/use-mobile";
import AnimatedText from "./AnimatedText";
import LanguageSelector from "./LanguageSelector";
import { useLanguage } from "@/context/LanguageContext";
import AnimationSwitcher from "./AnimationSwitcher";

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const isMobile = useIsMobile();
  const { t } = useLanguage();

  // Handle scroll events
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { href: "#hero", label: t('nav.about') },
    { href: "#experience", label: t('nav.experience') },
    { href: "#skills", label: t('nav.skills') },
    { href: "#projects", label: t('nav.projects') },
    { href: "#opinion", label: t('nav.opinion') },
    { href: "#fcto", label: t('nav.fcto') },
    { href: "#contact", label: t('nav.contact') },
  ];

  return (
    <header
      className={`fixed w-full z-50 transition-all duration-300 ${
        isScrolled ? "py-2" : "py-4"
      }`}
    >
      <ContentCard className="container mx-auto px-4 flex justify-between items-center">
        <a href="#hero" className="flex items-center">
          <img 
            src="/PM-CTO_azul.png" 
            alt="Pablo Mogollón Logo" 
            className="h-8 w-auto"
          />
        </a>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center space-x-1">
          {navLinks.map((link, i) => (
            <a
              key={i}
              href={link.href}
              className="px-3 py-2 rounded-md text-sm font-medium hover:bg-primary/10 hover:text-primary transition-colors"
            >
              {link.label}
            </a>
          ))}
          <div className="ml-4 flex items-center space-x-2">
            <AnimationSwitcher />
            <LanguageSelector />
            <ThemeToggle />
          </div>
        </nav>

        {/* Mobile Navigation Button */}
        <div className="flex items-center md:hidden space-x-2">
          <AnimationSwitcher />
          <LanguageSelector />
          <ThemeToggle />
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="inline-flex items-center justify-center p-2 rounded-md hover:bg-primary/10 hover:text-primary transition-colors"
            aria-expanded="false"
          >
            <span className="sr-only">Open main menu</span>
            {isOpen ? (
              <X className="block h-6 w-6" aria-hidden="true" />
            ) : (
              <Menu className="block h-6 w-6" aria-hidden="true" />
            )}
          </button>
        </div>
      </ContentCard>

      {/* Mobile Navigation Menu */}
      {isOpen && (
        <div className="md:hidden">
          <ContentCard className="container mx-auto px-4 py-2 mt-2 space-y-1">
            {navLinks.map((link, i) => (
              <a
                key={i}
                href={link.href}
                className="block px-3 py-2 rounded-md text-base font-medium hover:bg-primary/10 hover:text-primary transition-colors"
                onClick={() => setIsOpen(false)}
              >
                {link.label}
              </a>
            ))}
          </ContentCard>
        </div>
      )}
    </header>
  );
};

export default Navbar;
