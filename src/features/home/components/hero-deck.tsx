"use client";

import Link from "next/link";
import { useEffect } from "react";
import {
  animate,
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useTransform,
  type MotionValue,
} from "framer-motion";
import type { LucideIcon } from "lucide-react";

export interface DeckCard {
  key: string;
  href: string;
  /** What kind of thing it is, e.g. "Book". */
  kind: string;
  title: string;
  icon: LucideIcon;
  face: React.ReactNode;
}

interface DeckCardViewProps {
  card: DeckCard;
  index: number;
  /** Distance from the middle of the deck, in cards. */
  offset: number;
  isDealt: boolean;
  /** 0 is a fan, 1 is a straight row. */
  straighten: MotionValue<number>;
}

function DeckCardView({ card, index, offset, isDealt, straighten }: DeckCardViewProps) {
  const reduceMotion = useReducedMotion();
  const dealt = useMotionValue(0);

  useEffect(() => {
    if (!isDealt) return;
    if (reduceMotion) {
      dealt.set(1);
      return;
    }
    const controls = animate(dealt, 1, {
      type: "spring",
      stiffness: 90,
      damping: 14,
      delay: 0.35 + index * 0.06,
    });
    return () => controls.stop();
  }, [dealt, index, isDealt, reduceMotion]);

  const transform = useTransform(() => {
    const deal = dealt.get();
    const row = reduceMotion ? 0 : straighten.get();
    const x = offset * deal * (0.92 + 0.08 * row);
    const y = offset * offset * 0.035 * deal * (1 - row);
    const tilt = (offset * 5 * deal + offset * 2.5 * (1 - deal)) * (1 - row);
    return `translate(calc(var(--step) * ${x}), calc(var(--card) * ${y})) rotate(${tilt}deg) scale(${1 - 0.16 * row})`;
  });

  return (
    <motion.li
      className="absolute top-0 left-1/2 ml-[calc(var(--card)/-2)] w-(--card) focus-within:z-10 hover:z-10"
      style={{ transform }}
    >
      <Link
        href={card.href}
        aria-label={`${card.kind}: ${card.title}`}
        draggable={false}
        className="focus-visible:outline-ring relative block aspect-[3/4] overflow-hidden rounded-2xl shadow-xl ring-4 ring-[#fffaf0] transition-transform duration-300 hover:-translate-y-4 focus-visible:-translate-y-4 focus-visible:outline-4 focus-visible:outline-offset-4 motion-reduce:transition-none"
      >
        {card.face}
        <span className="absolute top-2 left-2 flex items-center gap-1.5 rounded-full bg-[#fffaf0] p-1.5 text-xs font-semibold text-[#3b2a24] shadow-sm sm:px-2.5 sm:py-1">
          <card.icon className="size-3.5" />
          <span className="hidden sm:inline">{card.kind}</span>
        </span>
      </Link>
      <motion.p
        aria-hidden
        style={{ opacity: straighten }}
        className="mt-3 truncate text-center text-sm font-semibold motion-reduce:hidden max-sm:hidden"
      >
        {card.title}
      </motion.p>
    </motion.li>
  );
}

const STICKER =
  "absolute -top-4 z-10 rounded-full px-4 py-1.5 text-sm font-semibold shadow-md motion-safe:animate-in motion-safe:zoom-in-0 motion-safe:fade-in-0 motion-safe:fill-mode-both motion-safe:delay-1000 motion-safe:duration-500";

interface HeroDeckProps {
  cards: DeckCard[];
  /** The cards wait in a stack until this is true. */
  isDealt: boolean;
}

/** A stack of cards that deals into a fan, then straightens into a row on scroll. */
export function HeroDeck({ cards, isDealt }: HeroDeckProps) {
  const { scrollY } = useScroll();
  const straighten = useTransform(scrollY, [40, 320], [0, 1]);

  return (
    <div className="@container mx-auto w-full max-w-6xl">
      <div className="relative h-[calc(var(--card)*1.6+1.5rem)] [--card:44cqw] [--step:10.4cqw] sm:h-[calc(var(--card)*1.6+1rem)] sm:[--card:18cqw] sm:[--step:16.4cqw]">
        <span
          aria-hidden
          className={`${STICKER} left-0 -rotate-12 bg-[#1f6f78] text-white sm:left-[3%]`}
        >
          Story time
        </span>
        <span
          aria-hidden
          className={`${STICKER} right-0 rotate-12 bg-[#f0a24a] text-[#3b2a24] sm:right-[3%]`}
        >
          Game night
        </span>
        <ul aria-label="From our collections">
          {cards.map((card, index) => (
            <DeckCardView
              key={index}
              card={card}
              index={index}
              offset={index - (cards.length - 1) / 2}
              isDealt={isDealt}
              straighten={straighten}
            />
          ))}
        </ul>
      </div>
    </div>
  );
}
