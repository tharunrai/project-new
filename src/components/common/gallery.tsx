"use client";

import { motion, useTransform, useScroll, useSpring } from "framer-motion";
import { useRef, useEffect, useState } from "react";
import Image from "next/image";

interface CardType {
  url: string;
  title: string;
  id: number;
}

const ImageSlider = () => {
  const targetRef = useRef<HTMLDivElement | null>(null);
  const scrollRef = useRef<HTMLDivElement | null>(null);
  const [scrollRange, setScrollRange] = useState(0);
  const [viewportWidth, setViewportWidth] = useState(0);

  useEffect(() => {
    const calculateSizes = () => {
      if (scrollRef.current) {
        setScrollRange(scrollRef.current.scrollWidth);
      }
      setViewportWidth(window.innerWidth);
    };

    calculateSizes();
    window.addEventListener("resize", calculateSizes);
    return () => window.removeEventListener("resize", calculateSizes);
  }, []);

  const { scrollYProgress } = useScroll({
    target: targetRef,
  });

  // Math: Move the tray left by (Total Content Width - Viewport Width)
  // We don't need the +300 anymore because we calculate the exact scrollWidth
  const x = useTransform(scrollYProgress, [0, 0.8], [0, -(scrollRange - viewportWidth)]);
  const springX = useSpring(x, { stiffness: 50, damping: 20 });

  return (
    <section ref={targetRef} className="relative h-[400vh] bg-white">
      <div className="sticky top-0 flex h-screen items-center overflow-hidden">
        <motion.div
          ref={scrollRef}
          style={{ x: springX }}
          className="flex gap-8 px-[10vw]" // This is your starting offset
        >
          {cards.map((card) => (
            <Card card={card} key={card.id} />
          ))}
        </motion.div>

        {/* Brand Accent Progress Bar */}
        <div className="absolute bottom-10 left-1/2 w-1/2 -translate-x-1/2 h-1 bg-gray-100 rounded-full overflow-hidden">
          <motion.div
            style={{ scaleX: scrollYProgress }}
            className="h-full bg-[#0a54a5] origin-left"
          />
        </div>
      </div>
    </section>
  );
};

const Card = ({ card }: { card: CardType }) => {
  return (
    <div className="group relative h-[250px] w-[200px] md:w-[350px] flex-shrink-0 overflow-hidden rounded-3xl bg-neutral-100 shadow-xl">
      {/* Changed from <Image /> to <img> */}
      <img
        src={card.url}
        alt={card.title}
        className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
      />
      <div className="absolute inset-0 z-10 flex flex-col justify-end bg-gradient-to-t from-black/90 via-black/20 to-transparent p-6 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
        <p className="font-['Outfit'] text-[10px] font-medium uppercase tracking-[0.2em] text-blue-400">
          Gallery
        </p>
        <p className="font-['Outfit'] text-xl font-bold text-white">
          {card.title}
        </p>
      </div>
    </div>
  );
};

export default ImageSlider;

const cards: CardType[] = [
  { url: "https://images.unsplash.com/photo-1506744038136-46273834b3fb", title: "Cultural Event", id: 1 },
  { url: "https://images.unsplash.com/photo-1511576661531-b3837da1266c", title: "Annual Meet", id: 2 },
  { url: "https://images.unsplash.com/photo-1540575467063-178a50c2df87", title: "Workshop 2024", id: 3 },
  { url: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f", title: "Team Building", id: 4 },
  { url: "https://images.unsplash.com/photo-1505373877841-8d25f7d46678", title: "Tech Summit", id: 5 },
  { url: "https://images.unsplash.com/photo-1475721027785-f74eccf877e2", title: "Guest Lecture", id: 6 },
  { url: "https://images.unsplash.com/photo-1531050171651-a3a4ca0b7145", title: "Exhibition", id: 7 },
];