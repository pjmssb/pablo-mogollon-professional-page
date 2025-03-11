
import React from "react";
import { cn } from "@/lib/utils";

interface ContentCardProps {
  children: React.ReactNode;
  className?: string;
}

const ContentCard: React.FC<ContentCardProps> = ({ children, className }) => {
  return (
    <div className={cn(
      "bg-card/80 text-card-foreground rounded-lg border border-border shadow p-6 backdrop-blur-sm",
      "dark:bg-card/70 dark:text-card-foreground dark:border-border",
      className
    )}>
      {children}
    </div>
  );
};

export default ContentCard;
