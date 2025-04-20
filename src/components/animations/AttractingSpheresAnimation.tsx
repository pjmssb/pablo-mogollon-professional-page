import React, { useEffect, useRef, useState } from 'react';
import { CanvasFallback } from './CanvasFallback';

export const AttractingSpheresAnimation: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animationFrameRef = useRef<number>();
  const [contextFailed, setContextFailed] = useState<boolean>(false);
  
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
    
    // Physics parameters - Increased gravity from 10.0 to 25.0
    const G = 25.0; // Gravitational constant - increased for stronger attraction
    const sphereCount = 8;
    const spheres: {
      x: number;
      y: number;
      vx: number;
      vy: number;
      radius: number;
      mass: number;
      color: string;
    }[] = [];
    
    // Create spheres with random positions and velocities
    for (let i = 0; i < sphereCount; i++) {
      const radius = 15;
      const mass = 20;
      const randomHue = Math.floor(Math.random() * 360);
      
      spheres.push({
        x: Math.random() * (canvas.width - 2 * radius) + radius,
        y: Math.random() * (canvas.height - 2 * radius) + radius,
        vx: (Math.random() - 0.5) * 10,
        vy: (Math.random() - 0.5) * 10,
        radius,
        mass,
        color: `hsla(${randomHue}, 70%, 70%, 0.3)`
      });
    }
    
    const update = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      
      // Apply forces between spheres
      for (let i = 0; i < spheres.length; i++) {
        for (let j = i + 1; j < spheres.length; j++) {
          const dx = spheres[j].x - spheres[i].x;
          const dy = spheres[j].y - spheres[i].y;
          const distance = Math.sqrt(dx * dx + dy * dy);
          
          if (distance > 0) {
            const directionX = dx / distance;
            const directionY = dy / distance;
            let force = 0;
            
            // Calculating force based on distance
            if (distance >= 0.2 * spheres[i].radius) {
              // Attraction when far
              force = (G * spheres[i].mass * spheres[j].mass) / (distance * distance);
            } else if (distance <= (spheres[i].radius + spheres[j].radius)/4) {
              // Repulsion when too close
              force = -1 * G * spheres[i].mass * spheres[j].mass / (distance * distance);
            }
            
            // Apply force to velocities
            spheres[i].vx -= force * directionX / spheres[i].mass;
            spheres[i].vy -= force * directionY / spheres[i].mass;
            spheres[j].vx += force * directionX / spheres[j].mass;
            spheres[j].vy += force * directionY / spheres[j].mass;
          }
        }
      }
      
      // Update positions and handle boundaries
      for (const sphere of spheres) {
        sphere.x += sphere.vx;
        sphere.y += sphere.vy;
        
        // Boundary checks
        if (sphere.x - sphere.radius < 0) {
          sphere.x = sphere.radius;
          sphere.vx *= -0.8;
        } else if (sphere.x + sphere.radius > canvas.width) {
          sphere.x = canvas.width - sphere.radius;
          sphere.vx *= -0.8;
        }
        
        if (sphere.y - sphere.radius < 0) {
          sphere.y = sphere.radius;
          sphere.vy *= -0.8;
        } else if (sphere.y + sphere.radius > canvas.height) {
          sphere.y = canvas.height - sphere.radius;
          sphere.vy *= -0.8;
        }
        
        // Draw sphere
        ctx.beginPath();
        ctx.arc(sphere.x, sphere.y, sphere.radius, 0, Math.PI * 2);
        ctx.fillStyle = sphere.color;
        ctx.fill();
        
        // Draw subtle glow
        const gradient = ctx.createRadialGradient(
          sphere.x, sphere.y, sphere.radius * 0.5,
          sphere.x, sphere.y, sphere.radius * 2
        );
        gradient.addColorStop(0, sphere.color);
        gradient.addColorStop(1, "transparent");
        
        ctx.beginPath();
        ctx.arc(sphere.x, sphere.y, sphere.radius * 2, 0, Math.PI * 2);
        ctx.fillStyle = gradient;
        ctx.fill();
      }
      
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
    return <CanvasFallback message="Unable to render Attracting Spheres animation" />;
  }
  
  return (
    <canvas 
      ref={canvasRef} 
      className="fixed top-0 left-0 w-full h-full -z-10"
    />
  );
};

// For backwards compatibility
export const AttractingSpheres = AttractingSpheresAnimation;
