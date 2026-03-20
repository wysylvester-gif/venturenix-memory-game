/**
 * Venturenix LAB Memory Game — Home Page
 *
 * Design: Dark Glassmorphism × Emerald Tech
 * Background: #0F172A | Main: #10B981 | Cards: glassmorphism
 * Fonts: Poppins (title/card-back) | Inter (stats/buttons)
 * Layout: fixed top-bar + centered 3×4 grid
 */

import { useEffect, useRef, useState } from "react";
import "../styles/game.css";

// ─── Types ───────────────────────────────────────────────────────────────────

interface CardData {
  id: number;
  pairId: number;
  src: string;
  isFlipped: boolean;
  isMatched: boolean;
}

// ─── Initial Cards Definition ────────────────────────────────────────────────

const ANIMAL_IMAGES = [
  "/img/animal1.jpg",
  "/img/animal2.jpg",
  "/img/animal3.jpg",
  "/img/animal4.jpg",
  "/img/animal5.jpg",
  "/img/animal6.jpg",
];

function createShuffledCards(): CardData[] {
  const pairs: CardData[] = [];
  ANIMAL_IMAGES.forEach((src, idx) => {
    pairs.push({ id: idx * 2,     pairId: idx, src, isFlipped: false, isMatched: false });
    pairs.push({ id: idx * 2 + 1, pairId: idx, src, isFlipped: false, isMatched: false });
  });
  // Fisher-Yates shuffle
  for (let i = pairs.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [pairs[i], pairs[j]] = [pairs[j], pairs[i]];
  }
  return pairs;
}

// ─── Card Component ──────────────────────────────────────────────────────────

interface CardProps {
  card: CardData;
  onClick: (id: number) => void;
  disabled: boolean;
}

function Card({ card, onClick, disabled }: CardProps) {
  const handleClick = () => {
    if (!disabled && !card.isFlipped && !card.isMatched) {
      onClick(card.id);
    }
  };

  return (
    <div
      className={`card-wrapper${card.isFlipped || card.isMatched ? " flipped" : ""}${card.isMatched ? " matched" : ""}`}
      onClick={handleClick}
      role="button"
      aria-label={card.isFlipped || card.isMatched ? `Animal card ${card.pairId + 1}` : "Face-down card"}
      tabIndex={disabled || card.isFlipped || card.isMatched ? -1 : 0}
      onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") handleClick(); }}
    >
      <div className="card-inner">
        {/* Back face */}
        <div className="card-face card-back">
          <span className="card-back-text">Venturenix LAB</span>
        </div>
        {/* Front face */}
        <div className="card-face card-front">
          <img src={card.src} alt={`Animal ${card.pairId + 1}`} draggable={false} />
        </div>
      </div>
    </div>
  );
}

// ─── Main Game Component ──────────────────────────────────────────────────────

export default function Home() {
  const [cards, setCards] = useState<CardData[]>(() => createShuffledCards());
  const [attempts, setAttempts] = useState(0);
  const [matches, setMatches] = useState(0);

  // Use refs to track flipped cards and lock state without stale closures
  const flippedRef = useRef<number[]>([]);
  const isLockedRef = useRef(false);
  const flipBackTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Preload all images on mount
  useEffect(() => {
    ANIMAL_IMAGES.forEach((src) => {
      const img = new Image();
      img.src = src;
    });
  }, []);

  // Cleanup timer on unmount
  useEffect(() => {
    return () => {
      if (flipBackTimer.current) clearTimeout(flipBackTimer.current);
    };
  }, []);

  const handleCardClick = (id: number) => {
    if (isLockedRef.current) return;

    // Flip the clicked card face-up
    setCards((prev) => {
      const card = prev.find((c) => c.id === id);
      if (!card || card.isFlipped || card.isMatched) return prev;
      return prev.map((c) => (c.id === id ? { ...c, isFlipped: true } : c));
    });

    flippedRef.current = [...flippedRef.current, id];

    if (flippedRef.current.length === 2) {
      isLockedRef.current = true;
      setAttempts((a) => a + 1);

      const [firstId, secondId] = flippedRef.current;
      flippedRef.current = [];

      // We need to read the current cards state to compare pairIds
      setCards((prev) => {
        const first = prev.find((c) => c.id === firstId)!;
        const second = prev.find((c) => c.id === secondId)!;

        if (first.pairId === second.pairId) {
          // Match! Mark both as matched
          setMatches((m) => m + 1);
          isLockedRef.current = false;
          return prev.map((c) =>
            c.id === firstId || c.id === secondId
              ? { ...c, isFlipped: true, isMatched: true }
              : c
          );
        } else {
          // No match — flip back after 1000ms
          flipBackTimer.current = setTimeout(() => {
            setCards((current) =>
              current.map((c) =>
                c.id === firstId || c.id === secondId
                  ? { ...c, isFlipped: false }
                  : c
              )
            );
            isLockedRef.current = false;
          }, 1000);
          return prev;
        }
      });
    }
  };

  const handleNewGame = () => {
    if (flipBackTimer.current) clearTimeout(flipBackTimer.current);
    flippedRef.current = [];
    isLockedRef.current = false;
    setCards(createShuffledCards());
    setAttempts(0);
    setMatches(0);
  };

  const isGameComplete = matches === ANIMAL_IMAGES.length;

  return (
    <div className="game-root">
      {/* Top Stats Bar */}
      <header className="stats-bar">
        <div className="stats-group">
          <span className="stats-label">成功配對次數</span>
          <span className="stats-value">{matches}</span>
        </div>
        <div className="stats-divider" />
        <div className="stats-group">
          <span className="stats-label">嘗試配對次數</span>
          <span className="stats-value">{attempts}</span>
        </div>
        <button className="new-game-btn" onClick={handleNewGame}>
          新遊戲
        </button>
      </header>

      {/* Title */}
      <h1 className="game-title">Venturenix LAB Memory Game</h1>

      {/* Win Banner */}
      {isGameComplete && (
        <div className="win-banner">
          🎉 恭喜！你完成了記憶遊戲！共嘗試 {attempts} 次
        </div>
      )}

      {/* Card Grid */}
      <main className="card-grid">
        {cards.map((card) => (
          <Card
            key={card.id}
            card={card}
            onClick={handleCardClick}
            disabled={isLockedRef.current || card.isMatched}
          />
        ))}
      </main>
    </div>
  );
}
