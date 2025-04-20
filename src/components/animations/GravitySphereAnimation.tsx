import React, { useEffect, useRef, useState } from 'react';
import { CanvasFallback } from './CanvasFallback';

export const GravitySphereAnimation: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animationFrameRef = useRef<number>();
  const [contextFailed, setContextFailed] = useState<boolean>(false);
  const universalColors = {
    sphere: "rgba(125, 125, 255, 0.35)", // Mid-tone blue with balanced opacity
    dot: (opacity: number) => `rgba(147, 112, 219, ${opacity})` // Light purple (works in both modes)
  };
  
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) {
      setContextFailed(true);
      return;
    }
    
    const ctx = canvas.getContext("2d");
    if (!ctx) {
      setContextFailed(true);
      return;
    }
    
    // Set canvas to full screen
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    
    // Physics parameters - Increased gravity from 5.5 to 15.0
    const G = 15.0; // Gravitational constant - increased for stronger attraction
    const dotCount = 100;
    
    // Create the main sphere
    const sphere = {
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      vx: (Math.random() - 0.5) * 6,
      vy: (Math.random() - 0.5) * 6,
      radius: 20,
      mass: 100,
      color: universalColors.sphere
    };
    
    // Create small dots
    const dots: {
      x: number;
      y: number;
      vx: number;
      vy: number;
      radius: number;
      mass: number;
      color: string;
    }[] = [];
    
    for (let i = 0; i < dotCount; i++) {
      const radius = 3;
      const mass = 1.0;
      
      dots.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        vx: 0,
        vy: 0,
        radius,
        mass,
        color: universalColors.dot(Math.random() * 0.3 + 0.15)
      });
    }
    
    const update = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      
      // Update sphere position
      sphere.x += sphere.vx;
      sphere.y += sphere.vy;
      
      // Boundary checks for sphere
      if (sphere.x - sphere.radius < 0) {
        sphere.x = sphere.radius;
        sphere.vx *= -0.9;
      } else if (sphere.x + sphere.radius > canvas.width) {
        sphere.x = canvas.width - sphere.radius;
        sphere.vx *= -0.9;
      }
      
      if (sphere.y - sphere.radius < 0) {
        sphere.y = sphere.radius;
        sphere.vy *= -0.9;
      } else if (sphere.y + sphere.radius > canvas.height) {
        sphere.y = canvas.height - sphere.radius;
        sphere.vy *= -0.9;
      }
      
      // Apply gravity to dots
      for (const dot of dots) {
        const dx = sphere.x - dot.x;
        const dy = sphere.y - dot.y;
        const distance = Math.sqrt(dx * dx + dy * dy);
        
        if (distance > 0) {
          // Calculate gravitational force
          const force = (G * sphere.mass * dot.mass) / (distance * distance);
          const directionX = dx / distance;
          const directionY = dy / distance;
          
          // Apply force to velocity
          dot.vx += force * directionX / dot.mass;
          dot.vy += force * directionY / dot.mass;
          
          // Apply some damping
          dot.vx *= 0.99;
          dot.vy *= 0.99;
        }
        
        // Update dot position
        dot.x += dot.vx;
        dot.y += dot.vy;
        
        // Boundary checks for dots
        if (dot.x < 0) dot.x = canvas.width;
        if (dot.x > canvas.width) dot.x = 0;
        if (dot.y < 0) dot.y = canvas.height;
        if (dot.y > canvas.height) dot.y = 0;
        
        // Draw dot
        ctx.beginPath();
        ctx.arc(dot.x, dot.y, dot.radius, 0, Math.PI * 2);
        ctx.fillStyle = dot.color;
        ctx.fill();
      }
      
      // Draw main sphere
      ctx.beginPath();
      ctx.arc(sphere.x, sphere.y, sphere.radius, 0, Math.PI * 2);
      ctx.fillStyle = sphere.color;
      ctx.fill();
      
      // Draw glow around main sphere
      const gradient = ctx.createRadialGradient(
        sphere.x, sphere.y, sphere.radius * 0.5,
        sphere.x, sphere.y, sphere.radius * 3
      );
      gradient.addColorStop(0, "rgba(150, 150, 255, 0.3)");
      gradient.addColorStop(1, "transparent");
      
      ctx.beginPath();
      ctx.arc(sphere.x, sphere.y, sphere.radius * 3, 0, Math.PI * 2);
      ctx.fillStyle = gradient;
      ctx.fill();
      
      // Store the animation frame ID for cleanup
      animationFrameRef.current = requestAnimationFrame(update);
    };
    
    const handleResize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    
    window.addEventListener("resize", handleResize);
    // Start the animation and store the ID
    animationFrameRef.current = requestAnimationFrame(update);
    
    return () => {
      window.removeEventListener("resize", handleResize);
      // Cancel any ongoing animation frame on unmount
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
      }
    };
  }, []);
  
  if (contextFailed) {
    return <CanvasFallback message="Unable to render Gravity Sphere animation" />;
  }
  
  return (
    <canvas 
      ref={canvasRef} 
      className="fixed top-0 left-0 w-full h-full -z-10"
    />
  );
};

// For backwards compatibility
export const GravitySphere = GravitySphereAnimation;
