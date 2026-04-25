/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useRef, useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'motion/react';

const GRID_SIZE = 20;
const INITIAL_SNAKE = [{ x: 10, y: 10 }];
const INITIAL_DIRECTION = { x: 1, y: 0 };
const TICK_RATE = 100;

interface SnakeGameProps {
  onScoreUpdate: (score: number) => void;
}

export default function SnakeGame({ onScoreUpdate }: SnakeGameProps) {
  const [snake, setSnake] = useState(INITIAL_SNAKE);
  const [food, setFood] = useState({ x: 15, y: 15 });
  const [direction, setDirection] = useState(INITIAL_DIRECTION);
  const [isGameOver, setIsGameOver] = useState(false);
  const [score, setScore] = useState(0);
  const [isPaused, setIsPaused] = useState(true);
  
  const gameLoopRef = useRef<number | null>(null);
  const lastTickRef = useRef<number>(0);

  const generateFood = useCallback((currentSnake: {x: number, y: number}[]) => {
    let newFood;
    while (true) {
      newFood = {
        x: Math.floor(Math.random() * GRID_SIZE),
        y: Math.floor(Math.random() * GRID_SIZE),
      };
      // Check if food is on snake
      if (!currentSnake.some(segment => segment.x === newFood.x && segment.y === newFood.y)) {
        break;
      }
    }
    return newFood;
  }, []);

  const resetGame = () => {
    setSnake(INITIAL_SNAKE);
    setDirection(INITIAL_DIRECTION);
    setFood({ x: 15, y: 15 });
    setIsGameOver(false);
    setScore(0);
    onScoreUpdate(0);
    setIsPaused(false);
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      switch (e.key) {
        case 'ArrowUp':
          if (direction.y === 0) setDirection({ x: 0, y: -1 });
          break;
        case 'ArrowDown':
          if (direction.y === 0) setDirection({ x: 0, y: 1 });
          break;
        case 'ArrowLeft':
          if (direction.x === 0) setDirection({ x: -1, y: 0 });
          break;
        case 'ArrowRight':
          if (direction.x === 0) setDirection({ x: 1, y: 0 });
          break;
        case ' ':
          if (isGameOver) resetGame();
          else setIsPaused(prev => !prev);
          break;
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [direction, isGameOver]);

  const moveSnake = useCallback(() => {
    if (isPaused || isGameOver) return;

    setSnake(prevSnake => {
      const head = prevSnake[0];
      const newHead = {
        x: (head.x + direction.x + GRID_SIZE) % GRID_SIZE,
        y: (head.y + direction.y + GRID_SIZE) % GRID_SIZE,
      };

      // Collision check with self
      if (prevSnake.some(segment => segment.x === newHead.x && segment.y === newHead.y)) {
        setIsGameOver(true);
        return prevSnake;
      }

      const newSnake = [newHead, ...prevSnake];

      // Food check
      if (newHead.x === food.x && newHead.y === food.y) {
        const newScore = score + 10;
        setScore(newScore);
        onScoreUpdate(newScore);
        setFood(generateFood(newSnake));
      } else {
        newSnake.pop();
      }

      return newSnake;
    });
  }, [direction, food, isPaused, isGameOver, score, generateFood, onScoreUpdate]);

  useEffect(() => {
    const update = (time: number) => {
      if (time - lastTickRef.current > TICK_RATE) {
        moveSnake();
        lastTickRef.current = time;
      }
      gameLoopRef.current = requestAnimationFrame(update);
    };

    gameLoopRef.current = requestAnimationFrame(update);
    return () => {
      if (gameLoopRef.current) cancelAnimationFrame(gameLoopRef.current);
    };
  }, [moveSnake]);

  return (
    <div className="relative w-[300px] h-[300px] md:w-[400px] md:h-[400px] bg-void-black border-2 border-neon-cyan/30 overflow-hidden shadow-[0_0_20px_rgba(0,255,255,0.1)]">
      {/* Grid Pattern */}
      <div className="absolute inset-0 opacity-10 pointer-events-none" 
           style={{ 
             backgroundImage: 'linear-gradient(rgba(0,255,255,0.2) 1px, transparent 1px), linear-gradient(90deg, rgba(0,255,255,0.2) 1px, transparent 1px)',
             backgroundSize: `${100/GRID_SIZE}% ${100/GRID_SIZE}%`
           }} 
      />

      {/* Snake and Food */}
      <div className="relative w-full h-full">
        {snake.map((segment, i) => (
          <motion.div
            key={`${i}-${segment.x}-${segment.y}`}
            className={`absolute ${i === 0 ? 'bg-neon-cyan shadow-[0_0_10px_#00ffff]' : 'bg-neon-cyan/60'}`}
            initial={false}
            animate={{
              left: `${(segment.x / GRID_SIZE) * 100}%`,
              top: `${(segment.y / GRID_SIZE) * 100}%`,
            }}
            transition={{ duration: TICK_RATE / 1000, ease: 'linear' }}
            style={{
              width: `${100/GRID_SIZE}%`,
              height: `${100/GRID_SIZE}%`,
              borderRadius: i === 0 ? '2px' : '1px'
            }}
          />
        ))}

        <motion.div
          className="absolute bg-neon-magenta shadow-[0_0_15px_#ff00ff]"
          animate={{
            left: `${(food.x / GRID_SIZE) * 100}%`,
            top: `${(food.y / GRID_SIZE) * 100}%`,
            scale: [1, 1.2, 1],
          }}
          transition={{ duration: 0.5, repeat: Infinity }}
          style={{
            width: `${100/GRID_SIZE}%`,
            height: `${100/GRID_SIZE}%`,
            borderRadius: '50%'
          }}
        />
      </div>

      {/* Overlays */}
      <AnimatePresence>
        {(isPaused || isGameOver) && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 z-20 flex items-center justify-center bg-void-black/80 backdrop-blur-sm"
          >
            <div className="text-center p-8 border border-neon-cyan/50 bg-void-black">
              <h2 className="text-2xl font-bold mb-4 glitch-text" data-text={isGameOver ? "TERMINATED" : "PAUSED"}>
                {isGameOver ? "TERMINATED" : "PAUSED"}
              </h2>
              {isGameOver && (
                <p className="text-neon-magenta mb-4 opacity-80">SCORE: {score}</p>
              )}
              <button 
                onClick={isGameOver ? resetGame : () => setIsPaused(false)}
                className="px-6 py-2 border border-neon-cyan hover:bg-neon-cyan hover:text-void-black transition-all duration-300 font-bold uppercase tracking-widest text-xs"
              >
                {isGameOver ? "REBOOT" : "RESUME"}
              </button>
              <p className="mt-4 text-[10px] opacity-40 uppercase tracking-tighter italic">PRESS [SPACE] TO TOGGLE</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="scanline" />
    </div>
  );
}
