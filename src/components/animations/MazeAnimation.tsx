import React, { useEffect, useRef, useState } from 'react';
import { CanvasFallback } from './CanvasFallback';

export const MazeAnimation: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animationFrameRef = useRef<number>();
  const [contextFailed, setContextFailed] = useState<boolean>(false);
  const [isDarkMode, setIsDarkMode] = useState<boolean>(false);

  useEffect(() => {
    // Check if dark mode is active
    const checkDarkMode = () => {
      const isDark = document.documentElement.classList.contains('dark');
      setIsDarkMode(isDark);
    };
    
    // Initial check
    checkDarkMode();
    
    // Set up a MutationObserver to detect theme changes
    const observer = new MutationObserver((mutations) => {
      mutations.forEach((mutation) => {
        if (mutation.attributeName === 'class') {
          checkDarkMode();
        }
      });
    });
    
    observer.observe(document.documentElement, { attributes: true });
    
    // Clean up observer on unmount
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) {
      setContextFailed(true);
      return;
    }

    const ctx = canvas.getContext('2d');
    if (!ctx) {
      setContextFailed(true);
      return;
    }

    // Set canvas size
    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    // Maze properties
    const cellSize = 40;
    const rows = Math.ceil(canvas.height / cellSize);
    const cols = Math.ceil(canvas.width / cellSize);
    
    // Create a maze grid data structure
    let mazeGrid = Array(rows).fill(null).map(() => 
      Array(cols).fill(null).map(() => ({
        drawDiagonal1: false, // top-left to bottom-right
        drawDiagonal2: false, // top-right to bottom-left
        active: false
      }))
    );
    
    // Generate initial maze pattern (non-animated)
    for (let i = 0; i < rows; i++) {
      for (let j = 0; j < cols; j++) {
        mazeGrid[i][j] = {
          drawDiagonal1: Math.random() > 0.5,
          drawDiagonal2: Math.random() > 0.5,
          active: false
        };
      }
    }
    
    // Initialize cells to animate (start with none active)
    let activeCells = 0;
    const maxActiveCells = Math.floor((rows * cols) * 0.02); // Reduced from 5% to 2% of cells active at once
    const animationSpeed = 500; // Increased from 120ms to 500ms between updates (much slower animation)
    let lastUpdateTime = 0;
    
    const drawMaze = (timestamp: number) => {
      // Clear canvas
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      
      // Adjust stroke color based on theme
      ctx.strokeStyle = isDarkMode ? 'rgba(255, 255, 255, 0.4)' : 'rgba(0, 0, 0, 0.4)';
      ctx.lineWidth = 2;
      
      // Draw the maze
      for (let i = 0; i < rows; i++) {
        for (let j = 0; j < cols; j++) {
          const cell = mazeGrid[i][j];
          const x = j * cellSize;
          const y = i * cellSize;
          
          // Draw diagonal lines if they exist
          if (cell.drawDiagonal1) {
            ctx.beginPath();
            ctx.moveTo(x, y);
            ctx.lineTo(x + cellSize, y + cellSize);
            ctx.stroke();
          }
          
          if (cell.drawDiagonal2) {
            ctx.beginPath();
            ctx.moveTo(x + cellSize, y);
            ctx.lineTo(x, y + cellSize);
            ctx.stroke();
          }
          
          // Highlight active cells with a slightly different color
          if (cell.active) {
            ctx.strokeStyle = isDarkMode ? 'rgba(200, 200, 255, 0.6)' : 'rgba(100, 100, 200, 0.6)';
            if (cell.drawDiagonal1) {
              ctx.beginPath();
              ctx.moveTo(x, y);
              ctx.lineTo(x + cellSize, y + cellSize);
              ctx.stroke();
            }
            if (cell.drawDiagonal2) {
              ctx.beginPath();
              ctx.moveTo(x + cellSize, y);
              ctx.lineTo(x, y + cellSize);
              ctx.stroke();
            }
            ctx.strokeStyle = isDarkMode ? 'rgba(255, 255, 255, 0.4)' : 'rgba(0, 0, 0, 0.4)';
          }
        }
      }
      
      // Update active cells at the specified interval
      if (timestamp - lastUpdateTime > animationSpeed) {
        // Reset currently active cells
        for (let i = 0; i < rows; i++) {
          for (let j = 0; j < cols; j++) {
            if (mazeGrid[i][j].active) {
              mazeGrid[i][j].active = false;
              
              // Randomly change the pattern (reduced probability)
              if (Math.random() > 0.85) { // Reduced from 30% to 15% chance to change
                mazeGrid[i][j].drawDiagonal1 = Math.random() > 0.5;
                mazeGrid[i][j].drawDiagonal2 = Math.random() > 0.5;
              }
            }
          }
        }
        
        // Activate new random cells
        activeCells = 0;
        while (activeCells < maxActiveCells) {
          const i = Math.floor(Math.random() * rows);
          const j = Math.floor(Math.random() * cols);
          
          if (!mazeGrid[i][j].active) {
            mazeGrid[i][j].active = true;
            activeCells++;
          }
        }
        
        lastUpdateTime = timestamp;
      }
      
      // Schedule next frame
      animationFrameRef.current = requestAnimationFrame(drawMaze);
    };
    
    // Start animation
    animationFrameRef.current = requestAnimationFrame(drawMaze);
    
    // Cleanup
    return () => {
      window.removeEventListener('resize', resizeCanvas);
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
      }
    };
  }, [isDarkMode]); // Re-run effect when dark mode changes

  if (contextFailed) {
    return <CanvasFallback message="Unable to render Maze animation" />;
  }

  return (
    <canvas
      ref={canvasRef}
      className="fixed top-0 left-0 w-full h-full -z-10"
    />
  );
};
