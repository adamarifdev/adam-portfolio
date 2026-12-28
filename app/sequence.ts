// Time is shared by the 3D renderer and the transition into the live homepage.
export const landAt = 1550;
export const duration = 2220;
export const clamp = (value:number) => Math.min(1, Math.max(0,value));

export function pose(ms:number) {
  const t=clamp(ms/1320);
  const yaw=-.39-.74*(1-t)**3+.30*Math.sin(Math.PI*t)**2;
  const pitch=.34+.025*(1-t)**2;
  const progress=ms<1210?Math.max(-1,(ms-785)/425):1;
  return [yaw,pitch,0,progress,ms>=1300&&ms<1400,clamp(ms/1060)] as const;
}
