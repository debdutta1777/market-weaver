import { Node, Edge } from '@xyflow/react';

export interface ScenarioNode extends Node {
  data: {
    label: string;
    ticker?: string;
    change?: string;
    trend?: 'up' | 'down' | 'neutral';
    type?: 'trigger' | 'primary' | 'secondary' | 'tertiary';
    description?: string;
    sector?: string;
    depth?: number;
    value?: number[]; // Pre-defined sparkline data
  };
}

export interface Scenario {
  id: string;
  name: string;
  description: string;
  nodes: ScenarioNode[];
  edges: Edge[];
}

// Pre-defined sparkline data patterns
const SPARKLINE_DOWN_1 = [85, 78, 72, 65, 60, 55, 48, 42, 38, 35];
const SPARKLINE_DOWN_2 = [90, 85, 78, 70, 65, 58, 52, 45, 40, 36];
const SPARKLINE_DOWN_3 = [80, 75, 70, 68, 62, 55, 50, 44, 38, 32];
const SPARKLINE_DOWN_4 = [75, 72, 68, 60, 55, 50, 48, 42, 38, 34];
const SPARKLINE_UP_1 = [35, 42, 48, 55, 60, 68, 72, 78, 85, 90];
const SPARKLINE_UP_2 = [40, 45, 52, 58, 65, 70, 75, 82, 88, 92];
const SPARKLINE_UP_3 = [38, 44, 50, 55, 62, 68, 74, 80, 86, 91];

const SCENARIOS: Record<string, Scenario> = {
  "copper shortage": {
    id: "copper-shortage",
    name: "Copper Shortage",
    description: "Global copper supply disruption affecting wire manufacturers, construction, and real estate sectors.",
    nodes: [
      { 
        id: '1', 
        position: { x: 400, y: 50 }, 
        data: { 
          label: 'Copper Supply Shock', 
          type: 'trigger',
          description: 'Major copper mine disruption causes global shortage',
          depth: 0
        }, 
        type: 'input' 
      },
      { 
        id: '2', 
        position: { x: 150, y: 200 }, 
        data: { 
          label: 'Havells India',
          ticker: 'HAVELLS',
          change: '-5.2%', 
          trend: 'down',
          type: 'primary',
          sector: 'Electrical Equipment',
          description: 'Wire & cable manufacturer heavily dependent on copper',
          depth: 1,
          value: SPARKLINE_DOWN_1
        } 
      },
      { 
        id: '3', 
        position: { x: 650, y: 200 }, 
        data: { 
          label: 'Polycab India',
          ticker: 'POLYCAB',
          change: '-4.8%', 
          trend: 'down',
          type: 'primary',
          sector: 'Electrical Equipment',
          description: 'Major wires and cables producer',
          depth: 1,
          value: SPARKLINE_DOWN_2
        } 
      },
      { 
        id: '4', 
        position: { x: 250, y: 380 }, 
        data: { 
          label: 'DLF Ltd',
          ticker: 'DLF',
          change: '-1.8%', 
          trend: 'down',
          type: 'secondary',
          sector: 'Real Estate',
          description: 'Construction delays due to wire shortages',
          depth: 2,
          value: SPARKLINE_DOWN_3
        } 
      },
      { 
        id: '5', 
        position: { x: 550, y: 380 }, 
        data: { 
          label: 'Godrej Properties',
          ticker: 'GODREJPROP',
          change: '-1.5%', 
          trend: 'down',
          type: 'secondary',
          sector: 'Real Estate',
          description: 'Increased construction costs',
          depth: 2,
          value: SPARKLINE_DOWN_4
        } 
      },
      { 
        id: '6', 
        position: { x: 400, y: 530 }, 
        data: { 
          label: 'Banking Sector',
          ticker: 'NIFTYBANK',
          change: '-0.8%', 
          trend: 'down',
          type: 'tertiary',
          sector: 'Financials',
          description: 'Real estate loan exposure concerns',
          depth: 3,
          value: SPARKLINE_DOWN_1
        } 
      }
    ],
    edges: [
      { id: 'e1-2', source: '1', target: '2', animated: true, style: { stroke: 'hsl(0 100% 65%)' } },
      { id: 'e1-3', source: '1', target: '3', animated: true, style: { stroke: 'hsl(0 100% 65%)' } },
      { id: 'e2-4', source: '2', target: '4', animated: true, style: { stroke: 'hsl(0 100% 65% / 0.7)' } },
      { id: 'e3-5', source: '3', target: '5', animated: true, style: { stroke: 'hsl(0 100% 65% / 0.7)' } },
      { id: 'e4-6', source: '4', target: '6', animated: true, style: { stroke: 'hsl(0 100% 65% / 0.5)' } },
      { id: 'e5-6', source: '5', target: '6', animated: true, style: { stroke: 'hsl(0 100% 65% / 0.5)' } }
    ]
  },

  "chip shortage": {
    id: "chip-shortage",
    name: "Chip Shortage",
    description: "Semiconductor supply crisis impacting automotive, electronics, and consumer goods sectors.",
    nodes: [
      { 
        id: '1', 
        position: { x: 400, y: 50 }, 
        data: { 
          label: 'Semiconductor Crisis', 
          type: 'trigger',
          description: 'Global chip foundry capacity crunch',
          depth: 0
        }, 
        type: 'input' 
      },
      { 
        id: '2', 
        position: { x: 100, y: 200 }, 
        data: { 
          label: 'Maruti Suzuki',
          ticker: 'MARUTI',
          change: '-6.5%', 
          trend: 'down',
          type: 'primary',
          sector: 'Automotive',
          description: 'Production halts due to ECU shortages',
          depth: 1,
          value: SPARKLINE_DOWN_1
        } 
      },
      { 
        id: '3', 
        position: { x: 400, y: 200 }, 
        data: { 
          label: 'Tata Motors',
          ticker: 'TATAMOTORS',
          change: '-5.8%', 
          trend: 'down',
          type: 'primary',
          sector: 'Automotive',
          description: 'EV production delays',
          depth: 1,
          value: SPARKLINE_DOWN_2
        } 
      },
      { 
        id: '4', 
        position: { x: 700, y: 200 }, 
        data: { 
          label: 'Dixon Tech',
          ticker: 'DIXON',
          change: '-4.2%', 
          trend: 'down',
          type: 'primary',
          sector: 'Electronics',
          description: 'Consumer electronics manufacturing hit',
          depth: 1,
          value: SPARKLINE_DOWN_3
        } 
      },
      { 
        id: '5', 
        position: { x: 200, y: 380 }, 
        data: { 
          label: 'Motherson Sumi',
          ticker: 'MOTHERSON',
          change: '-3.5%', 
          trend: 'down',
          type: 'secondary',
          sector: 'Auto Parts',
          description: 'Reduced orders from OEMs',
          depth: 2,
          value: SPARKLINE_DOWN_4
        } 
      },
      { 
        id: '6', 
        position: { x: 500, y: 380 }, 
        data: { 
          label: 'Titan Company',
          ticker: 'TITAN',
          change: '-2.1%', 
          trend: 'down',
          type: 'secondary',
          sector: 'Consumer',
          description: 'Smartwatch production affected',
          depth: 2,
          value: SPARKLINE_DOWN_1
        } 
      },
      { 
        id: '7', 
        position: { x: 350, y: 530 }, 
        data: { 
          label: 'Auto Financing',
          ticker: 'BAJFINANCE',
          change: '-1.2%', 
          trend: 'down',
          type: 'tertiary',
          sector: 'Financials',
          description: 'Lower vehicle loan disbursements',
          depth: 3,
          value: SPARKLINE_DOWN_2
        } 
      }
    ],
    edges: [
      { id: 'e1-2', source: '1', target: '2', animated: true, style: { stroke: 'hsl(0 100% 65%)' } },
      { id: 'e1-3', source: '1', target: '3', animated: true, style: { stroke: 'hsl(0 100% 65%)' } },
      { id: 'e1-4', source: '1', target: '4', animated: true, style: { stroke: 'hsl(0 100% 65%)' } },
      { id: 'e2-5', source: '2', target: '5', animated: true, style: { stroke: 'hsl(0 100% 65% / 0.7)' } },
      { id: 'e3-5', source: '3', target: '5', animated: true, style: { stroke: 'hsl(0 100% 65% / 0.7)' } },
      { id: 'e4-6', source: '4', target: '6', animated: true, style: { stroke: 'hsl(0 100% 65% / 0.7)' } },
      { id: 'e5-7', source: '5', target: '7', animated: true, style: { stroke: 'hsl(0 100% 65% / 0.5)' } }
    ]
  },

  "oil price spike": {
    id: "oil-price-spike",
    name: "Oil Price Spike",
    description: "Crude oil prices surge affecting transportation, airlines, and retail sectors.",
    nodes: [
      { 
        id: '1', 
        position: { x: 400, y: 50 }, 
        data: { 
          label: 'Crude Oil Spike +40%', 
          type: 'trigger',
          description: 'Geopolitical tensions drive oil prices up',
          depth: 0
        }, 
        type: 'input' 
      },
      { 
        id: '2', 
        position: { x: 150, y: 200 }, 
        data: { 
          label: 'InterGlobe Aviation',
          ticker: 'INDIGO',
          change: '-8.2%', 
          trend: 'down',
          type: 'primary',
          sector: 'Airlines',
          description: 'Fuel costs spike dramatically',
          depth: 1,
          value: SPARKLINE_DOWN_1
        } 
      },
      { 
        id: '3', 
        position: { x: 650, y: 200 }, 
        data: { 
          label: 'SpiceJet',
          ticker: 'SPICEJET',
          change: '-12.5%', 
          trend: 'down',
          type: 'primary',
          sector: 'Airlines',
          description: 'Already thin margins squeezed further',
          depth: 1,
          value: SPARKLINE_DOWN_2
        } 
      },
      { 
        id: '4', 
        position: { x: 400, y: 200 }, 
        data: { 
          label: 'ONGC',
          ticker: 'ONGC',
          change: '+6.5%', 
          trend: 'up',
          type: 'primary',
          sector: 'Oil & Gas',
          description: 'Upstream producer benefits',
          depth: 1,
          value: SPARKLINE_UP_1
        } 
      },
      { 
        id: '5', 
        position: { x: 100, y: 380 }, 
        data: { 
          label: 'Delhivery',
          ticker: 'DELHIVERY',
          change: '-4.2%', 
          trend: 'down',
          type: 'secondary',
          sector: 'Logistics',
          description: 'Transportation costs increase',
          depth: 2,
          value: SPARKLINE_DOWN_3
        } 
      },
      { 
        id: '6', 
        position: { x: 400, y: 380 }, 
        data: { 
          label: 'Container Corp',
          ticker: 'CONCOR',
          change: '-3.1%', 
          trend: 'down',
          type: 'secondary',
          sector: 'Logistics',
          description: 'Freight costs rising',
          depth: 2,
          value: SPARKLINE_DOWN_4
        } 
      },
      { 
        id: '7', 
        position: { x: 700, y: 380 }, 
        data: { 
          label: 'Paint Companies',
          ticker: 'ASIANPAINT',
          change: '-2.8%', 
          trend: 'down',
          type: 'secondary',
          sector: 'Chemicals',
          description: 'Petrochemical input costs rise',
          depth: 2,
          value: SPARKLINE_DOWN_1
        } 
      },
      { 
        id: '8', 
        position: { x: 250, y: 530 }, 
        data: { 
          label: 'D-Mart',
          ticker: 'DMART',
          change: '-1.5%', 
          trend: 'down',
          type: 'tertiary',
          sector: 'Retail',
          description: 'Higher logistics costs impact margins',
          depth: 3,
          value: SPARKLINE_DOWN_2
        } 
      }
    ],
    edges: [
      { id: 'e1-2', source: '1', target: '2', animated: true, style: { stroke: 'hsl(0 100% 65%)' } },
      { id: 'e1-3', source: '1', target: '3', animated: true, style: { stroke: 'hsl(0 100% 65%)' } },
      { id: 'e1-4', source: '1', target: '4', animated: true, style: { stroke: 'hsl(157 100% 50%)' } },
      { id: 'e2-5', source: '2', target: '5', animated: true, style: { stroke: 'hsl(0 100% 65% / 0.7)' } },
      { id: 'e3-6', source: '3', target: '6', animated: true, style: { stroke: 'hsl(0 100% 65% / 0.7)' } },
      { id: 'e1-7', source: '1', target: '7', animated: true, style: { stroke: 'hsl(0 100% 65% / 0.7)' } },
      { id: 'e5-8', source: '5', target: '8', animated: true, style: { stroke: 'hsl(0 100% 65% / 0.5)' } },
      { id: 'e6-8', source: '6', target: '8', animated: true, style: { stroke: 'hsl(0 100% 65% / 0.5)' } }
    ]
  },

  "interest rate hike": {
    id: "interest-rate-hike",
    name: "Interest Rate Hike",
    description: "Central bank raises rates affecting banks, real estate, and consumer discretionary.",
    nodes: [
      { 
        id: '1', 
        position: { x: 400, y: 50 }, 
        data: { 
          label: 'RBI Rate Hike +50bps', 
          type: 'trigger',
          description: 'Monetary tightening to combat inflation',
          depth: 0
        }, 
        type: 'input' 
      },
      { 
        id: '2', 
        position: { x: 150, y: 200 }, 
        data: { 
          label: 'HDFC Bank',
          ticker: 'HDFCBANK',
          change: '+2.8%', 
          trend: 'up',
          type: 'primary',
          sector: 'Banking',
          description: 'Net interest margins improve',
          depth: 1,
          value: SPARKLINE_UP_1
        } 
      },
      { 
        id: '3', 
        position: { x: 400, y: 200 }, 
        data: { 
          label: 'ICICI Bank',
          ticker: 'ICICIBANK',
          change: '+2.5%', 
          trend: 'up',
          type: 'primary',
          sector: 'Banking',
          description: 'Lending rates rise faster than deposits',
          depth: 1,
          value: SPARKLINE_UP_2
        } 
      },
      { 
        id: '4', 
        position: { x: 650, y: 200 }, 
        data: { 
          label: 'SBI',
          ticker: 'SBIN',
          change: '+1.8%', 
          trend: 'up',
          type: 'primary',
          sector: 'Banking',
          description: 'Large loan book benefits',
          depth: 1,
          value: SPARKLINE_UP_3
        } 
      },
      { 
        id: '5', 
        position: { x: 100, y: 380 }, 
        data: { 
          label: 'DLF Ltd',
          ticker: 'DLF',
          change: '-4.5%', 
          trend: 'down',
          type: 'secondary',
          sector: 'Real Estate',
          description: 'Higher mortgage rates dampen demand',
          depth: 2,
          value: SPARKLINE_DOWN_1
        } 
      },
      { 
        id: '6', 
        position: { x: 400, y: 380 }, 
        data: { 
          label: 'Bajaj Finance',
          ticker: 'BAJFINANCE',
          change: '-2.2%', 
          trend: 'down',
          type: 'secondary',
          sector: 'NBFC',
          description: 'Consumer loan demand may slow',
          depth: 2,
          value: SPARKLINE_DOWN_2
        } 
      },
      { 
        id: '7', 
        position: { x: 700, y: 380 }, 
        data: { 
          label: 'Trent Ltd',
          ticker: 'TRENT',
          change: '-3.1%', 
          trend: 'down',
          type: 'secondary',
          sector: 'Retail',
          description: 'Consumer spending may decline',
          depth: 2,
          value: SPARKLINE_DOWN_3
        } 
      },
      { 
        id: '8', 
        position: { x: 550, y: 530 }, 
        data: { 
          label: 'Auto Sector',
          ticker: 'NIFTYAUTO',
          change: '-2.0%', 
          trend: 'down',
          type: 'tertiary',
          sector: 'Automotive',
          description: 'Vehicle financing becomes expensive',
          depth: 3,
          value: SPARKLINE_DOWN_4
        } 
      }
    ],
    edges: [
      { id: 'e1-2', source: '1', target: '2', animated: true, style: { stroke: 'hsl(157 100% 50%)' } },
      { id: 'e1-3', source: '1', target: '3', animated: true, style: { stroke: 'hsl(157 100% 50%)' } },
      { id: 'e1-4', source: '1', target: '4', animated: true, style: { stroke: 'hsl(157 100% 50%)' } },
      { id: 'e2-5', source: '2', target: '5', animated: true, style: { stroke: 'hsl(0 100% 65% / 0.7)' } },
      { id: 'e3-6', source: '3', target: '6', animated: true, style: { stroke: 'hsl(0 100% 65% / 0.7)' } },
      { id: 'e1-7', source: '1', target: '7', animated: true, style: { stroke: 'hsl(0 100% 65% / 0.7)' } },
      { id: 'e6-8', source: '6', target: '8', animated: true, style: { stroke: 'hsl(0 100% 65% / 0.5)' } },
      { id: 'e7-8', source: '7', target: '8', animated: true, style: { stroke: 'hsl(0 100% 65% / 0.5)' } }
    ]
  }
};

const API_DELAY_MS = 800;

export async function fetchScenario(query: string): Promise<Scenario | null> {
  // Simulate API delay
  await new Promise(resolve => setTimeout(resolve, API_DELAY_MS));
  
  const normalizedQuery = query.toLowerCase().trim();
  return SCENARIOS[normalizedQuery] || null;
}
