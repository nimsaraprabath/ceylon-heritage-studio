export interface WaterState { reservoir: number; chamber: number }
export interface WaterControls { rainfall: number; gate: number }
const gravity = 9.81;

export function hydraulicStats(state: WaterState, { rainfall, gate }: WaterControls) {
  const head = Math.max(0, state.reservoir - state.chamber);
  const inflow = rainfall / 1000 * 57000 / 3600 * .65;
  const intake = .70 * .32 * Math.sqrt(2 * gravity * head);
  const discharge = .66 * .68 * gate / 100 * Math.sqrt(2 * gravity * Math.max(0, state.chamber - .08));
  const spill = 1.8 * Math.pow(Math.max(0, state.reservoir - 4.2), 1.5);
  return { inflow, intake, discharge, spill, pressure: gravity * head };
}

export function advanceWater(state: WaterState, controls: WaterControls, seconds: number): WaterState {
  const flow = hydraulicStats(state, controls);
  return {
    reservoir: Math.max(0, state.reservoir + (flow.inflow - flow.intake - flow.spill) * seconds / 19),
    chamber: Math.max(0, Math.min(4.2, state.chamber + (flow.intake - flow.discharge) * seconds / 3.2)),
  };
}
