import React, { useEffect, useRef } from 'react';

const CELL_SIZE = 10;
// Increase grid contrast
const GRID_COLOR = 'rgba(128, 128, 128, 0.3)';
// Make cells more visible with higher opacity and brighter color
const CELL_COLOR = 'rgba(100, 200, 255, 0.9)';

// Well-known patterns
const PATTERNS = {
  gliderGun: [
    [0, 4], [0, 5], [1, 4], [1, 5], [10, 4], [10, 5], [10, 6],
    [11, 3], [11, 7], [12, 2], [12, 8], [13, 2], [13, 8], [14, 5],
    [15, 3], [15, 7], [16, 4], [16, 5], [16, 6], [17, 5], [20, 2],
    [20, 3], [20, 4], [21, 2], [21, 3], [21, 4], [22, 1], [22, 5],
    [24, 0], [24, 1], [24, 5], [24, 6], [34, 2], [34, 3], [35, 2], [35, 3]
  ],
  pulsar: [
    [2, 4], [2, 5], [2, 6], [2, 10], [2, 11], [2, 12],
    [4, 2], [4, 7], [4, 9], [4, 14],
    [5, 2], [5, 7], [5, 9], [5, 14],
    [6, 2], [6, 7], [6, 9], [6, 14],
    [7, 4], [7, 5], [7, 6], [7, 10], [7, 11], [7, 12],
    [9, 4], [9, 5], [9, 6], [9, 10], [9, 11], [9, 12],
    [10, 2], [10, 7], [10, 9], [10, 14],
    [11, 2], [11, 7], [11, 9], [11, 14],
    [12, 2], [12, 7], [12, 9], [12, 14],
    [14, 4], [14, 5], [14, 6], [14, 10], [14, 11], [14, 12]
  ],
  pentadecathlon: [
    [5, 7], [6, 7], [7, 6], [7, 8], [8, 7], [9, 7],
    [10, 7], [11, 7], [12, 6], [12, 8], [13, 7], [14, 7]
  ],
  spaceship: [
    [2, 0], [2, 3], [3, 4], [4, 0], [4, 4],
    [5, 1], [5, 2], [5, 3], [5, 4]
  ],
  beacon: [
    [1, 1], [1, 2], [2, 1], [2, 2],
    [3, 3], [3, 4], [4, 3], [4, 4]
  ]
};

export const GameOfLifeAnimation: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animationFrameRef = useRef<number>();
  const gridRef = useRef<boolean[][]>([]);
  
  const initGrid = (width: number, height: number) => {
    const grid: boolean[][] = Array(height).fill(null)
      .map(() => Array(width).fill(false));
    return grid;
  };

  const selectRandomPattern = () => {
    const patterns = Object.values(PATTERNS);
    const pattern = patterns[Math.floor(Math.random() * patterns.length)];
    return pattern;
  };

  const applyPattern = (grid: boolean[][], pattern: number[][]) => {
    const offsetX = Math.floor(grid[0].length / 2 - 10);
    const offsetY = Math.floor(grid.length / 2 - 10);
    
    pattern.forEach(([x, y]) => {
      if (grid[y + offsetY] && grid[y + offsetY][x + offsetX] !== undefined) {
        grid[y + offsetY][x + offsetX] = true;
      }
    });
  };

  const countNeighbors = (grid: boolean[][], x: number, y: number) => {
    let count = 0;
    for (let i = -1; i <= 1; i++) {
      for (let j = -1; j <= 1; j++) {
        if (i === 0 && j === 0) continue;
        const newY = y + i;
        const newX = x + j;
        if (newY >= 0 && newY < grid.length && newX >= 0 && newX < grid[0].length) {
          count += grid[newY][newX] ? 1 : 0;
        }
      }
    }
    return count;
  };

  const updateGrid = (grid: boolean[][]) => {
    const newGrid = grid.map(row => [...row]);
    
    for (let y = 0; y < grid.length; y++) {
      for (let x = 0; x < grid[y].length; x++) {
        const neighbors = countNeighbors(grid, x, y);
        if (grid[y][x]) {
          newGrid[y][x] = neighbors === 2 || neighbors === 3;
        } else {
          newGrid[y][x] = neighbors === 3;
        }
      }
    }
    
    return newGrid;
  };

  const draw = (ctx: CanvasRenderingContext2D, grid: boolean[][]) => {
    // Set black background for more contrast
    ctx.fillStyle = 'rgba(0, 0, 0, 0.2)';
    ctx.fillRect(0, 0, ctx.canvas.width, ctx.canvas.height);
    
    // Draw grid with thicker lines
    ctx.strokeStyle = GRID_COLOR;
    ctx.lineWidth = 0.5;
    
    // Draw cells with glow effect for better visibility
    ctx.fillStyle = CELL_COLOR;
    ctx.shadowColor = 'rgba(100, 200, 255, 0.5)';
    ctx.shadowBlur = 5;
    
    for (let y = 0; y < grid.length; y++) {
      for (let x = 0; x < grid[y].length; x++) {
        if (grid[y][x]) {
          ctx.fillRect(
            x * CELL_SIZE,
            y * CELL_SIZE,
            CELL_SIZE - 1,
            CELL_SIZE - 1
          );
        }
      }
    }
    
    // Reset shadow for next frame
    ctx.shadowBlur = 0;
  };

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      gridRef.current = initGrid(
        Math.floor(canvas.width / CELL_SIZE),
        Math.floor(canvas.height / CELL_SIZE)
      );
      applyPattern(gridRef.current, selectRandomPattern());
    };

    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    // Reset pattern every 10 minutes
    const resetInterval = setInterval(() => {
      gridRef.current = initGrid(
        Math.floor(canvas.width / CELL_SIZE),
        Math.floor(canvas.height / CELL_SIZE)
      );
      applyPattern(gridRef.current, selectRandomPattern());
    }, 600000);

    const update = () => {
      if (!ctx) return;
      
      gridRef.current = updateGrid(gridRef.current);
      draw(ctx, gridRef.current);
      animationFrameRef.current = requestAnimationFrame(update);
    };

    animationFrameRef.current = requestAnimationFrame(update);

    return () => {
      window.removeEventListener('resize', resizeCanvas);
      clearInterval(resetInterval);
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
      }
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 w-full h-full -z-10"
    />
  );
};