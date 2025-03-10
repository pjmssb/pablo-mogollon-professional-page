
import React, { createContext, useContext, useState, useEffect } from "react";

type AnimationType = "maze" | "attractingSpheres" | "gravitySphere";

interface AnimationContextType {
  animationType: AnimationType;
  setAnimationType: React.Dispatch<React.SetStateAction<AnimationType>>;
}

const AnimationContext = createContext<AnimationContextType | undefined>(undefined);

export const useAnimation = () => {
  const context = useContext(AnimationContext);
  if (context === undefined) {
    throw new Error("useAnimation must be used within an AnimationProvider");
  }
  return context;
};

export const AnimationProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const animations: AnimationType[] = ["maze", "attractingSpheres", "gravitySphere"];
  
  // Select a random animation on initial load
  const [animationType, setAnimationType] = useState<AnimationType>(() => {
    const randomIndex = Math.floor(Math.random() * animations.length);
    return animations[randomIndex];
  });

  return (
    <AnimationContext.Provider value={{ animationType, setAnimationType }}>
      {children}
    </AnimationContext.Provider>
  );
};
