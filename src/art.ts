export const rooms = [
  ['entrance', 'THE LAST STONE', '重力的遗迹', 22.5, 22.5, 32, 14],
  ['silver', 'SILVER CONSCIOUSNESS', '银色意识', 22, 25, 22, 20],
  ['ocean', 'THE VERTICAL OCEAN', '垂直海洋', 25, 38, 40, 14],
  ['staircase', 'THE IMPOSSIBLE STAIRCASE', '不可能的阶梯', 24, 27, 33, 14],
  ['liquid', 'LIQUID LIFE', '液态生命', 22, 24, 29, 12],
  ['rain', 'REVERSE RAIN', '逆行之雨', 22, 25, 46, 16],
  ['sculpture', 'THE FRACTURED SELF', '破碎的人', 21, 26, 32, 38],
  ['universe', 'THE EVENT HORIZON', '宇宙之门', 33, 40, 68, 0],
  ['secret', 'THE WEIGHT OF LIGHT', '光的重量', 16, 16, 20, 0],
] as const
export const centers = [0]
for (let i = 1; i < 8; i++) centers.push(centers[i - 1] - rooms[i - 1][4] - rooms[i - 1][6] - rooms[i][4])
centers.push(0)
export const art = {
  speed: 1,
  exposure: [1.02, 0.94, 0.89, 0.91, 0.97, 1.12, 0.94, 0.94, 1.04],
  grain: 0.013,
  basalt: 0x393636,
  shadow: [512, 1024, 2048, 4096],
  reflection: [384, 640, 1100, 1640],
  scale: [0.64, 0.84, 1, 1.25],
}
export function seed(n: number) {
  return () => ((n = (Math.imul(n, 1664525) + 1013904223) | 0) >>> 0) / 4294967296
}
