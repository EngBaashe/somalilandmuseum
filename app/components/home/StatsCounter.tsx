"use client";

import { useEffect, useState, useRef } from "react";
import { FiAward, FiUsers, FiClock } from "react-icons/fi";
import { useLanguage } from "@/app/components/LanguageProvider";

interface Stat {
  icon: "FiAward" | "FiUsers" | "FiClock";
  value: number;
  labelKey: string;
  suffix: string;
}

interface StatsCounterProps {
  stats: Stat[];
}

const iconMap = {
  FiAward,
  FiUsers,
  FiClock,
};

// Counter animation hook
const useCounter = (target: number, duration = 2000) => {
  const [count, setCount] = useState(0);
  useEffect(() => {
    let start = 0;
    const increment = target / (duration / 16);
    const timer = setInterval(() => {
      start += increment;
      if (start >= target) {
        setCount(target);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, 16);
    return () => clearInterval(timer);
  }, [target, duration]);
  return count;
};

// Intersection Observer hook
const useOnScreen = (ref: React.RefObject<HTMLElement | null>) => {
  const [isIntersecting, setIsIntersecting] = useState(false);
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => setIsIntersecting(entry.isIntersecting),
      { threshold: 0.1 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [ref]);
  return isIntersecting;
};

export default function StatsCounter({ stats }: StatsCounterProps) {
  const { t } = useLanguage();
  const statsRef = useRef<HTMLElement>(null);
  const visible = useOnScreen(statsRef);
  const [animated, setAnimated] = useState(false);

  useEffect(() => {
    if (visible && !animated) setAnimated(true);
  }, [visible, animated]);

  const counts = stats.map((stat) => ({
    ...stat,
    count: useCounter(animated ? stat.value : 0, 2000),
  }));

  return (
    <section ref={statsRef} className="py-16 md:py-20 bg-white border-b border-gray-100">
      <div className="container-custom">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 text-center">
          {counts.map((stat, idx) => {
            const Icon = iconMap[stat.icon];
            return (
              <div key={idx} className="flex flex-col items-center">
                <Icon className="text-4xl text-red-500 mb-3" />
                <div className="text-4xl md:text-5xl font-bold text-green-800">
                  {stat.count.toLocaleString()}
                  {stat.suffix}
                </div>
                <p className="text-gray-600 text-sm md:text-base mt-1">
                  {t(`stats.${stat.labelKey}`)}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}