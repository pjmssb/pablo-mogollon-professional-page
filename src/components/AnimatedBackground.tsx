
import React from "react";
import { useAnimation } from "@/context/AnimationContext";
import MazeAnimation from "./animations/MazeAnimation";
import AttractingSpheresAnimation from "./animations/AttractingSpheresAnimation";
import GravitySphereAnimation from "./animations/GravitySphereAnimation";

const AnimatedBackground: React.FC = () => {
  const { animationType } = useAnimation();
  
  return (
    <div className="animated-background">
      {animationType === "maze" && <MazeAnimation />}
      {animationType === "attractingSpheres" && <AttractingSpheresAnimation />}
      {animationType === "gravitySphere" && <GravitySphereAnimation />}
    </div>
  );
};

export default AnimatedBackground;
