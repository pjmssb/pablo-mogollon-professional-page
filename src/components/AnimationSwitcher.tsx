
import React from 'react';
import { useAnimation } from '@/context/AnimationContext';
import { Paintbrush, Grid3X3, RotateCcw, ChevronDown } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

const AnimationSwitcher: React.FC = () => {
  const { animationType, setAnimationType } = useAnimation();
  const { t } = useLanguage();

  const animations = [
    { 
      type: "maze", 
      icon: <Grid3X3 size={16} className="mr-2" />,
      label: t('animations.maze') 
    },
    { 
      type: "attractingSpheres", 
      icon: <Paintbrush size={16} className="mr-2" />,
      label: t('animations.attractingSpheres') 
    },
    { 
      type: "gravitySphere", 
      icon: <RotateCcw size={16} className="mr-2" />,
      label: t('animations.gravitySphere') 
    }
  ];

  // Find current animation for display
  const currentAnimation = animations.find(anim => anim.type === animationType);

  return (
    <DropdownMenu>
      <DropdownMenuTrigger className="flex items-center justify-between px-3 py-2 text-sm font-medium rounded-md hover:bg-primary/10 hover:text-primary transition-colors">
        <span className="flex items-center">
          {currentAnimation?.icon}
          <span className="hidden md:inline mr-1">{t('nav.animation')}</span>
        </span>
        <ChevronDown size={14} className="ml-1" />
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end">
        {animations.map((animation) => (
          <DropdownMenuItem
            key={animation.type}
            onClick={() => setAnimationType(animation.type as any)}
            className="flex items-center cursor-pointer"
          >
            {animation.icon}
            <span>{animation.label}</span>
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
};

export default AnimationSwitcher;
