import { memo } from 'react';

const HEADLINES = [
  "BREAKING: Copper futures surge 5% on supply fears...",
  "ALERT: Semiconductor shortage widens in Asia...",
  "AUTO SECTOR: Production halts expected in Q3...",
  "ENERGY: Brent Crude crosses $92/bbl...",
];

const BreakingNewsTicker = memo(() => {
  const tickerContent = HEADLINES.join(' | ');
  // Duplicate content for seamless loop
  const fullContent = `${tickerContent} | ${tickerContent} | ${tickerContent}`;

  return (
    <div className="h-8 bg-black border-t border-gray-700 flex items-center overflow-hidden flex-shrink-0">
      <div className="animate-marquee whitespace-nowrap font-mono text-sm text-[#00ff9d]">
        {fullContent}
      </div>
    </div>
  );
});

BreakingNewsTicker.displayName = 'BreakingNewsTicker';

export { BreakingNewsTicker };
