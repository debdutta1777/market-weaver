import { memo } from 'react';
import { Handle, Position, NodeProps } from '@xyflow/react';
import { TrendingDown, TrendingUp, Minus } from 'lucide-react';
import { ResponsiveContainer, LineChart, Line } from 'recharts';

interface StockNodeData {
  label: string;
  ticker?: string;
  change?: string;
  trend?: 'up' | 'down' | 'neutral';
  type?: 'primary' | 'secondary' | 'tertiary';
  sector?: string;
  depth?: number;
  value?: number[];
}

const StockNode = memo(({ data, selected }: NodeProps) => {
  const nodeData = data as unknown as StockNodeData;
  const isUp = nodeData.trend === 'up';
  const isDown = nodeData.trend === 'down';
  const depth = nodeData.depth ?? 1;
  const animationDelay = `${depth * 200}ms`;
  
  // Convert value array to recharts data format
  const sparklineData = nodeData.value?.map((v) => ({ value: v })) || [];
  const sparklineColor = isUp ? '#00ff9d' : '#ff4d4d';

  return (
    <div 
      className={`
        relative px-4 py-3 rounded-xl min-w-[160px] max-w-[200px]
        bg-black/60 backdrop-blur-[10px]
        border border-white/10
        transition-all duration-300
        hover:border-white/20 hover:shadow-[0_0_20px_rgba(59,130,246,0.3)]
        opacity-0 animate-cascade
        ${selected ? 'ring-2 ring-primary/50 shadow-[0_0_25px_rgba(59,130,246,0.4)]' : ''}
      `}
      style={{ animationDelay }}
    >
      <Handle
        type="target"
        position={Position.Top}
        className="!w-2 !h-2 !bg-muted-foreground !border-2 !border-background"
      />
      
      <div className="flex items-start justify-between gap-3 mb-2">
        <div className="flex-1 min-w-0">
          {nodeData.ticker && (
            <span className="text-xs font-mono text-white font-bold block mb-0.5">
              {nodeData.ticker}
            </span>
          )}
          <h4 className="font-semibold text-foreground text-sm truncate">
            {nodeData.label}
          </h4>
          {nodeData.sector && (
            <span className="text-xs text-muted-foreground">
              {nodeData.sector}
            </span>
          )}
        </div>
        
        <div className={`flex items-center gap-1 ${
          isUp ? 'badge-bullish' : isDown ? 'badge-bearish' : 'bg-muted text-muted-foreground px-2 py-0.5 rounded-md text-xs font-mono'
        }`}>
          {isUp ? (
            <TrendingUp className="w-3 h-3" />
          ) : isDown ? (
            <TrendingDown className="w-3 h-3" />
          ) : (
            <Minus className="w-3 h-3" />
          )}
          <span>{nodeData.change || '0.0%'}</span>
        </div>
      </div>
      
      {/* Recharts Sparkline */}
      {sparklineData.length > 0 && (
        <div className="h-[30px] w-full mt-2">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={sparklineData}>
              <Line 
                type="monotone" 
                dataKey="value" 
                stroke={sparklineColor}
                strokeWidth={2}
                dot={false}
                isAnimationActive={false}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      )}
      
      <Handle
        type="source"
        position={Position.Bottom}
        className="!w-2 !h-2 !bg-muted-foreground !border-2 !border-background"
      />
    </div>
  );
});

StockNode.displayName = 'StockNode';

export default StockNode;
