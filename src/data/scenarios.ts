// Re-export types from the service layer for backward compatibility
export type { ScenarioNode, Scenario } from '@/services/marketSimulation';
export { fetchScenario } from '@/services/marketSimulation';

export const SCENARIO_SUGGESTIONS = [
  "Copper Shortage",
  "Chip Shortage", 
  "Oil Price Spike",
  "Interest Rate Hike"
];

// Filter suggestions based on query
export function getScenarioSuggestions(query: string): string[] {
  if (!query.trim()) return SCENARIO_SUGGESTIONS;
  const normalized = query.toLowerCase();
  return SCENARIO_SUGGESTIONS.filter(s => 
    s.toLowerCase().includes(normalized)
  );
}
