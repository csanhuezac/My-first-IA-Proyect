import { useEffect, useRef, useState, useCallback } from 'react';
import { Point, Direction } from '../types';
import { motion, AnimatePresence } from 'motion/react';
import { Trophy, RotateCcw, Play, Pause } from 'lucide-react';

const GRID_SIZE = 20;
const INITIAL_SPEED = 150;
const SPEED_INCREMENT = 2;

export default function SnakeGame() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [snake, setSnake] = useState<Point[]>([{ x: 10, y: 10 }]);
  const [food, setFood] = useState<Point>({ x: 5, y: 5 });
  const [direction, setDirection] = useState<Direction>('RIGHT');
  const [isGameOver, setIsGameOver] = useState(false);
  const [score, setScore] = useState(0);
  const [highScore, setHighScore] = useState(0);
  const [isPaused, setIsPaused] = useState(true);
  const [speed, setSpeed] = useState(INITIAL_SPEED);

  const spawnFood = useCallback((currentSnake: Point[]) => {
    let newFood: Point;
    while (true) {
      newFood = {
        x: Math.floor(Math.random() * GRID_SIZE),
        y: Math.floor(Math.random() * GRID_SIZE),
      };
      if (!currentSnake.some(segment => segment.x === newFood.x && segment.y === newFood.y)) {
        break;
      }
    }
    setFood(newFood);
  }, []);

  const resetGame = () => {
    setSnake([{ x: 10, y: 10 }]);
    spawnFood([{ x: 10, y: 10 }]);
    setDirection('RIGHT');
    setIsGameOver(false);
    setScore(0);
    setSpeed(INITIAL_SPEED);
    setIsPaused(false);
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      switch (e.key) {
        case 'ArrowUp':
          if (direction !== 'DOWN') setDirection('UP');
          break;
        case 'ArrowDown':
          if (direction !== 'UP') setDirection('DOWN');
          break;
        case 'ArrowLeft':
          if (direction !== 'RIGHT') setDirection('LEFT');
          break;
        case 'ArrowRight':
          if (direction !== 'LEFT') setDirection('RIGHT');
          break;
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [direction]);

  useEffect(() => {
    if (isGameOver || isPaused) return;

    const moveSnake = setInterval(() => {
      setSnake((prev) => {
        const head = prev[0];
        const newHead = { ...head };

        switch (direction) {
          case 'UP': newHead.y -= 1; break;
          case 'DOWN': newHead.y += 1; break;
          case 'LEFT': newHead.x -= 1; break;
          case 'RIGHT': newHead.x += 1; break;
        }

        // Check wall collision
        if (
          newHead.x < 0 || newHead.x >= GRID_SIZE ||
          newHead.y < 0 || newHead.y >= GRID_SIZE
        ) {
          setIsGameOver(true);
          return prev;
        }

        // Check self collision
        if (prev.some(segment => segment.x === newHead.x && segment.y === newHead.y)) {
          setIsGameOver(true);
          return prev;
        }

        const newSnake = [newHead, ...prev];

        // Check food
        if (newHead.x === food.x && newHead.y === food.y) {
          setScore(s => {
            const newScore = s + 10;
            if (newScore > highScore) setHighScore(newScore);
            return newScore;
          });
          setSpeed(s => Math.max(s - SPEED_INCREMENT, 50));
          spawnFood(newSnake);
        } else {
          newSnake.pop();
        }

        return newSnake;
      });
    }, speed);

    return () => clearInterval(moveSnake);
  }, [direction, food, isGameOver, isPaused, speed, spawnFood, highScore]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const cellSize = canvas.width / GRID_SIZE;

    // Clear board
    ctx.fillStyle = '#0f172a';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Grid details
    ctx.strokeStyle = 'rgba(0, 245, 255, 0.05)';
    ctx.lineWidth = 1;
    for (let i = 0; i < GRID_SIZE; i++) {
      ctx.beginPath();
      ctx.moveTo(i * cellSize, 0);
      ctx.lineTo(i * cellSize, canvas.height);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(0, i * cellSize);
      ctx.lineTo(canvas.width, i * cellSize);
      ctx.stroke();
    }

    // Draw snake
    snake.forEach((segment, index) => {
      const isHead = index === 0;
      ctx.fillStyle = isHead ? '#00f5ff' : '#00aab3';
      ctx.shadowBlur = isHead ? 10 : 0;
      ctx.shadowColor = '#00f5ff';
      
      // Rounded snake segments
      const x = segment.x * cellSize + 1;
      const y = segment.y * cellSize + 1;
      const r = isHead ? 4 : 2;
      const size = cellSize - 2;
      
      ctx.beginPath();
      ctx.roundRect(x, y, size, size, r);
      ctx.fill();
    });

    // Draw food
    ctx.shadowBlur = 15;
    ctx.shadowColor = '#ff00ff';
    ctx.fillStyle = '#ff00ff';
    ctx.beginPath();
    ctx.arc(
      food.x * cellSize + cellSize / 2,
      food.y * cellSize + cellSize / 2,
      cellSize / 3,
      0,
      Math.PI * 2
    );
    ctx.fill();
    ctx.shadowBlur = 0;

  }, [snake, food]);

  return (
    <div className="flex flex-col items-center gap-6 w-full max-w-xl mx-auto">
      {/* Game Header */}
      <div className="flex justify-between w-full px-4 items-center">
        <div className="flex items-center gap-3">
          <div className="p-2 glass neon-border rounded-lg">
            <Trophy className="w-5 h-5 text-[#00f5ff] neon-text" />
          </div>
          <div>
            <p className="text-[10px] uppercase tracking-widest text-[#00f5ff] opacity-70">High Score</p>
            <p className="font-mono text-xl font-bold">{highScore}</p>
          </div>
        </div>
        
        <div className="text-right">
          <p className="text-[10px] uppercase tracking-widest text-pink-500 opacity-70">Current Score</p>
          <p className="font-mono text-3xl font-bold neon-text-pink text-pink-500">{score}</p>
        </div>
      </div>

      {/* Game Window */}
      <div className="relative group">
        <div className="absolute -inset-1 bg-gradient-to-r from-[#00f5ff] to-pink-500 rounded-xl blur opacity-25 group-hover:opacity-40 transition duration-500"></div>
        <div className="relative glass neon-border p-2 rounded-xl overflow-hidden">
          <canvas
            ref={canvasRef}
            width={400}
            height={400}
            className="w-full aspect-square rounded-lg bg-slate-900/50"
          />

          {/* Overlays */}
          <AnimatePresence>
            {(isGameOver || isPaused) && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="absolute inset-0 flex items-center justify-center bg-slate-950/80 backdrop-blur-sm"
              >
                <div className="text-center p-8">
                  {isGameOver ? (
                    <>
                      <h2 className="text-4xl font-bold mb-2 text-pink-500 neon-text-pink">GAME OVER</h2>
                      <p className="text-slate-400 mb-6 font-mono">Final Score: {score}</p>
                      <button
                        onClick={resetGame}
                        className="flex items-center gap-2 mx-auto px-6 py-3 bg-pink-500 text-white rounded-full font-bold hover:scale-110 active:scale-95 transition-all shadow-[0_0_20px_rgba(236,72,153,0.4)]"
                      >
                        <RotateCcw className="w-5 h-5" />
                        TRY AGAIN
                      </button>
                    </>
                  ) : (
                    <>
                      <h2 className="text-4xl font-bold mb-8 text-[#00f5ff] neon-text tracking-tighter">NEON SNAKE</h2>
                      <button
                        onClick={() => setIsPaused(false)}
                        className="flex items-center gap-2 mx-auto px-8 py-4 bg-[#00f5ff] text-slate-950 rounded-full font-bold hover:scale-110 active:scale-95 transition-all shadow-[0_0_20px_rgba(0,245,255,0.4)]"
                      >
                        <Play className="w-6 h-6 fill-current" />
                        START GAME
                      </button>
                      <p className="mt-6 text-slate-500 text-xs font-mono uppercase tracking-widest">Use Arrow Keys to Move</p>
                    </>
                  )}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* Controls Overlay (Minimal indicator) */}
      {!isGameOver && !isPaused && (
        <button
          onClick={() => setIsPaused(true)}
          className="absolute top-4 right-4 glass p-2 rounded-full border border-slate-700 opacity-0 group-hover:opacity-100 transition-opacity"
        >
          <Pause className="w-4 h-4" />
        </button>
      )}
    </div>
  );
}
