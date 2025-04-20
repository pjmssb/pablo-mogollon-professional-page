
import React, { useState, useEffect } from "react";
import BlurImage from "./BlurImage";
import { cn } from "@/lib/utils";

// Using local images from the public/photos folder
const profileImages = [
  "/photos/photo1.jpg",
  "/photos/photo2.jpg",
  "/photos/photo3.jpg",
  "/photos/photo4.jpg",
  "/photos/photo5.jpg",
  "/photos/photo6.jpg",
  "/photos/photo7.jpg",
  "/photos/photo8.jpg",
  "/photos/photo9.jpg",
  "/photos/photo10.jpg",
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
