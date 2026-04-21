import React, { useState, useEffect, useCallback, useRef } from 'react';

const GRID_SIZE = 20;
const INITIAL_SPEED = 120;

type Point = { x: number; y: number };

const generateFood = (snake: Point[]): Point => {
  let newFood;
  while (true) {
    newFood = {
      x: Math.floor(Math.random() * GRID_SIZE),
      y: Math.floor(Math.random() * GRID_SIZE),
    };
    if (!snake.some(segment => segment.x === newFood.x && segment.y === newFood.y)) break;
  }
  return newFood;
};

export default function SnakeGame() {
  const [snake, setSnake] = useState<Point[]>([{ x: 10, y: 10 }]);
  const [food, setFood] = useState<Point>({ x: 5, y: 5 });
  const [direction, setDirection] = useState<Point>({ x: 0, y: -1 });
  const [gameOver, setGameOver] = useState(false);
  const [score, setScore] = useState(0);
  const [highScore, setHighScore] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [hasStarted, setHasStarted] = useState(false);
  
  const containerRef = useRef<HTMLDivElement>(null);

  const resetGame = () => {
    setSnake([{ x: 10, y: 10 }]);
    setDirection({ x: 0, y: -1 });
    setFood(generateFood([{ x: 10, y: 10 }]));
    setGameOver(false);
    setScore(0);
    setHasStarted(false);
    setIsPaused(false);
    containerRef.current?.focus();
  };

  const handleKeyDown = useCallback(
    (e: KeyboardEvent) => {
      if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', ' '].includes(e.key)) {
        e.preventDefault();
      }

      if (gameOver) {
        if (e.key === 'Enter' || e.key === ' ') resetGame();
        return;
      }

      if (!hasStarted && ['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'w','a','s','d','W','A','S','D'].includes(e.key)) {
         setHasStarted(true);
      }

      switch (e.key) {
        case 'ArrowUp': case 'w': case 'W':
          if (direction.y !== 1) setDirection({ x: 0, y: -1 });
          break;
        case 'ArrowDown': case 's': case 'S':
          if (direction.y !== -1) setDirection({ x: 0, y: 1 });
          break;
        case 'ArrowLeft': case 'a': case 'A':
          if (direction.x !== 1) setDirection({ x: -1, y: 0 });
          break;
        case 'ArrowRight': case 'd': case 'D':
          if (direction.x !== -1) setDirection({ x: 1, y: 0 });
          break;
        case ' ':
          if (hasStarted) setIsPaused((p) => !p);
          break;
      }
    },
    [direction, gameOver, hasStarted]
  );

  useEffect(() => {
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handleKeyDown]);

  const moveSnake = useCallback(() => {
    if (gameOver || isPaused || !hasStarted) return;

    setSnake((prevSnake) => {
      const head = prevSnake[0];
      const newHead = { x: head.x + direction.x, y: head.y + direction.y };

      if (newHead.x < 0 || newHead.x >= GRID_SIZE || newHead.y < 0 || newHead.y >= GRID_SIZE) {
        setGameOver(true);
        if (score > highScore) setHighScore(score);
        return prevSnake;
      }

      if (prevSnake.some((segment) => segment.x === newHead.x && segment.y === newHead.y)) {
        setGameOver(true);
        if (score > highScore) setHighScore(score);
        return prevSnake;
      }

      const newSnake = [newHead, ...prevSnake];

      if (newHead.x === food.x && newHead.y === food.y) {
        setScore((s) => s + 10);
        setFood(generateFood(newSnake));
      } else {
        newSnake.pop();
      }

      return newSnake;
    });
  }, [direction, food, gameOver, isPaused, hasStarted, score, highScore]);

  useEffect(() => {
    const currentSpeed = Math.max(40, INITIAL_SPEED - Math.floor(score / 50) * 10);
    const interval = setInterval(moveSnake, currentSpeed);
    return () => clearInterval(interval);
  }, [moveSnake, score]);

  return (
    <div 
      className="flex flex-col h-full w-full items-center justify-center p-2 lg:p-4 bg-transparent relative overflow-hidden outline-none font-terminal"
      tabIndex={0}
      ref={containerRef}
    >
      {/* Header Info */}
      <div className="w-full flex justify-between items-center mb-6 px-4 z-10 max-w-lg border-4 border-[#00FFFF] bg-black py-4 shadow-[4px_4px_0_#FF00FF]">
        <div className="flex flex-col text-center px-4">
          <span className="text-xl uppercase text-[#FF00FF] font-pixel block mb-2">SCORE</span>
          <span className="text-4xl font-bold text-[#00FFFF]">{score.toString().padStart(5, '0')}</span>
        </div>
        <div className="w-2 h-12 bg-[#FF00FF]" />
        <div className="flex flex-col text-center px-4">
          <span className="text-xl uppercase text-[#FF00FF] font-pixel block mb-2">HIGH_SCORE</span>
          <span className="text-4xl font-bold text-[#00FFFF]">{highScore.toString().padStart(5, '0')}</span>
        </div>
      </div>

      {/* Game Board */}
      <div 
        className="border-4 border-[#FF00FF] w-[min(420px,100%)] aspect-square bg-black relative z-10 shadow-[8px_8px_0_#00FFFF]"
        style={{ display: 'grid', gridTemplateColumns: `repeat(${GRID_SIZE}, 1fr)`, gridTemplateRows: `repeat(${GRID_SIZE}, 1fr)` }}
      >
        {/* Hard grid overlay */}
        <div className="absolute inset-0 grid pointer-events-none" style={{ gridTemplateColumns: `repeat(${GRID_SIZE}, 1fr)`, gridTemplateRows: `repeat(${GRID_SIZE}, 1fr)`}}>
           <div className="border-[1px] border-[#00FFFF]/20 col-span-full row-span-full" style={{ backgroundImage: `linear-gradient(#00FFFF33 1px, transparent 1px), linear-gradient(90deg, #00FFFF33 1px, transparent 1px)`, backgroundSize: `${100/GRID_SIZE}% ${100/GRID_SIZE}%` }}></div>
        </div>

        {/* Draw Food */}
        <div
          className="bg-[#FF00FF] animate-pulse relative z-20 shadow-[0_0_15px_#FF00FF]"
          style={{ gridColumn: food.x + 1, gridRow: food.y + 1, margin: '2px' }}
        />

        {/* Draw Snake */}
        {snake.map((segment, index) => {
          const isHead = index === 0;
          return (
            <div
              key={`${segment.x}-${segment.y}-${index}`}
              className={isHead ? "bg-[#00FFFF] z-20 shadow-[0_0_10px_#00FFFF]" : "bg-[#00FFFF] opacity-80 z-10"}
              style={{ gridColumn: segment.x + 1, gridRow: segment.y + 1, margin: '1px' }}
            />
          );
        })}

        {/* Overlays */}
        {!hasStarted && !gameOver && (
          <div className="absolute inset-x-8 top-1/4 bg-black border-4 border-[#00FFFF] flex flex-col items-center justify-center p-6 z-30 shadow-[4px_4px_0_#FF00FF]">
            <h3 className="text-[#FF00FF] font-pixel text-xl sm:text-2xl mb-4 text-center glitch" data-text="AWAITING_INPUT">AWAITING_INPUT</h3>
            <p className="text-[#00FFFF] text-2xl uppercase animate-ping font-bold text-center">PRESS ANY KEY</p>
          </div>
        )}

        {isPaused && hasStarted && !gameOver && (
          <div className="absolute inset-x-12 top-1/3 bg-black border-4 border-[#FF00FF] flex items-center justify-center py-6 z-30 shadow-[4px_4px_0_#00FFFF]">
            <span className="text-[#00FFFF] font-pixel text-3xl tracking-widest uppercase">PAUSED</span>
          </div>
        )}

        {gameOver && (
          <div className="absolute inset-4 bg-black flex flex-col items-center justify-center border-4 border-[#FF00FF] z-30 screen-tear">
            <h3 className="text-[#00FFFF] font-pixel text-2xl sm:text-4xl mb-4 uppercase text-center glitch" data-text="FATAL_ERROR">FATAL_ERROR</h3>
            <p className="text-[#FF00FF] font-pixel text-xl mb-8 uppercase text-center bg-[#FF00FF]/20 px-4 py-2 border-2 border-[#FF00FF]">DATA: {score.toString().padStart(5, '0')}</p>
            <button 
              onClick={resetGame}
              className="px-8 py-4 border-4 border-[#00FFFF] text-[#00FFFF] bg-black hover:bg-[#00FFFF] hover:text-black transition-colors font-pixel uppercase text-xl shadow-[4px_4px_0_#FF00FF] active:translate-x-1 active:translate-y-1 active:shadow-none cursor-pointer"
            >
              REBOOT
            </button>
          </div>
        )}
      </div>
      
      <div className="mt-8 flex space-x-8 sm:space-x-16 z-10 font-pixel">
         <div className="text-center border-2 border-[#00FFFF] p-3 bg-black">
            <span className="text-[10px] sm:text-sm uppercase text-[#FF00FF] block mb-2">CLK_RATE</span>
            <span className="text-xl sm:text-2xl text-[#00FFFF]">{Math.round((INITIAL_SPEED / Math.max(40, INITIAL_SPEED - Math.floor(score / 50) * 10)) * 10) / 10}x</span>
         </div>
         <div className="text-center border-2 border-[#FF00FF] p-3 bg-black">
            <span className="text-[10px] sm:text-sm uppercase text-[#00FFFF] block mb-2">MEMORY</span>
            <span className="text-xl sm:text-2xl text-[#FF00FF]">{snake.length.toString().padStart(2, '0')}</span>
         </div>
      </div>
      <div className="mt-8 text-center text-[10px] sm:text-lg text-white uppercase font-pixel z-10 bg-black/80 px-4 py-3 border-2 border-[#00FFFF]">
         [W A S D] / [ARROWS] :: [SPACE] TO PAUSE
      </div>
    </div>
  );
}
