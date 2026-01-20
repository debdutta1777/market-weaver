import { memo } from 'react';
import { Handle, Position, NodeProps } from '@xyflow/react';
import { Zap } from 'lucide-react';

interface TriggerNodeData {
  label: string;
  description?: string;
  depth?: number;
}

const TriggerNode = memo(({ data }: NodeProps) => {
  const nodeData = data as unknown as TriggerNodeData;
  const depth = nodeData.depth ?? 0;
  const animationDelay = `${depth * 200}ms`;
  
  return (
    <div 
      className={`
        relative px-5 py-4 rounded-xl min-w-[220px] max-w-[280px]
        bg-black/70 backdrop-blur-[12px]
        border border-primary/30
        shadow-[0_0_30px_rgba(59,130,246,0.4)]
        transition-all duration-300
        hover:shadow-[0_0_40px_rgba(59,130,246,0.6)] hover:border-primary/50
        opacity-0 animate-cascade
      `}
      style={{ animationDelay }}
    >
      <div className="flex items-center gap-3 mb-2">
        <div className="p-2 rounded-lg bg-primary/20 animate-pulse-glow">
          <Zap className="w-5 h-5 text-primary" />
        </div>
        <span className="font-semibold text-foreground text-sm">
          TRIGGER EVENT
        </span>
      </div>
      <h3 className="text-lg font-bold text-foreground mb-1">
        {nodeData.label}
      </h3>
      {nodeData.description && (
        <p className="text-xs text-muted-foreground leading-relaxed">
          {nodeData.description}
        </p>
      )}
      <Handle
        type="source"
        position={Position.Bottom}
        className="!w-3 !h-3 !bg-primary !border-2 !border-background"
      />
    </div>
  );
});

TriggerNode.displayName = 'TriggerNode';

export default TriggerNode;
