import React from "react";
import { useAnimation } from "@/context/AnimationContext";
import { MazeAnimation } from "./animations/MazeAnimation";
import { AttractingSpheresAnimation } from "./animations/AttractingSpheresAnimation";
import { GravitySphereAnimation } from "./animations/GravitySphereAnimation";
import { GameOfLifeAnimation } from "./animations/GameOfLifeAnimation";
import AnimationErrorBoundary from "./error/AnimationErrorBoundary";

const AnimatedBackground: React.FC = () => {
  const { animationType } = useAnimation();
  
  return (
    <div className="animated-background">
      {animationType === "maze" && (
        <AnimationErrorBoundary>
          <MazeAnimation />
        </AnimationErrorBoundary>
      )}
      {animationType === "attractingSpheres" && (
        <AnimationErrorBoundary>
          <AttractingSpheresAnimation />
        </AnimationErrorBoundary>
      )}
      {animationType === "gravitySphere" && (
        <AnimationErrorBoundary>
          <GravitySphereAnimation />
        </AnimationErrorBoundary>
      )}
      {animationType === "gameOfLife" && (
        <AnimationErrorBoundary>
          <GameOfLifeAnimation />
        </AnimationErrorBoundary>
      )}
    </div>
  );
};

export default AnimatedBackground;
