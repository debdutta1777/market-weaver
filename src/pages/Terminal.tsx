import { useState, useCallback, useEffect, useRef } from 'react';
import { ReactFlowProvider } from '@xyflow/react';
import { toast } from 'sonner';
import { Loader2 } from 'lucide-react';

import { TopNavBar } from '@/components/TopNavBar';
import { MarketCanvas } from '@/components/MarketCanvas';
import { BottomControls } from '@/components/BottomControls';
import { AnalysisSidebar } from '@/components/AnalysisSidebar';
import { MarketWatchlist } from '@/components/MarketWatchlist';
import { BreakingNewsTicker } from '@/components/BreakingNewsTicker';
import { fetchScenario, Scenario, ScenarioNode } from '@/data/scenarios';

const PLAY_INTERVAL_MS = 1000;
const MAX_HORIZON = 3;

export default function Index() {
  const [scenario, setScenario] = useState<Scenario | null>(null);
  const [selectedNode, setSelectedNode] = useState<ScenarioNode | null>(null);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [horizonLevel, setHorizonLevel] = useState(0);
  const [isLoading, setIsLoading] = useState(false);
  const playIntervalRef = useRef<NodeJS.Timeout | null>(null);

  // Auto-play through horizon levels
  useEffect(() => {
    if (isPlaying && scenario) {
      playIntervalRef.current = setInterval(() => {
        setHorizonLevel(prev => {
          const next = prev + 1;
          if (next > MAX_HORIZON) {
            setIsPlaying(false);
            return MAX_HORIZON;
          }
          return next;
        });
      }, PLAY_INTERVAL_MS);
    } else {
      if (playIntervalRef.current) {
        clearInterval(playIntervalRef.current);
        playIntervalRef.current = null;
      }
    }

    return () => {
      if (playIntervalRef.current) {
        clearInterval(playIntervalRef.current);
      }
    };
  }, [isPlaying, scenario]);

  const handleSearch = useCallback(async (query: string) => {
    setIsLoading(true);
    
    try {
      const found = await fetchScenario(query);
      
      if (found) {
        setScenario(found);
        setSelectedNode(null);
        setSidebarOpen(false);
        setIsPlaying(false);
        setHorizonLevel(0);
        toast.success(`Loaded: ${found.name}`, {
          description: found.description,
        });
      } else {
        toast.error('Scenario not found', {
          description: 'Try "Copper Shortage", "Chip Shortage", "Oil Price Spike", or "Interest Rate Hike"',
        });
      }
    } finally {
      setIsLoading(false);
    }
  }, []);

  const handleNodeClick = useCallback((node: ScenarioNode) => {
    setSelectedNode(node);
    setSidebarOpen(true);
  }, []);

  const handleCloseSidebar = useCallback(() => {
    setSidebarOpen(false);
    setSelectedNode(null);
  }, []);

  const handleHorizonChange = useCallback((value: number) => {
    setHorizonLevel(value);
  }, []);

  const handlePlayPause = useCallback(() => {
    setIsPlaying(prev => {
      if (!prev) {
        setHorizonLevel(current => current >= MAX_HORIZON ? 0 : current);
      }
      return !prev;
    });
  }, []);

  const handleReset = useCallback(() => {
    setIsPlaying(false);
    setHorizonLevel(0);
  }, []);

  return (
    <ReactFlowProvider>
      <div className="h-screen w-screen flex flex-col bg-background overflow-hidden">
        <TopNavBar onSearch={handleSearch} />

        <div className="flex-1 flex overflow-hidden relative">
          <MarketWatchlist
            scenario={scenario}
            horizonLevel={horizonLevel}
            onNodeSelect={handleNodeClick}
          />

          <MarketCanvas
            nodes={scenario?.nodes || []}
            edges={scenario?.edges || []}
            onNodeClick={handleNodeClick}
            horizonLevel={horizonLevel}
          />

          <AnalysisSidebar
            isOpen={sidebarOpen}
            onClose={handleCloseSidebar}
            selectedNode={selectedNode}
            scenario={scenario}
          />

          {/* Loading Overlay */}
          {isLoading && (
            <div className="absolute inset-0 flex items-center justify-center bg-background/80 backdrop-blur-sm z-20">
              <div className="flex flex-col items-center gap-3">
                <Loader2 className="h-8 w-8 animate-spin text-primary" />
                <p className="text-sm text-muted-foreground font-mono">Simulating market impact...</p>
              </div>
            </div>
          )}
        </div>

        <BottomControls
          onHorizonChange={handleHorizonChange}
          onPlayPause={handlePlayPause}
          onReset={handleReset}
          isPlaying={isPlaying}
          hasScenario={!!scenario}
          horizonLevel={horizonLevel}
        />

        <BreakingNewsTicker />
      </div>
    </ReactFlowProvider>
  );
}
