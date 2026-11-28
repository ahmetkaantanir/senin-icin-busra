export const clamp = (value, min, max) => Math.max(min, Math.min(max, value));
export const random = (min, max) => min + Math.random() * (max - min);
export function heartPoint(t, scale = 1) {
  return { x: 16 * Math.sin(t) ** 3 * scale, y: -(13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t)) * scale };
}
export function createHeartTargets(count, width, height) {
  const scale = Math.min(width / 39, height / 37);
  return Array.from({ length: count }, (_, i) => {
    const fill = i < count * .3 ? 1 : .12 + .88 * Math.sqrt(Math.random());
    const p = heartPoint(i / count * Math.PI * 2, scale * fill);
    return { x: width / 2 + p.x, y: height * .45 + p.y };
  });
}
