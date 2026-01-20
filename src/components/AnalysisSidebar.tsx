import { useState } from 'react';
import { X, TrendingDown, TrendingUp, Lightbulb, LinkIcon, ChevronRight, Download, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { ScenarioNode, Scenario } from '@/data/scenarios';
import { toast } from 'sonner';

interface AnalysisSidebarProps {
  isOpen: boolean;
  onClose: () => void;
  selectedNode: ScenarioNode | null;
  scenario: Scenario | null;
}

export function AnalysisSidebar({ isOpen, onClose, selectedNode, scenario }: AnalysisSidebarProps) {
  const [isDownloading, setIsDownloading] = useState(false);

  const handleDownloadReport = async () => {
    setIsDownloading(true);
    await new Promise(resolve => setTimeout(resolve, 2000));
    toast.success('Analysis Report (PDF) downloaded successfully.');
    setIsDownloading(false);
  };

  if (!isOpen || !selectedNode) return null;

  const nodeData = selectedNode.data;
  const isUp = nodeData.trend === 'up';
  const isDown = nodeData.trend === 'down';
  const isTrigger = nodeData.type === 'trigger';

  // Find connected nodes (second-order effects)
  const connectedNodes = scenario?.nodes.filter(n => {
    return scenario.edges.some(e => 
      (e.source === selectedNode.id && e.target === n.id) ||
      (e.target === selectedNode.id && e.source === n.id)
    );
  }) || [];

  return (
    <aside className="w-80 glass-panel overflow-hidden flex flex-col animate-in slide-in-from-right duration-300">
      {/* Header */}
      <div className="flex items-center justify-between p-4 border-b border-border">
        <h2 className="font-semibold text-foreground">Analysis</h2>
        <Button
          variant="ghost"
          size="icon"
          onClick={onClose}
          className="w-8 h-8 text-muted-foreground hover:text-foreground"
        >
          <X className="w-4 h-4" />
        </Button>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto p-4 space-y-6">
        {/* Primary Victim Section */}
        <section>
          <h3 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-3 flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-primary" />
            {isTrigger ? 'Trigger Event' : 'Primary Victim'}
          </h3>
          <div className="glass-panel p-4">
            {nodeData.ticker && (
              <span className="text-xs font-mono text-muted-foreground block mb-1">
                {nodeData.ticker}
              </span>
            )}
            <h4 className="text-lg font-bold text-foreground mb-2">
              {nodeData.label}
            </h4>
            
            {!isTrigger && nodeData.change && (
              <div className={`inline-flex items-center gap-1.5 ${
                isUp ? 'badge-bullish' : 'badge-bearish'
              } text-sm mb-3`}>
                {isUp ? (
                  <TrendingUp className="w-4 h-4" />
                ) : (
                  <TrendingDown className="w-4 h-4" />
                )}
                <span className="font-mono">{nodeData.change}</span>
              </div>
            )}

            {nodeData.sector && (
              <div className="flex items-center gap-2 text-sm text-muted-foreground mb-2">
                <span className="px-2 py-0.5 bg-secondary rounded text-xs">
                  {nodeData.sector}
                </span>
              </div>
            )}

            {nodeData.description && (
              <p className="text-sm text-muted-foreground leading-relaxed">
                {nodeData.description}
              </p>
            )}
          </div>
        </section>

        {/* Second-Order Effects */}
        {connectedNodes.length > 0 && (
          <section>
            <h3 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-3 flex items-center gap-2">
              <LinkIcon className="w-3 h-3" />
              Connected Effects ({connectedNodes.length})
            </h3>
            <div className="space-y-2">
              {connectedNodes.map(node => (
                <div 
                  key={node.id}
                  className="flex items-center justify-between p-3 bg-secondary/50 rounded-lg hover:bg-secondary transition-colors"
                >
                  <div className="flex-1 min-w-0">
                    <span className="text-xs font-mono text-muted-foreground block">
                      {node.data.ticker || 'Event'}
                    </span>
                    <span className="text-sm font-medium text-foreground truncate block">
                      {node.data.label}
                    </span>
                  </div>
                  {node.data.change && (
                    <span className={`text-xs font-mono ${
                      node.data.trend === 'up' ? 'text-bullish' : 'text-bearish'
                    }`}>
                      {node.data.change}
                    </span>
                  )}
                  <ChevronRight className="w-4 h-4 text-muted-foreground ml-2" />
                </div>
              ))}
            </div>
          </section>
        )}

        {/* AI Insight */}
        <section>
          <h3 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-3 flex items-center gap-2">
            <Lightbulb className="w-3 h-3" />
            AI Insight
          </h3>
          
          {/* AI Confidence Badge */}
          <div className="flex items-center gap-2 mb-3">
            <span className="px-2 py-1 bg-primary/20 text-primary text-xs rounded-full font-medium font-mono">
              AI Confidence: 89%
            </span>
          </div>
          
          <div className="glass-panel p-4 border-l-2 border-primary">
            <p className="text-sm text-muted-foreground leading-relaxed">
              {isTrigger ? (
                <>
                  This trigger event represents a significant market shock. 
                  Monitor for cascading effects through the supply chain. 
                  Consider hedging strategies for exposed positions.
                </>
              ) : nodeData.trend === 'up' ? (
                <>
                  <span className="text-bullish font-medium">{nodeData.label}</span> 
                  {' '}is positioned to benefit from this market event. 
                  Consider increasing exposure while monitoring for reversal signals.
                </>
              ) : (
                <>
                  <span className="text-bearish font-medium">{nodeData.label}</span> 
                  {' '}faces headwinds from this shock. 
                  Watch for support levels and potential recovery catalysts. 
                  Risk management is advised.
                </>
              )}
            </p>
          </div>
        </section>
      </div>

      {/* Footer */}
      <div className="p-4 border-t border-border space-y-3">
        <Button 
          variant="outline" 
          className="w-full" 
          onClick={handleDownloadReport}
          disabled={isDownloading}
        >
          {isDownloading ? (
            <>
              <Loader2 className="w-4 h-4 mr-2 animate-spin" />
              Analyzing...
            </>
          ) : (
            <>
              <Download className="w-4 h-4 mr-2" />
              Download Report
            </>
          )}
        </Button>
        <p className="text-xs text-muted-foreground text-center">
          Click nodes on the graph to analyze
        </p>
      </div>
    </aside>
  );
}
