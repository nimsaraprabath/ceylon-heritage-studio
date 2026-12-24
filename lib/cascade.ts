export type ThreeTanks = readonly [number, number, number];
export interface CascadeState { storage: ThreeTanks; field: number; delivered: number; day: number }
export interface CascadeControls { rain: number; gate: number }
export const capacity: ThreeTanks = [82, 64, 50];
export const initialCascade: CascadeState = { storage:[30, 22, 15], field:0, delivered:0, day:0 };

function advanceTank(stored: number, incoming: number, capacity: number, gate: number) {
  const total = stored + incoming;
  const spill = Math.max(0, total - capacity);
  const retained = total - spill;
  const release = Math.min(retained, Math.sqrt(retained) * gate / 100 * 1.45);
  return { kept:retained - release, out:spill + release };
}

export function advanceCascade(state: CascadeState, { rain, gate }: CascadeControls): CascadeState {
  const upper = advanceTank(state.storage[0], rain * .58, capacity[0], gate);
  const middle = advanceTank(state.storage[1], upper.out + rain * .25, capacity[1], gate);
  const lower = advanceTank(state.storage[2], middle.out + rain * .12, capacity[2], gate);
  return { storage:[upper.kept,middle.kept,lower.kept], field:lower.out, delivered:state.delivered + lower.out, day:state.day + 1 };
}
