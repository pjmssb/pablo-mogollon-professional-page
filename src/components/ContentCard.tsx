
import React from "react";
import { cn } from "@/lib/utils";

interface ContentCardProps {
  children: React.ReactNode;
  className?: string;
  id?: string;
}

const ContentCard: React.FC<ContentCardProps> = ({ children, className = "", id }) => {
  return (
    <div 
      id={id}
      className={cn(
        "relative w-full rounded-xl border border-border",
        "bg-white/5 dark:bg-black/10", // Increased transparency in light mode
        "backdrop-blur-sm shadow-md overflow-hidden",
        className
      )}
    >
      <div className="p-4 sm:p-6">
        {children}
      </div>
    </div>
  );
};

export default ContentCard;
