import React, { useEffect, useRef, useState } from 'react';
import { CanvasFallback } from './CanvasFallback';

interface Obstacle {
  x: number;
  y: number;
  width: number;
  height: number;
  color: string;
}

interface Vector {
  x: number;
  y: number;
  score?: number;
}

export const PacmanMazeAnimation: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animationFrameRef = useRef<number>();
  const [contextFailed, setContextFailed] = useState<boolean>(false);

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

    // Pacman properties
    let pacmanX = 50;
    let pacmanY = 50;
    const pacmanRadius = 15;
    let mouthAngle = 0;
    let mouthOpen = true;
    
    // Pacman velocity and direction
    let pacmanVx = 1.5;
    let pacmanVy = 0;
    const pacmanSpeed = 1.5;
    let pacmanDirection = 0; // 0: right, 1: down, 2: left, 3: up

    // Ghost properties
    let ghostX = 0;
    let ghostY = 0;
    const ghostRadius = 15;
    const ghostSpeed = 2;
    let ghostTargetX = pacmanX;
    let ghostTargetY = pacmanY;
    let ghostAvoidanceMode = false;
    let avoidanceTimer = 0;
    const avoidanceDuration = 50; // How long ghost stays in avoidance mode

    // Set ghost initial position to bottom right corner
    const resetGhostPosition = () => {
      ghostX = canvas.width - ghostRadius * 3;
      ghostY = canvas.height - ghostRadius * 3;
    };
    
    // Reset pacman position to top left
    const resetPacmanPosition = () => {
      pacmanX = pacmanRadius * 3;
      pacmanY = pacmanRadius * 3;
      pacmanDirection = 0; // Right
      pacmanVx = pacmanSpeed;
      pacmanVy = 0;
    };

    // Obstacles
    let obstacles: Obstacle[] = [];
    
    // Create obstacles based on canvas size
    const createObstacles = () => {
      const obstacleColor = 'rgba(0, 0, 255, 0.5)'; // Semi-transparent blue
      
      // Calculate positions based on canvas dimensions for responsive layout
      const width = canvas.width;
      const height = canvas.height;
      
      obstacles = [
        // Top left obstacle
        {
          x: width * 0.2,
          y: height * 0.2,
          width: width * 0.1,
          height: height * 0.1,
          color: obstacleColor
        },
        // Top right obstacle
        {
          x: width * 0.7,
          y: height * 0.2,
          width: width * 0.1,
          height: height * 0.1,
          color: obstacleColor
        },
        // Center obstacle
        {
          x: width * 0.45,
          y: height * 0.45,
          width: width * 0.1,
          height: height * 0.1,
          color: obstacleColor
        },
        // Bottom left obstacle
        {
          x: width * 0.2,
          y: height * 0.7,
          width: width * 0.1,
          height: height * 0.1,
          color: obstacleColor
        },
        // Bottom right obstacle
        {
          x: width * 0.7,
          y: height * 0.7,
          width: width * 0.1,
          height: height * 0.1,
          color: obstacleColor
        },
        // Vertical center obstacle
        {
          x: width * 0.45,
          y: height * 0.25,
          width: width * 0.05,
          height: height * 0.2,
          color: obstacleColor
        }
      ];
    };
    
    // Collision detection function
    const checkCollision = (x: number, y: number, radius: number, obstacle: Obstacle): boolean => {
      // Find the closest point to the circle within the rectangle
      const closestX = Math.max(obstacle.x, Math.min(x, obstacle.x + obstacle.width));
      const closestY = Math.max(obstacle.y, Math.min(y, obstacle.y + obstacle.height));
      
      // Calculate the distance between the circle's center and this closest point
      const distanceX = x - closestX;
      const distanceY = y - closestY;
      
      // If the distance is less than the circle's radius, collision detected
      return (distanceX * distanceX + distanceY * distanceY) < (radius * radius);
    };
    
    // Check for collision along a path
    const checkPathCollision = (startX: number, startY: number, endX: number, endY: number, radius: number): boolean => {
      // Check a few points along the path for collisions
      const steps = 5;
      for (let i = 0; i <= steps; i++) {
        const t = i / steps;
        const x = startX + (endX - startX) * t;
        const y = startY + (endY - startY) * t;
        
        // Check collision with any obstacle
        for (const obstacle of obstacles) {
          if (checkCollision(x, y, radius, obstacle)) {
            return true;
          }
        }
      }
      return false;
    };
    
    // Find an obstacle-free direction for the ghost
    const findAvoidanceDirection = (fromX: number, fromY: number, desiredX: number, desiredY: number): Vector => {
      const directions: Vector[] = [
        { x: 1, y: 0 },    // right
        { x: 0.7, y: 0.7 }, // down-right
        { x: 0, y: 1 },    // down
        { x: -0.7, y: 0.7 }, // down-left
        { x: -1, y: 0 },   // left
        { x: -0.7, y: -0.7 }, // up-left
        { x: 0, y: -1 },   // up
        { x: 0.7, y: -0.7 }  // up-right
      ];

      // Prefer directions closer to desired direction
      const desiredDx = desiredX - fromX;
      const desiredDy = desiredY - fromY;
      const desiredLength = Math.sqrt(desiredDx * desiredDx + desiredDy * desiredDy);
      const desiredDir = { 
        x: desiredLength > 0 ? desiredDx / desiredLength : 0, 
        y: desiredLength > 0 ? desiredDy / desiredLength : 0 
      };
      
      // Score each direction by dot product with desired direction
      directions.forEach(dir => {
        dir.score = dir.x * desiredDir.x + dir.y * desiredDir.y;
      });
      
      // Sort directions from most to least desirable
      directions.sort((a, b) => (b.score || 0) - (a.score || 0));
      
      // Find first direction without obstacles
      for (const dir of directions) {
        const targetX = fromX + dir.x * ghostSpeed * 10; // Look ahead 10 steps
        const targetY = fromY + dir.y * ghostSpeed * 10;
        
        if (!checkPathCollision(fromX, fromY, targetX, targetY, ghostRadius)) {
          return { x: dir.x, y: dir.y };
        }
      }
      
      // If all directions have obstacles, return random direction
      const randomIndex = Math.floor(Math.random() * directions.length);
      return directions[randomIndex];
    };
    
    const drawObstacles = () => {
      obstacles.forEach(obstacle => {
        ctx.fillStyle = obstacle.color;
        ctx.fillRect(obstacle.x, obstacle.y, obstacle.width, obstacle.height);
        
        // Add a subtle border
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.3)';
        ctx.lineWidth = 2;
        ctx.strokeRect(obstacle.x, obstacle.y, obstacle.width, obstacle.height);
      });
    };
    
    const updatePacmanMovement = () => {
      // Update pacman's position based on velocity
      pacmanX += pacmanVx;
      pacmanY += pacmanVy;
      
      // Check for collisions with screen boundaries
      if (pacmanX < pacmanRadius) {
        pacmanX = pacmanRadius;
        // Bounce/change direction
        changePacmanDirection();
      } else if (pacmanX > canvas.width - pacmanRadius) {
        pacmanX = canvas.width - pacmanRadius;
        // Bounce/change direction
        changePacmanDirection();
      }
      
      if (pacmanY < pacmanRadius) {
        pacmanY = pacmanRadius;
        // Bounce/change direction
        changePacmanDirection();
      } else if (pacmanY > canvas.height - pacmanRadius) {
        pacmanY = canvas.height - pacmanRadius;
        // Bounce/change direction
        changePacmanDirection();
      }
      
      // Handle obstacle collisions
      handlePacmanCollisions();
    };
    
    const changePacmanDirection = () => {
      // Choose a new direction
      const possibleDirections = [];
      
      // Check which directions are not blocked by obstacles
      // Right
      if (!checkPathCollision(pacmanX, pacmanY, pacmanX + pacmanSpeed * 10, pacmanY, pacmanRadius) && 
          pacmanX + pacmanRadius + pacmanSpeed * 10 < canvas.width) {
        possibleDirections.push(0);
      }
      // Down
      if (!checkPathCollision(pacmanX, pacmanY, pacmanX, pacmanY + pacmanSpeed * 10, pacmanRadius) && 
          pacmanY + pacmanRadius + pacmanSpeed * 10 < canvas.height) {
        possibleDirections.push(1);
      }
      // Left
      if (!checkPathCollision(pacmanX, pacmanY, pacmanX - pacmanSpeed * 10, pacmanY, pacmanRadius) && 
          pacmanX - pacmanRadius - pacmanSpeed * 10 > 0) {
        possibleDirections.push(2);
      }
      // Up
      if (!checkPathCollision(pacmanX, pacmanY, pacmanX, pacmanY - pacmanSpeed * 10, pacmanRadius) && 
          pacmanY - pacmanRadius - pacmanSpeed * 10 > 0) {
        possibleDirections.push(3);
      }
      
      // If there are possible directions, choose one that's not the current direction
      if (possibleDirections.length > 0) {
        let newDirection;
        
        // Try to avoid choosing the opposite direction
        const filtered = possibleDirections.filter(dir => Math.abs(dir - pacmanDirection) !== 2);
        
        if (filtered.length > 0) {
          // Choose a random direction from filtered list
          newDirection = filtered[Math.floor(Math.random() * filtered.length)];
        } else {
          // If only opposite direction is available, use it
          newDirection = possibleDirections[Math.floor(Math.random() * possibleDirections.length)];
        }
        
        pacmanDirection = newDirection;
        
        // Update velocity based on new direction
        switch (pacmanDirection) {
          case 0: // Right
            pacmanVx = pacmanSpeed;
            pacmanVy = 0;
            break;
          case 1: // Down
            pacmanVx = 0;
            pacmanVy = pacmanSpeed;
            break;
          case 2: // Left
            pacmanVx = -pacmanSpeed;
            pacmanVy = 0;
            break;
          case 3: // Up
            pacmanVx = 0;
            pacmanVy = -pacmanSpeed;
            break;
        }
      } else {
        // If no direction is available, reverse direction
        pacmanVx = -pacmanVx;
        pacmanVy = -pacmanVy;
        
        // Update direction
        if (pacmanVx > 0) pacmanDirection = 0;
        else if (pacmanVx < 0) pacmanDirection = 2;
        else if (pacmanVy > 0) pacmanDirection = 1;
        else pacmanDirection = 3;
      }
    };
    
    const handlePacmanCollisions = () => {
      // Prevent Pacman from going through obstacles
      let collisionDetected = false;
      
      obstacles.forEach(obstacle => {
        if (checkCollision(pacmanX, pacmanY, pacmanRadius, obstacle)) {
          collisionDetected = true;
          
          // Simple collision response - push back out of the obstacle
          // Calculate center of the obstacle
          const obstacleX = obstacle.x + obstacle.width / 2;
          const obstacleY = obstacle.y + obstacle.height / 2;
          
          // Direction from obstacle to pacman
          const dx = pacmanX - obstacleX;
          const dy = pacmanY - obstacleY;
          
          // Normalize direction
          const length = Math.sqrt(dx * dx + dy * dy);
          const normalizedDx = dx / length;
          const normalizedDy = dy / length;
          
          // Push pacman outside the collision
          const pushDistance = pacmanRadius + Math.min(obstacle.width, obstacle.height) / 2 - length;
          if (pushDistance > 0) {
            pacmanX += normalizedDx * pushDistance;
            pacmanY += normalizedDy * pushDistance;
          }
        }
      });
      
      // If collision was detected, change direction
      if (collisionDetected) {
        changePacmanDirection();
      }
      
      // Occasionally change direction randomly (5% chance per frame)
      if (Math.random() < 0.005) {
        changePacmanDirection();
      }
    };
    
    const updateGhostMovement = () => {
      // Direct path to Pacman
      const directPath = !checkPathCollision(ghostX, ghostY, pacmanX, pacmanY, ghostRadius);
      
      // If the ghost has direct line of sight to Pacman and not in avoidance mode
      if (directPath && !ghostAvoidanceMode) {
        ghostTargetX = pacmanX;
        ghostTargetY = pacmanY;
      } 
      // If path is blocked or in avoidance mode
      else {
        // If just entering avoidance mode
        if (!ghostAvoidanceMode) {
          ghostAvoidanceMode = true;
          avoidanceTimer = 0;
          
          // Find a good direction to move in
          const avoidDir = findAvoidanceDirection(ghostX, ghostY, pacmanX, pacmanY);
          
          // Set a target point in that direction
          const avoidDistance = 100; // Target point distance
          ghostTargetX = ghostX + avoidDir.x * avoidDistance;
          ghostTargetY = ghostY + avoidDir.y * avoidDistance;
        }
        
        // Update avoidance timer
        avoidanceTimer++;
        
        // If the ghost has been in avoidance mode long enough
        if (avoidanceTimer > avoidanceDuration) {
          ghostAvoidanceMode = false;
        }
      }
      
      // Move ghost towards current target
      const dx = ghostTargetX - ghostX;
      const dy = ghostTargetY - ghostY;
      const distance = Math.sqrt(dx * dx + dy * dy);
      
      if (distance > 0) {
        // Move towards target
        ghostX += (dx / distance) * ghostSpeed;
        ghostY += (dy / distance) * ghostSpeed;
        
        // Check for collisions with obstacles
        for (const obstacle of obstacles) {
          if (checkCollision(ghostX, ghostY, ghostRadius, obstacle)) {
            // Calculate center of the obstacle
            const obstacleX = obstacle.x + obstacle.width / 2;
            const obstacleY = obstacle.y + obstacle.height / 2;
            
            // Direction from obstacle to ghost
            const odx = ghostX - obstacleX;
            const ody = ghostY - obstacleY;
            
            // Normalize direction
            const oLength = Math.sqrt(odx * odx + ody * ody);
            const normalizedDx = odx / oLength;
            const normalizedDy = ody / oLength;
            
            // Push ghost outside the collision
            const pushDistance = ghostRadius + Math.min(obstacle.width, obstacle.height) / 2 - oLength;
            if (pushDistance > 0) {
              ghostX += normalizedDx * pushDistance;
              ghostY += normalizedDy * pushDistance;
              
              // Enter avoidance mode when hitting an obstacle
              ghostAvoidanceMode = true;
              avoidanceTimer = 0;
              
              // Find a new direction
              const avoidDir = findAvoidanceDirection(ghostX, ghostY, pacmanX, pacmanY);
              const avoidDistance = 100;
              ghostTargetX = ghostX + avoidDir.x * avoidDistance;
              ghostTargetY = ghostY + avoidDir.y * avoidDistance;
            }
          }
        }
      }
    };

    const animate = () => {
      // Clear canvas
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      
      // Draw obstacles
      drawObstacles();
      
      // Update Pacman's position
      updatePacmanMovement();

      // Draw Pacman facing the direction of movement
      let pacmanRotation = 0;
      if (pacmanVx > 0) pacmanRotation = 0;
      else if (pacmanVx < 0) pacmanRotation = Math.PI;
      else if (pacmanVy > 0) pacmanRotation = Math.PI / 2;
      else pacmanRotation = -Math.PI / 2;
      
      ctx.beginPath();
      ctx.fillStyle = 'yellow';
      ctx.arc(
        pacmanX,
        pacmanY,
        pacmanRadius,
        pacmanRotation + (mouthAngle * Math.PI) / 180,
        pacmanRotation + ((360 - mouthAngle) * Math.PI) / 180
      );
      ctx.lineTo(pacmanX, pacmanY);
      ctx.fill();

      // Animate mouth
      if (mouthOpen) {
        mouthAngle += 2;
        if (mouthAngle >= 45) mouthOpen = false;
      } else {
        mouthAngle -= 2;
        if (mouthAngle <= 0) mouthOpen = true;
      }

      // Update ghost position with smart avoidance
      updateGhostMovement();

      // Draw Ghost
      ctx.beginPath();
      ctx.fillStyle = ghostAvoidanceMode ? 'purple' : 'red'; // Change color in avoidance mode
      // Ghost body
      ctx.arc(ghostX, ghostY - ghostRadius, ghostRadius, Math.PI, 0, false);
      ctx.lineTo(ghostX + ghostRadius, ghostY + ghostRadius);
      ctx.lineTo(ghostX - ghostRadius, ghostY + ghostRadius);
      ctx.fill();

      // Store the animation frame ID for cleanup
      animationFrameRef.current = requestAnimationFrame(animate);
    };

    // Handle manual Pacman direction change
    const handleKeyDown = (e: KeyboardEvent) => {
      switch (e.key) {
        case 'ArrowUp':
          pacmanDirection = 3;
          pacmanVx = 0;
          pacmanVy = -pacmanSpeed;
          break;
        case 'ArrowDown':
          pacmanDirection = 1;
          pacmanVx = 0;
          pacmanVy = pacmanSpeed;
          break;
        case 'ArrowLeft':
          pacmanDirection = 2;
          pacmanVx = -pacmanSpeed;
          pacmanVy = 0;
          break;
        case 'ArrowRight':
          pacmanDirection = 0;
          pacmanVx = pacmanSpeed;
          pacmanVy = 0;
          break;
      }
    };
    
    // Set canvas size
    const handleResize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      // Re-create obstacles when resizing
      createObstacles();
      // Reset positions
      resetGhostPosition();
      resetPacmanPosition();
    };
    
    handleResize();
    window.addEventListener('resize', handleResize);
    window.addEventListener('keydown', handleKeyDown);
    
    // Initialize obstacles and positions
    createObstacles();
    resetGhostPosition();
    resetPacmanPosition();
    
    // Start animation
    animationFrameRef.current = requestAnimationFrame(animate);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('resize', handleResize);
      // Cancel any ongoing animation frame on unmount
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
      }
    };
  }, []);

  if (contextFailed) {
    return <CanvasFallback message="Unable to render Pacman Maze animation" />;
  }

  return (
    <canvas
      ref={canvasRef}
      className="fixed top-0 left-0 w-full h-full -z-10"
    />
  );
};