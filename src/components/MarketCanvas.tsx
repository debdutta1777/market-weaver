import { useCallback, useMemo, useEffect, useState, useRef } from 'react';
import {
  ReactFlow,
  Background,
  Controls,
  MiniMap,
  useNodesState,
  useEdgesState,
  Node,
  Edge,
  NodeMouseHandler,
  BackgroundVariant,
} from '@xyflow/react';
import '@xyflow/react/dist/style.css';

import TriggerNode from './nodes/TriggerNode';
import StockNode from './nodes/StockNode';
import { ScenarioNode } from '@/data/scenarios';

interface MarketCanvasProps {
  nodes: ScenarioNode[];
  edges: Edge[];
  onNodeClick: (node: ScenarioNode) => void;
  horizonLevel: number;
}

const nodeTypes = {
  input: TriggerNode,
  default: StockNode,
};

// Map horizon slider values to max depth shown
const HORIZON_TO_DEPTH: Record<number, number> = {
  0: 0, // T+0: Only trigger
  1: 1, // T+1 Month: Trigger + Primary
  2: 2, // T+3 Months: Trigger + Primary + Secondary
  3: 3, // T+6 Months: All nodes
};

export function MarketCanvas({ nodes: initialNodes, edges: initialEdges, onNodeClick, horizonLevel }: MarketCanvasProps) {
  const [nodes, setNodes, onNodesChange] = useNodesState([]);
  const [edges, setEdges, onEdgesChange] = useEdgesState([]);
  const [visibleEdges, setVisibleEdges] = useState<Edge[]>([]);
  const prevNodesRef = useRef<ScenarioNode[]>([]);
  const prevHorizonRef = useRef<number>(3);

  // Filter nodes based on horizon level
  const maxDepth = HORIZON_TO_DEPTH[horizonLevel] ?? 3;
  
  const filteredNodes = useMemo(() => {
    return initialNodes.filter(node => (node.data.depth ?? 0) <= maxDepth);
  }, [initialNodes, maxDepth]);

  const filteredEdges = useMemo(() => {
    const visibleNodeIds = new Set(filteredNodes.map(n => n.id));
    return initialEdges.filter(edge => 
      visibleNodeIds.has(edge.source) && visibleNodeIds.has(edge.target)
    );
  }, [initialEdges, filteredNodes]);

  // Cascade nodes and edges when scenario changes
  useEffect(() => {
    // Check if this is a new scenario (different nodes)
    const isNewScenario = JSON.stringify(initialNodes.map(n => n.id)) !== 
                          JSON.stringify(prevNodesRef.current.map(n => n.id));
    
    const horizonChanged = horizonLevel !== prevHorizonRef.current;
    
    prevNodesRef.current = initialNodes;
    prevHorizonRef.current = horizonLevel;
    
    if (filteredNodes.length === 0) {
      setNodes([]);
      setEdges([]);
      setVisibleEdges([]);
      return;
    }

    if (isNewScenario) {
      // Reset and cascade for new scenario
      setNodes(filteredNodes);
      setEdges([]);
      setVisibleEdges([]);
      
      // Cascade edges in after nodes animate
      const nodeMaxDepth = Math.max(...filteredNodes.map(n => n.data.depth ?? 0));
      const edgeDelay = (nodeMaxDepth + 1) * 200 + 300;
      
      // Gradually show edges
      filteredEdges.forEach((edge, index) => {
        setTimeout(() => {
          setVisibleEdges(prev => [...prev, { ...edge, animated: true }]);
        }, edgeDelay + index * 100);
      });
      
      // After all edges visible, set full edge state
      setTimeout(() => {
        setEdges(filteredEdges);
      }, edgeDelay + filteredEdges.length * 100 + 200);
    } else if (horizonChanged) {
      // Smooth update for horizon changes
      setNodes(filteredNodes);
      setEdges(filteredEdges);
      setVisibleEdges([]);
    } else {
      setNodes(filteredNodes);
      setEdges(filteredEdges);
    }
  }, [filteredNodes, filteredEdges, initialNodes, horizonLevel, setNodes, setEdges]);

  const handleNodeClick: NodeMouseHandler = useCallback(
    (_, node) => {
      onNodeClick(node as ScenarioNode);
    },
    [onNodeClick]
  );

  const defaultEdgeOptions = useMemo(
    () => ({
      animated: true,
      style: { strokeWidth: 2 },
    }),
    []
  );

  // Use visibleEdges during cascade, full edges after
  const displayEdges = visibleEdges.length > 0 && edges.length === 0 ? visibleEdges : edges;

  return (
    <div className="flex-1 relative grid-bg">
      <ReactFlow
        nodes={nodes}
        edges={displayEdges}
        onNodesChange={onNodesChange}
        onEdgesChange={onEdgesChange}
        onNodeClick={handleNodeClick}
        nodeTypes={nodeTypes}
        defaultEdgeOptions={defaultEdgeOptions}
        fitView
        fitViewOptions={{ padding: 0.2 }}
        minZoom={0.3}
        maxZoom={1.5}
        proOptions={{ hideAttribution: true }}
      >
        <Background 
          variant={BackgroundVariant.Dots} 
          gap={20} 
          size={1} 
          color="hsl(217 91% 60% / 0.15)"
        />
        <Controls className="!glass-panel !border-none" />
        <MiniMap 
          className="!glass-panel !border-none"
          nodeColor={(node) => {
            if (node.type === 'input') return 'hsl(217 91% 60%)';
            const data = node.data as ScenarioNode['data'];
            if (data.trend === 'up') return 'hsl(157 100% 50%)';
            if (data.trend === 'down') return 'hsl(0 100% 65%)';
            return 'hsl(220 15% 40%)';
          }}
          maskColor="hsl(0 0% 4% / 0.8)"
        />
      </ReactFlow>

      {/* Empty state */}
      {nodes.length === 0 && (
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <div className="text-center max-w-md">
            {/* Pulsing ring container */}
            <div className="relative w-24 h-24 mx-auto mb-8">
              {/* Outer pulsing rings */}
              <div className="absolute inset-0 rounded-full border border-primary/30 animate-pulse-ring" />
              <div className="absolute inset-2 rounded-full border border-primary/20 animate-pulse-ring-delayed" />
              {/* Inner icon container */}
              <div className="absolute inset-4 rounded-full bg-primary/10 flex items-center justify-center">
                <svg 
                  className="w-8 h-8 text-primary" 
                  viewBox="0 0 24 24" 
                  fill="none" 
                  stroke="currentColor" 
                  strokeWidth="1.5"
                >
                  <circle cx="12" cy="12" r="3" />
                  <circle cx="4" cy="8" r="2" />
                  <circle cx="20" cy="8" r="2" />
                  <circle cx="4" cy="16" r="2" />
                  <circle cx="20" cy="16" r="2" />
                  <path d="M9 12H6M15 12h3M12 9V6M12 15v3" />
                </svg>
              </div>
            </div>
            <h3 className="text-2xl font-bold text-foreground mb-3 font-mono tracking-wider">
              SYSTEM READY // WAITING FOR INPUT
            </h3>
            <p className="text-muted-foreground text-sm leading-relaxed">
              Initialize a market shock scenario to begin causal analysis.
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
