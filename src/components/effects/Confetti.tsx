"use client";

import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

const CONFETTI_COLORS = ["#19D3FF", "#BB86FC", "#03DAC6", "#F4C152", "#E57373"];
const CONFETTI_COUNT = 50;

interface ConfettiPiece {
  id: number;
  color: string;
  left: string;
  top: string;
  transform: string;
  animationDuration: string;
  animationDelay: string;
}

const Confetti = ({ active }: { active: boolean }) => {
  const [pieces, setPieces] = useState<ConfettiPiece[]>([]);

  useEffect(() => {
    if (active) {
      const newPieces = Array.from({ length: CONFETTI_COUNT }, (_, i) => {
        const angle = Math.random() * 360;
        const radius = Math.random() * window.innerWidth * 0.5;
        const startX = window.innerWidth / 2 + Math.cos(angle) * radius;
        const startY = window.innerHeight / 2 + Math.sin(angle) * radius;

        return {
          id: i,
          color: CONFETTI_COLORS[i % CONFETTI_COLORS.length],
          left: `${startX}px`,
          top: `${startY}px`,
          transform: `rotate(${Math.random() * 360}deg)`,
          animationDuration: `${Math.random() * 2 + 3}s`,
          animationDelay: `${Math.random() * 0.5}s`,
        };
      });
      setPieces(newPieces);
    } else {
      const timer = setTimeout(() => setPieces([]), 4000); // Wait for animation to finish
      return () => clearTimeout(timer);
    }
  }, [active]);

  if (!pieces.length) return null;

  return (
    <div
      className={cn(
        "fixed inset-0 w-full h-full pointer-events-none z-[100] overflow-hidden",
        active ? "opacity-100" : "opacity-0 transition-opacity duration-1000"
      )}
      aria-hidden="true"
    >
      {pieces.map((piece) => (
        <div
          key={piece.id}
          className="absolute w-2 h-4 animate-confetti-fall"
          style={{
            backgroundColor: piece.color,
            left: piece.left,
            top: piece.top,
            transform: piece.transform,
            animationDuration: piece.animationDuration,
            animationDelay: piece.animationDelay,
            opacity: active ? 1 : 0,
          }}
        />
      ))}
    </div>
  );
};

export default Confetti;
