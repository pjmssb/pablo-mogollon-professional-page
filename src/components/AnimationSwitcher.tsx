
import React from 'react';
import { useAnimation } from '@/context/AnimationContext';
import { Button } from '@/components/ui/button';
import { Paintbrush, Grid3X3, RotateCcw } from 'lucide-react';
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { useLanguage } from '@/context/LanguageContext';

const AnimationSwitcher: React.FC = () => {
  const { animationType, setAnimationType } = useAnimation();
  const { t } = useLanguage();

  const animations = [
    { 
      type: "maze", 
      icon: <Grid3X3 size={16} />,
      label: t('animations.maze') 
    },
    { 
      type: "attractingSpheres", 
      icon: <Paintbrush size={16} />,
      label: t('animations.attractingSpheres') 
    },
    { 
      type: "gravitySphere", 
      icon: <RotateCcw size={16} />,
      label: t('animations.gravitySphere') 
    }
  ];

  return (
    <TooltipProvider>
      <div className="flex space-x-1">
        {animations.map((animation) => (
          <Tooltip key={animation.type}>
            <TooltipTrigger asChild>
              <Button
                variant={animationType === animation.type ? "default" : "outline"}
                size="icon"
                className="w-8 h-8"
                onClick={() => setAnimationType(animation.type as any)}
                aria-label={animation.label}
              >
                {animation.icon}
              </Button>
            </TooltipTrigger>
            <TooltipContent>
              <p>{animation.label}</p>
            </TooltipContent>
          </Tooltip>
        ))}
      </div>
    </TooltipProvider>
  );
};

export default AnimationSwitcher;
