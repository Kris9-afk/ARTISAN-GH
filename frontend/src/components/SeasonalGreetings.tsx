import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { CalendarDays, Gift, Sparkles } from 'lucide-react';

const snowflakes = Array.from({ length: 28 }, (_, index) => ({
  left: `${(index * 37) % 100}%`,
  delay: `${-((index * 7) % 19)}s`,
  duration: `${10 + ((index * 11) % 13)}s`,
  size: `${9 + ((index * 5) % 10)}px`,
}));

export function SeasonalSnow() {
  if (new Date().getMonth() !== 11) return null;

  return (
    <div className="seasonal-snow" aria-hidden="true">
      {snowflakes.map((flake, index) => (
        <span
          key={index}
          className="snowflake"
          style={{
            left: flake.left,
            animationDelay: flake.delay,
            animationDuration: flake.duration,
            fontSize: flake.size,
          }}
        >
          ❄
        </span>
      ))}
    </div>
  );
}

function ChristmasGreetingPopup() {
  const [visible, setVisible] = useState(true);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    const timer = window.setTimeout(() => setVisible(false), 4200);
    return () => window.clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <>
          <motion.div
            key="christmas-backdrop"
            className="fixed inset-0 z-[80] bg-black/35"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, transition: { duration: reduceMotion ? 0 : 0.5 } }}
            aria-hidden="true"
          />
          <motion.aside
            key="christmas-popup"
            initial={reduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.55, rotate: -8 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            exit={reduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.82, y: 30 }}
            transition={reduceMotion
              ? { duration: 0.2 }
              : { type: 'spring', stiffness: 180, damping: 14, delay: 0.15 }}
            className="fixed left-1/2 top-1/2 z-[81] w-[min(460px,calc(100vw-2rem))] -translate-x-1/2 -translate-y-1/2 rounded-[34px] border border-[#fcd116]/60 bg-gradient-to-br from-[#0b3d2e] to-[#041f17] px-8 py-10 text-center text-white shadow-[0_30px_100px_-20px_rgba(0,0,0,.7)] sm:px-12 sm:py-12"
            aria-label="Christmas greeting from ARTISAN-GH"
            role="status"
          >
            <motion.span
              className="text-9xl leading-none"
              animate={reduceMotion ? undefined : { y: [0, -12, 0], rotate: [0, 3, -3, 0] }}
              transition={reduceMotion ? undefined : { duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
              aria-hidden="true"
            >
              🎄
            </motion.span>
            <p className="mt-5 font-display text-3xl font-black text-[#fcd116]">
              {new Date().getDate() === 25 ? 'Merry Christmas!' : 'Season’s Greetings!'}
            </p>
            <p className="mx-auto mt-3 max-w-xs text-base leading-relaxed text-white/75">
              Wishing you joy, warmth and a wonderful festive season.
            </p>
            <motion.div
              className="mt-7 text-xs font-extrabold uppercase tracking-[0.24em] text-[#fcd116]"
              animate={reduceMotion ? undefined : { opacity: [0.55, 1, 0.55] }}
              transition={reduceMotion ? undefined : { duration: 1.6, repeat: Infinity }}
            >
              From ARTISAN-GH · Ghana
            </motion.div>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}

function easterDates(year: number) {
  const a = year % 19;
  const b = Math.floor(year / 100);
  const c = year % 100;
  const d = Math.floor(b / 4);
  const e = b % 4;
  const f = Math.floor((b + 8) / 25);
  const g = Math.floor((b - f + 1) / 3);
  const h = (19 * a + b - d - g + 15) % 30;
  const i = Math.floor(c / 4);
  const k = c % 4;
  const l = (32 + 2 * e + 2 * i - h - k) % 7;
  const m = Math.floor((a + 11 * h + 22 * l) / 451);
  const month = Math.floor((h + l - 7 * m + 114) / 31);
  const day = ((h + l - 7 * m + 114) % 31) + 1;
  const easter = new Date(year, month - 1, day);
  const goodFriday = new Date(easter);
  goodFriday.setDate(easter.getDate() - 2);
  const easterMonday = new Date(easter);
  easterMonday.setDate(easter.getDate() + 1);
  return { goodFriday, easterMonday };
}

function sameDate(left: Date, month: number, day: number) {
  return left.getMonth() === month && left.getDate() === day;
}

function isFirstFridayInDecember(date: Date) {
  if (date.getMonth() !== 11) return false;
  const first = new Date(date.getFullYear(), 11, 1);
  const offset = (5 - first.getDay() + 7) % 7;
  return date.getDate() === 1 + offset;
}

export function GhanaHolidayGreeting() {
  const today = new Date();
  const { goodFriday, easterMonday } = easterDates(today.getFullYear());

  let greeting: string | null = null;
  let message = '';

  if (sameDate(today, 0, 1)) {
    greeting = 'Happy New Year!';
    message = 'May the new year bring progress, good health and successful projects.';
  } else if (sameDate(today, 0, 7)) {
    greeting = 'Happy Constitution Day!';
    message = 'Wishing you a peaceful Ghana Constitution Day.';
  } else if (sameDate(today, 2, 6)) {
    greeting = 'Happy Independence Day!';
    message = 'Celebrating Ghana’s freedom, unity and bright future.';
  } else if (today.toDateString() === goodFriday.toDateString()) {
    greeting = 'Happy Good Friday!';
    message = 'Wishing you a reflective and peaceful Good Friday.';
  } else if (today.toDateString() === easterMonday.toDateString()) {
    greeting = 'Happy Easter Monday!';
    message = 'Wishing you joy and continued blessings this Easter.';
  } else if (sameDate(today, 4, 1)) {
    greeting = 'Happy May Day!';
    message = 'Medaase to all workers helping Ghana grow.';
  } else if (sameDate(today, 7, 4)) {
    greeting = 'Happy Founders’ Day!';
    message = 'Honouring Ghana’s founding leaders and the people shaping our future.';
  } else if (sameDate(today, 8, 21)) {
    greeting = 'Happy Kwame Nkrumah Memorial Day!';
    message = 'Remembering a great Ghanaian leader and his legacy.';
  } else if (isFirstFridayInDecember(today)) {
    greeting = 'Happy Farmers’ Day!';
    message = 'Medaase to Ghana’s hardworking farmers and food producers.';
  } else if (sameDate(today, 11, 25)) {
    greeting = 'Merry Christmas!';
    message = 'May this festive season bring warmth, joy and trusted help when you need it.';
  } else if (sameDate(today, 11, 26)) {
    greeting = 'Happy Boxing Day!';
    message = 'Wishing you and your family a joyful festive holiday.';
  } else if (today.getMonth() === 11) {
    greeting = 'Season’s Greetings!';
    message = 'Merry Christmas and best wishes for a Happy New Year.';
  }

  if (!greeting) return null;
  if (today.getMonth() === 11) return <ChristmasGreetingPopup />;

  return (
    <aside className="mx-auto max-w-7xl px-4 pt-6 sm:px-6" aria-label="Ghana holiday greeting">
      <div className="flex items-center gap-3 rounded-2xl border border-[#e8a90c]/30 bg-[#fdf0c9] px-4 py-3 text-[#062a1f]">
        <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-[#0b3d2e] text-[#fcd116]">
          {today.getMonth() === 11 ? <Gift size={18} /> : today.getMonth() === 3 ? <Sparkles size={18} /> : <CalendarDays size={18} />}
        </span>
        <p className="text-sm leading-relaxed">
          <strong className="font-extrabold">{greeting}</strong>{' '}
          <span className="text-[#062a1f]/65">{message}</span>
        </p>
      </div>
    </aside>
  );
}
