import { useState } from 'react';
import { ChevronLeft, ChevronRight, TrendingUp, TrendingDown, Minus, BarChart3 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Scenario, ScenarioNode } from '@/data/scenarios';
import { cn } from '@/lib/utils';

interface MarketWatchlistProps {
  scenario: Scenario | null;
  horizonLevel: number;
  onNodeSelect?: (node: ScenarioNode) => void;
}

const HORIZON_TO_DEPTH: Record<number, number> = {
  0: 0, // T+0: Only trigger
  1: 1, // T+1 Month: Trigger + Primary
  2: 2, // T+3 Months: + Secondary
  3: 3, // T+6 Months: All
};

const IMPACT_LABELS: Record<string, string> = {
  'trigger': 'Trigger',
  'primary': 'Primary',
  'secondary': 'Secondary',
  'tertiary': 'Tertiary',
};

export function MarketWatchlist({ scenario, horizonLevel, onNodeSelect }: MarketWatchlistProps) {
  const [isCollapsed, setIsCollapsed] = useState(false);

  const maxDepth = HORIZON_TO_DEPTH[horizonLevel] ?? 3;

  // Filter stocks (exclude triggers) that are visible based on horizon
  const visibleStocks = scenario?.nodes.filter(node => {
    const depth = node.data.depth ?? 0;
    const isStock = node.data.ticker !== undefined;
    return isStock && depth <= maxDepth;
  }) || [];

  // Sort by impact (primary first, then by change magnitude)
  const sortedStocks = [...visibleStocks].sort((a, b) => {
    const depthA = a.data.depth ?? 0;
    const depthB = b.data.depth ?? 0;
    if (depthA !== depthB) return depthA - depthB;
    
    const changeA = Math.abs(parseFloat(a.data.change?.replace('%', '') || '0'));
    const changeB = Math.abs(parseFloat(b.data.change?.replace('%', '') || '0'));
    return changeB - changeA;
  });

  // Count by impact level
  const impactCounts = {
    up: sortedStocks.filter(s => s.data.trend === 'up').length,
    down: sortedStocks.filter(s => s.data.trend === 'down').length,
  };

  if (!scenario) return null;

  return (
    <aside 
      className={cn(
        "glass-panel overflow-hidden flex flex-col transition-all duration-300 ease-in-out",
        isCollapsed ? "w-12" : "w-72"
      )}
    >
      {/* Toggle Button */}
      <Button
        variant="ghost"
        size="icon"
        onClick={() => setIsCollapsed(!isCollapsed)}
        className={cn(
          "w-full h-10 rounded-none border-b border-border hover:bg-secondary/50",
          isCollapsed && "flex justify-center"
        )}
      >
        {isCollapsed ? (
          <ChevronRight className="w-4 h-4" />
        ) : (
          <div className="flex items-center justify-between w-full px-2">
            <div className="flex items-center gap-2">
              <BarChart3 className="w-4 h-4 text-primary" />
              <span className="text-sm font-medium">Watchlist</span>
            </div>
            <ChevronLeft className="w-4 h-4" />
          </div>
        )}
      </Button>

      {isCollapsed ? (
        // Collapsed: show icons only
        <div className="flex flex-col items-center gap-2 py-3">
          <div className="flex flex-col items-center gap-1">
            <div className="w-6 h-6 rounded-full bg-bearish/20 flex items-center justify-center">
              <TrendingDown className="w-3 h-3 text-bearish" />
            </div>
            <span className="text-xs font-mono text-bearish">{impactCounts.down}</span>
          </div>
          <div className="flex flex-col items-center gap-1">
            <div className="w-6 h-6 rounded-full bg-bullish/20 flex items-center justify-center">
              <TrendingUp className="w-3 h-3 text-bullish" />
            </div>
            <span className="text-xs font-mono text-bullish">{impactCounts.up}</span>
          </div>
        </div>
      ) : (
        // Expanded: full list
        <>
          {/* Summary Header */}
          <div className="flex items-center justify-between px-4 py-2 border-b border-border bg-secondary/30">
            <span className="text-xs text-muted-foreground">
              {sortedStocks.length} affected stocks
            </span>
            <div className="flex items-center gap-3">
              <span className="flex items-center gap-1 text-xs">
                <TrendingDown className="w-3 h-3 text-bearish" />
                <span className="text-bearish font-mono">{impactCounts.down}</span>
              </span>
              <span className="flex items-center gap-1 text-xs">
                <TrendingUp className="w-3 h-3 text-bullish" />
                <span className="text-bullish font-mono">{impactCounts.up}</span>
              </span>
            </div>
          </div>

          {/* Stock List */}
          <div className="flex-1 overflow-y-auto">
            {sortedStocks.map((stock, index) => {
              const isUp = stock.data.trend === 'up';
              const isDown = stock.data.trend === 'down';
              const impactType = stock.data.type || 'primary';

              return (
                <button
                  key={stock.id}
                  onClick={() => onNodeSelect?.(stock)}
                  className={cn(
                    "w-full flex items-center gap-3 px-4 py-3 text-left transition-colors",
                    "hover:bg-secondary/50 border-b border-border/50",
                    "opacity-0 animate-cascade"
                  )}
                  style={{ animationDelay: `${index * 50}ms` }}
                >
                  {/* Trend Icon */}
                  <div className={cn(
                    "w-8 h-8 rounded-lg flex items-center justify-center shrink-0",
                    isUp && "bg-bullish/20",
                    isDown && "bg-bearish/20",
                    !isUp && !isDown && "bg-secondary"
                  )}>
                    {isUp ? (
                      <TrendingUp className="w-4 h-4 text-bullish" />
                    ) : isDown ? (
                      <TrendingDown className="w-4 h-4 text-bearish" />
                    ) : (
                      <Minus className="w-4 h-4 text-muted-foreground" />
                    )}
                  </div>

                  {/* Stock Info */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-mono text-primary">
                        {stock.data.ticker}
                      </span>
                      <span className={cn(
                        "text-[10px] px-1.5 py-0.5 rounded uppercase font-medium",
                        impactType === 'primary' && "bg-primary/20 text-primary",
                        impactType === 'secondary' && "bg-secondary text-muted-foreground",
                        impactType === 'tertiary' && "bg-muted text-muted-foreground"
                      )}>
                        {IMPACT_LABELS[impactType]}
                      </span>
                    </div>
                    <span className="text-sm text-foreground truncate block">
                      {stock.data.label}
                    </span>
                  </div>

                  {/* Change */}
                  {stock.data.change && (
                    <span className={cn(
                      "text-sm font-mono font-medium shrink-0",
                      isUp && "text-bullish",
                      isDown && "text-bearish"
                    )}>
                      {stock.data.change}
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </>
      )}
    </aside>
  );
}
