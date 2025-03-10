
import React, { useRef, useEffect } from "react";

const MazeAnimation: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    
    // Set canvas to full screen
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    
    // Maze generation parameters
    const cellSize = 40;
    const cols = Math.ceil(canvas.width / cellSize);
    const rows = Math.ceil(canvas.height / cellSize);
    const grid: { visited: boolean }[][] = [];
    const stack: { x: number, y: number }[] = [];
    
    // Initialize grid
    for (let y = 0; y < rows; y++) {
      grid[y] = [];
      for (let x = 0; x < cols; x++) {
        grid[y][x] = { visited: false };
      }
    }
    
    // Starting point
    let currentCell = { x: Math.floor(Math.random() * cols), y: Math.floor(Math.random() * rows) };
    grid[currentCell.y][currentCell.x].visited = true;
    stack.push(currentCell);
    
    const getNeighbors = (x: number, y: number) => {
      const neighbors = [];
      
      // Check in all 4 directions
      if (y > 0 && !grid[y-1][x].visited) neighbors.push({ x, y: y-1, dir: "up" });
      if (x < cols-1 && !grid[y][x+1].visited) neighbors.push({ x: x+1, y, dir: "right" });
      if (y < rows-1 && !grid[y+1][x].visited) neighbors.push({ x, y: y+1, dir: "down" });
      if (x > 0 && !grid[y][x-1].visited) neighbors.push({ x: x-1, y, dir: "left" });
      
      if (neighbors.length > 0) {
        const randomIndex = Math.floor(Math.random() * neighbors.length);
        return neighbors[randomIndex];
      }
      return null;
    };
    
    const drawMaze = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.strokeStyle = "rgba(200, 200, 255, 0.1)";
      ctx.lineWidth = 2;
      
      // Draw the maze
      for (let y = 0; y < rows; y++) {
        for (let x = 0; x < cols; x++) {
          if (grid[y][x].visited) {
            const posX = x * cellSize;
            const posY = y * cellSize;
            
            // Draw cell
            ctx.beginPath();
            ctx.rect(posX, posY, cellSize, cellSize);
            ctx.stroke();
          }
        }
      }
      
      // Highlight current cell
      if (currentCell) {
        ctx.fillStyle = "rgba(100, 100, 255, 0.05)";
        ctx.fillRect(
          currentCell.x * cellSize,
          currentCell.y * cellSize,
          cellSize,
          cellSize
        );
      }
    };
    
    const generateMaze = () => {
      if (stack.length > 0) {
        currentCell = stack[stack.length - 1];
        const neighbor = getNeighbors(currentCell.x, currentCell.y);
        
        if (neighbor) {
          grid[neighbor.y][neighbor.x].visited = true;
          stack.push(neighbor);
        } else {
          stack.pop();
        }
        drawMaze();
        requestAnimationFrame(generateMaze);
      } else {
        // Restart maze generation when complete
        setTimeout(() => {
          // Reset grid
          for (let y = 0; y < rows; y++) {
            for (let x = 0; x < cols; x++) {
              grid[y][x].visited = false;
            }
          }
          
          // New starting point
          currentCell = { x: Math.floor(Math.random() * cols), y: Math.floor(Math.random() * rows) };
          grid[currentCell.y][currentCell.x].visited = true;
          stack.push(currentCell);
          
          generateMaze();
        }, 2000);
      }
    };
    
    const handleResize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      drawMaze();
    };
    
    window.addEventListener("resize", handleResize);
    generateMaze();
    
    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, []);
  
  return (
    <canvas 
      ref={canvasRef} 
      className="fixed top-0 left-0 w-full h-full -z-10"
    />
  );
};

export default MazeAnimation;
