import { useState, useCallback, useRef, useEffect } from 'react';
import { Search, Activity } from 'lucide-react';
import { getScenarioSuggestions } from '@/data/scenarios';
import { toast } from 'sonner';

interface TopNavBarProps {
  onSearch: (query: string) => void;
}

export function TopNavBar({ onSearch }: TopNavBarProps) {
  const [query, setQuery] = useState('');
  const [suggestions, setSuggestions] = useState<string[]>([]);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [selectedIndex, setSelectedIndex] = useState(-1);
  const [isLiveMode, setIsLiveMode] = useState(true);
  const inputRef = useRef<HTMLInputElement>(null);
  const suggestionsRef = useRef<HTMLDivElement>(null);

  const handleToggleMode = useCallback(() => {
    setIsLiveMode(prev => !prev);
    toast.success('Data Source Switched');
  }, []);

  useEffect(() => {
    const newSuggestions = getScenarioSuggestions(query);
    setSuggestions(newSuggestions);
  }, [query]);

  const handleSubmit = useCallback((value?: string) => {
    const searchValue = value || query;
    if (searchValue.trim()) {
      onSearch(searchValue.trim());
      setShowSuggestions(false);
      setSelectedIndex(-1);
    }
  }, [query, onSearch]);

  const handleKeyDown = useCallback((e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      if (selectedIndex >= 0 && suggestions[selectedIndex]) {
        handleSubmit(suggestions[selectedIndex]);
      } else {
        handleSubmit();
      }
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      setSelectedIndex(prev => 
        prev < suggestions.length - 1 ? prev + 1 : prev
      );
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setSelectedIndex(prev => prev > -1 ? prev - 1 : -1);
    } else if (e.key === 'Escape') {
      setShowSuggestions(false);
      setSelectedIndex(-1);
    }
  }, [selectedIndex, suggestions, handleSubmit]);

  const handleSuggestionClick = useCallback((suggestion: string) => {
    setQuery(suggestion);
    handleSubmit(suggestion);
  }, [handleSubmit]);

  return (
    <header className="glass-panel px-6 py-4 flex items-center justify-between gap-6 z-50">
      {/* Logo */}
      <div className="flex items-center gap-3 flex-shrink-0">
        <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-primary to-primary/50 flex items-center justify-center">
          <Activity className="w-6 h-6 text-primary-foreground" />
        </div>
        <div>
          <h1 className="text-xl font-bold text-foreground tracking-tight">
            Market<span className="text-primary">-Weaver</span>
          </h1>
          <p className="text-xs text-muted-foreground">
            Supply Chain Intelligence
          </p>
        </div>
      </div>

      {/* Search Bar */}
      <div className="flex-1 max-w-2xl relative">
        <div className="relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onFocus={() => setShowSuggestions(true)}
            onBlur={() => setTimeout(() => setShowSuggestions(false), 200)}
            onKeyDown={handleKeyDown}
            placeholder="Simulate a Market Shock (e.g., 'Copper Shortage')..."
            className="w-full pl-12 pr-4 py-3 glow-input text-foreground placeholder:text-muted-foreground focus:outline-none"
          />
        </div>

        {/* Suggestions Dropdown */}
        {showSuggestions && suggestions.length > 0 && (
          <div 
            ref={suggestionsRef}
            className="absolute top-full left-0 right-0 mt-2 glass-panel py-2 z-50"
          >
            {suggestions.map((suggestion, index) => (
              <button
                key={suggestion}
                onClick={() => handleSuggestionClick(suggestion)}
                className={`w-full px-4 py-2.5 text-left text-sm transition-colors ${
                  index === selectedIndex 
                    ? 'bg-primary/20 text-primary' 
                    : 'text-foreground hover:bg-accent'
                }`}
              >
                <span className="font-medium">{suggestion}</span>
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Status Indicator */}
      <div className="flex items-center gap-3 flex-shrink-0">
        <button 
          onClick={handleToggleMode}
          className="flex items-center gap-2 px-4 py-2 rounded-full bg-secondary/50 border border-border hover:bg-secondary/70 transition-colors cursor-pointer"
        >
          <div className="relative w-2 h-2">
            <span className={`absolute inset-0 rounded-full ${isLiveMode ? 'bg-bullish' : 'bg-amber-500'} animate-ping opacity-75`} />
            <span className={`relative block w-2 h-2 rounded-full ${isLiveMode ? 'bg-bullish' : 'bg-amber-500'}`} />
          </div>
          <span className="text-sm font-medium text-muted-foreground">
            {isLiveMode ? 'Live Connection' : 'Simulation Mode'}
          </span>
        </button>
      </div>
    </header>
  );
}
