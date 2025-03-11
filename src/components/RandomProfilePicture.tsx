
import React, { useState, useEffect } from "react";
import BlurImage from "./BlurImage";
import { cn } from "@/lib/utils";

// These would be the profile images to rotate between
const profileImages = [
  "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=1974&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=1974&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?q=80&w=1974&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=1974&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1517841905240-472988babdf9?q=80&w=1974&auto=format&fit=crop"
];

interface RandomProfilePictureProps {
  className?: string;
  interval?: number; // Time in milliseconds between image changes
  alt: string;
}

const RandomProfilePicture: React.FC<RandomProfilePictureProps> = ({
  className,
  interval = 5000, // Default to changing every 5 seconds
  alt
}) => {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => {
      setIsTransitioning(true);
      
      // After transition starts, change the image
      setTimeout(() => {
        setCurrentImageIndex((prev) => (prev + 1) % profileImages.length);
        setIsTransitioning(false);
      }, 800); // Increased from 400ms to 800ms for a slower transition
      
    }, interval);

    return () => clearInterval(timer);
  }, [interval]);

  return (
    <div className={cn("relative w-full h-full overflow-hidden", className)}>
      <BlurImage
        src={profileImages[currentImageIndex]}
        alt={alt}
        className={cn(
          "w-full h-full object-cover transition-opacity duration-800", // Increased from duration-400 to duration-800
          isTransitioning ? "opacity-0" : "opacity-100"
        )}
      />
    </div>
  );
};

export default RandomProfilePicture;
