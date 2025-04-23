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
    
    // Physics parameters
    const G = 25.0; // Gravitational constant - increased for stronger attraction
    const sphereCount = 8;
    const centerAttractor = {
      x: canvas.width / 2,
      y: canvas.height / 2,
      mass: 10, // Mass of M/2
      radius: 5, // Small visible radius for the attractor
    };
    const spheres: {
      x: number;
      y: number;
      vx: number;
      vy: number;
      radius: number;
      mass: number;
      color: string;
      boosted?: boolean; // Add this property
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

    // Function to boost a random sphere
    const boostRandomSphere = () => {
      const randomIndex = Math.floor(Math.random() * spheres.length);
      const sphere = spheres[randomIndex];
      
      // Reset any previously boosted spheres
      spheres.forEach(s => s.boosted = false);
      
      // Boost the selected sphere
      sphere.boosted = true;
      sphere.vx *= 3;
      sphere.vy *= 3;
      sphere.color = `hsla(${Math.floor(Math.random() * 360)}, 100%, 50%, 0.5)`;
      
      // Reset the boost after 2 seconds
      setTimeout(() => {
        if (sphere.boosted) {
          sphere.vx /= 3;
          sphere.vy /= 3;
          sphere.boosted = false;
          sphere.color = `hsla(${Math.floor(Math.random() * 360)}, 70%, 70%, 0.3)`;
        }
      }, 2000);
    };

    // Function to boost all spheres
    const boostAllSpheres = () => {
      spheres.forEach(sphere => {
        // Boost the sphere
        sphere.vx *= 2;
        sphere.vy *= 2;
        sphere.boosted = true;
        sphere.color = `hsla(${Math.floor(Math.random() * 360)}, 100%, 50%, 0.5)`;
      });
      
      // Reset the boost after 2 seconds
      setTimeout(() => {
        spheres.forEach(sphere => {
          if (sphere.boosted) {
            sphere.vx /= 2;
            sphere.vy /= 2;
            sphere.boosted = false;
            sphere.color = `hsla(${Math.floor(Math.random() * 360)}, 70%, 70%, 0.3)`;
          }
        });
      }, 2000);
    };

    // Set up the interval for boosting - changed to 15000ms (15 seconds)
    const boostInterval = setInterval(boostAllSpheres, 15000);
    
    const update = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      
      // Draw center attractor
      ctx.beginPath();
      ctx.arc(centerAttractor.x, centerAttractor.y, centerAttractor.radius, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(255, 255, 255, 0.5)';
      ctx.fill();

      // Draw subtle glow for attractor
      const attractorGlow = ctx.createRadialGradient(
        centerAttractor.x, centerAttractor.y, centerAttractor.radius,
        centerAttractor.x, centerAttractor.y, centerAttractor.radius * 4
      );
      attractorGlow.addColorStop(0, 'rgba(255, 255, 255, 0.3)');
      attractorGlow.addColorStop(1, 'transparent');
      ctx.fillStyle = attractorGlow;
      ctx.fill();
      
      // Apply forces between spheres and center attractor
      for (const sphere of spheres) {
        const dx = centerAttractor.x - sphere.x;
        const dy = centerAttractor.y - sphere.y;
        const distance = Math.sqrt(dx * dx + dy * dy);
        
        if (distance > 0) {
          const directionX = dx / distance;
          const directionY = dy / distance;
          
          // Calculate attraction force to center
          const force = (G * centerAttractor.mass * sphere.mass) / (distance * distance);
          
          // Apply force from center attractor
          sphere.vx += force * directionX / sphere.mass;
          sphere.vy += force * directionY / sphere.mass;
        }
      }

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
        const glowRadius = sphere.boosted ? sphere.radius * 3 : sphere.radius * 2;
        const gradient = ctx.createRadialGradient(
          sphere.x, sphere.y, sphere.radius * 0.5,
          sphere.x, sphere.y, glowRadius
        );
        gradient.addColorStop(0, sphere.color);
        gradient.addColorStop(1, "transparent");
        
        ctx.beginPath();
        ctx.arc(sphere.x, sphere.y, glowRadius, 0, Math.PI * 2);
        ctx.fillStyle = gradient;
        ctx.fill();
      }
      
      // Store the animation frame ID for cleanup
      animationFrameRef.current = requestAnimationFrame(update);
    };
    
    const handleResize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      // Update center attractor position on resize
      centerAttractor.x = canvas.width / 2;
      centerAttractor.y = canvas.height / 2;
    };
    
    window.addEventListener("resize", handleResize);
    // Start the animation and store the ID
    animationFrameRef.current = requestAnimationFrame(update);
    
    return () => {
      window.removeEventListener("resize", handleResize);
      clearInterval(boostInterval); // Clean up the interval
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
