
import React, { useState } from "react";
import { cn } from "@/lib/utils";

interface BlurImageProps {
  src: string;
  alt: string;
  className?: string;
  width?: number;
  height?: number;
}

const BlurImage: React.FC<BlurImageProps> = ({
  src,
  alt,
  className,
  width,
  height,
}) => {
  const [isLoading, setIsLoading] = useState(true);

  return (
    <div className={cn("overflow-hidden relative", className)}>
      <img
        src={src}
        alt={alt}
        width={width}
        height={height}
        className={cn(
          "duration-700 ease-apple transition-all",
          isLoading
            ? "scale-110 blur-2xl"
            : "scale-100 blur-0"
        )}
        onLoad={() => setIsLoading(false)}
      />
    </div>
  );
};

export default BlurImage;
