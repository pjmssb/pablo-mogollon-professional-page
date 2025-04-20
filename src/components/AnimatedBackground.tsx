import React from "react";
import { useAnimation } from "@/context/AnimationContext";
import { MazeAnimation } from "./animations/MazeAnimation";
import { AttractingSpheresAnimation } from "./animations/AttractingSpheresAnimation";
import { GravitySphereAnimation } from "./animations/GravitySphereAnimation";
import { PacmanMazeAnimation } from "./animations/PacmanMazeAnimation";
import AnimationErrorBoundary from "./error/AnimationErrorBoundary";

const AnimatedBackground: React.FC = () => {
  const { animationType } = useAnimation();
  
  // Conditionally render the appropriate animation based on the animationType
  const renderAnimation = () => {
    switch (animationType) {
      case "maze":
        return (
          <AnimationErrorBoundary>
            <MazeAnimation />
          </AnimationErrorBoundary>
        );
      case "attractingSpheres":
        return (
          <AnimationErrorBoundary>
            <AttractingSpheresAnimation />
          </AnimationErrorBoundary>
        );
      case "gravitySphere":
        return (
          <AnimationErrorBoundary>
            <GravitySphereAnimation />
          </AnimationErrorBoundary>
        );
      case "pacmanMaze":
        return (
          <AnimationErrorBoundary>
            <PacmanMazeAnimation />
          </AnimationErrorBoundary>
        );
      default:
        // Fallback to maze animation if type is unknown
        return (
          <AnimationErrorBoundary>
            <MazeAnimation />
          </AnimationErrorBoundary>
        );
    }
  };
  
  return (
    <div className="animated-background">
      {renderAnimation()}
    </div>
  );
};

export default AnimatedBackground;
