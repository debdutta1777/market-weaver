import { useCallback, useEffect, useState } from 'react';
import { Play, Pause, RotateCcw } from 'lucide-react';
import { Slider } from '@/components/ui/slider';
import { Button } from '@/components/ui/button';

interface BottomControlsProps {
  onHorizonChange: (value: number) => void;
  onPlayPause: () => void;
  onReset: () => void;
  isPlaying: boolean;
  hasScenario: boolean;
  horizonLevel: number;
}

const HORIZON_LABELS = [
  'T+0 (Immediate)',
  'T+1 Month',
  'T+3 Months',
  'T+6 Months'
];

export function BottomControls({ 
  onHorizonChange, 
  onPlayPause, 
  onReset,
  isPlaying,
  hasScenario,
  horizonLevel
}: BottomControlsProps) {
  const [horizonValue, setHorizonValue] = useState([horizonLevel]);

  // Sync with external state
  useEffect(() => {
    setHorizonValue([horizonLevel]);
  }, [horizonLevel]);

  const handleSliderChange = useCallback((value: number[]) => {
    setHorizonValue(value);
    onHorizonChange(value[0]);
  }, [onHorizonChange]);

  return (
    <div className="glass-panel px-6 py-4 flex items-center gap-8">
      {/* Play/Reset Controls */}
      <div className="flex items-center gap-2">
        <Button
          variant="outline"
          size="icon"
          onClick={onPlayPause}
          disabled={!hasScenario}
          className="w-10 h-10 rounded-full bg-primary/20 border-primary/30 hover:bg-primary/30 disabled:opacity-50"
        >
          {isPlaying ? (
            <Pause className="w-5 h-5 text-primary" />
          ) : (
            <Play className="w-5 h-5 text-primary ml-0.5" />
          )}
        </Button>
        <Button
          variant="outline"
          size="icon"
          onClick={onReset}
          disabled={!hasScenario}
          className="w-10 h-10 rounded-full bg-secondary/50 border-border hover:bg-accent disabled:opacity-50"
        >
          <RotateCcw className="w-4 h-4 text-muted-foreground" />
        </Button>
      </div>

      {/* Impact Horizon Slider */}
      <div className="flex-1 max-w-xl">
        <div className="flex items-center justify-between mb-3">
          <label className="text-sm font-medium text-foreground">
            Impact Horizon
          </label>
          <span className="text-sm font-mono text-primary">
            {HORIZON_LABELS[horizonValue[0]]}
          </span>
        </div>
        <div className="relative">
          <Slider
            value={horizonValue}
            onValueChange={handleSliderChange}
            max={3}
            step={1}
            disabled={!hasScenario}
            className="w-full"
          />
          {/* Step labels */}
          <div className="flex justify-between mt-2">
            {HORIZON_LABELS.map((label, index) => (
              <span 
                key={label}
                className={`text-xs ${
                  index === horizonValue[0] 
                    ? 'text-primary font-medium' 
                    : 'text-muted-foreground'
                }`}
              >
                {label.split(' ')[0]}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Market Hours Display */}
      <div className="flex flex-col items-end text-right">
        <span className="text-xs text-muted-foreground">NSE Market Hours</span>
        <span className="text-sm font-mono text-foreground">09:15 - 15:30 IST</span>
        <span className="text-xs text-bullish font-medium">MARKET OPEN</span>
      </div>
    </div>
  );
}
