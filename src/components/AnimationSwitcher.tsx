import React from "react";
import { useAnimation } from "@/context/AnimationContext";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

export const AnimationSwitcher = () => {
  const { animationType, setAnimationType } = useAnimation();

  return (
    <Select value={animationType} onValueChange={setAnimationType}>
      <SelectTrigger className="w-[180px]">
        <SelectValue placeholder="Select animation" />
      </SelectTrigger>
      <SelectContent>
        <SelectItem value="maze">Maze</SelectItem>
        <SelectItem value="attractingSpheres">Attracting Spheres</SelectItem>
        <SelectItem value="gravitySphere">Gravity Sphere</SelectItem>
        <SelectItem value="gameOfLife">Game of Life</SelectItem>
      </SelectContent>
    </Select>
  );
};
