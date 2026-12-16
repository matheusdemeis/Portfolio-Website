import { TERRAIN } from '../game/config';

export interface TerrainData {
  positions: Float32Array;
  indices: Uint32Array;
  columns: number;
  rows: number;
}
export interface Surface { height: number; nx: number; ny: number; nz: number }
export const clamp = (value: number, min: number, max: number) => Math.max(min, Math.min(max, value));
const smooth = (t: number) => t * t * (3 - 2 * t);
const integral = (t: number) => t ** 3 - t ** 4 / 2;

/** Flat launch and runout, continuous downhill grade, small deterministic features. */
export function terrainHeight(x: number, z: number, seed: number = TERRAIN.seed): number {
  const start = TERRAIN.slopeStart;
  let descent: number;
  if (z <= start) descent = 0;
  else if (z < start + 16) descent = 16 * integral((z - start) / 16);
  else if (z < TERRAIN.slopeEnd - 24) descent = 8 + z - start - 16;
  else {
    const t = clamp((z - (TERRAIN.slopeEnd - 24)) / 24, 0, 1);
    descent = 152 + 24 * (t - integral(t));
  }
  const envelope = smooth(clamp((z - 28) / 20, 0, 1)) * smooth(clamp((208 - z) / 20, 0, 1));
  const banks = Math.max(0, Math.abs(x) - 22) ** 2 * 0.035;
  const ripples = 0.24 * Math.sin(x * 0.15 + seed) * Math.sin(z * 0.075) * envelope;
  const ramp = TERRAIN.ramp;
  const across = smooth(clamp((ramp.halfWidth - Math.abs(x - ramp.x)) / 1.5, 0, 1));
  const along = z < ramp.peakZ
    ? clamp((z - ramp.startZ) / (ramp.peakZ - ramp.startZ), 0, 1)
    : clamp((ramp.endZ - z) / (ramp.endZ - ramp.peakZ), 0, 1);
  return TERRAIN.startHeight - descent * TERRAIN.grade + banks + ripples + across * along * ramp.height;
}

export function createTerrain(seed: number = TERRAIN.seed): TerrainData {
  const columns = TERRAIN.width / TERRAIN.cellSize + 1;
  const rows = (TERRAIN.maxZ - TERRAIN.minZ) / TERRAIN.cellSize + 1;
  const positions = new Float32Array(columns * rows * 3);
  const indices = new Uint32Array((columns - 1) * (rows - 1) * 6);
  let cursor = 0;
  for (let row = 0; row < rows; row++) {
    for (let column = 0; column < columns; column++) {
      const x = column * TERRAIN.cellSize - TERRAIN.width / 2;
      const z = TERRAIN.minZ + row * TERRAIN.cellSize;
      const i = (row * columns + column) * 3;
      positions.set([x, terrainHeight(x, z, seed), z], i);
      if (row < rows - 1 && column < columns - 1) {
        const a = row * columns + column;
        indices.set([a, a + columns, a + 1, a + 1, a + columns, a + columns + 1], cursor);
        cursor += 6;
      }
    }
  }
  return { positions, indices, columns, rows };
}

/** Barycentric sampling of the exact rendered/collision triangles, not a second surface. */
export function sampleSurface(data: TerrainData, x: number, z: number, out: Surface): Surface {
  const gx = clamp((x + TERRAIN.width / 2) / TERRAIN.cellSize, 0, data.columns - 1);
  const gz = clamp((z - TERRAIN.minZ) / TERRAIN.cellSize, 0, data.rows - 1);
  const col = Math.min(Math.floor(gx), data.columns - 2);
  const row = Math.min(Math.floor(gz), data.rows - 2);
  const u = gx - col, v = gz - row;
  const a = (row * data.columns + col) * 3 + 1;
  const h00 = data.positions[a], h10 = data.positions[a + 3];
  const h01 = data.positions[a + data.columns * 3], h11 = data.positions[a + data.columns * 3 + 3];
  const dx = u + v <= 1 ? h10 - h00 : h11 - h01;
  const dz = u + v <= 1 ? h01 - h00 : h11 - h10;
  out.height = u + v <= 1 ? h00 + u * dx + v * dz : h11 - (1 - u) * dx - (1 - v) * dz;
  const scale = 1 / Math.hypot(dx / TERRAIN.cellSize, 1, dz / TERRAIN.cellSize);
  out.nx = -dx / TERRAIN.cellSize * scale;
  out.ny = scale;
  out.nz = -dz / TERRAIN.cellSize * scale;
  return out;
}
