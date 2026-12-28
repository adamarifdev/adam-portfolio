// Orthographic, low-resolution voxel renderer. All dimensions are in desk units.
// X points right, Y up, Z towards the front of the CRT.
export const W = 224, H = 166;
type Block = [number,number,number,number,number,number,number];
const ink=0x322c30, cream=0xf6e9cf, tan=0xd4c4ab, shade=0xab9c8e, white=0xfff8e6;
const orange=0xff7327, glass=0x252630, leaf=0x52954e;
const model:Block[]=[];
// Contiguous ranges let the opening move each rigid part as one piece.
const parts:{start:number; offset:number[]; delay:number}[]=[];
function part(x:number,y:number,z:number,delay:number){
  parts.push({start:model.length,offset:[x,y,z],delay});
}
function box(x:number,y:number,z:number,w:number,h:number,d:number,color:number){
  model.push([x,y,z,w,h,d,color]);
}
function bevel(x:number,y:number,z:number,w:number,h:number,d:number,r:number,c:number){
  box(x,y,z,w-r*2,h,d,c);
  box(x,y,z,w,h-r*2,d,c);
  box(x,y,z,w-r,h-r,d,c);
}
// Raised foot, tapered rear housing and monitor surround.
part(0,-35,0,.04);
box(0,4,0,84,7,56,ink);
box(0,9,0,89,7,60,tan);
part(0,28,-40,0);
bevel(0,55,-15,86,81,48,5,tan);
bevel(0,55,-8,96,87,45,5,cream);
part(0,18,4,.06);
bevel(0,55,12,97,88,4,4,shade);
bevel(0,55,23,98,90,18,5,cream);
bevel(0,55,33,94,87,4,4,white);
part(0,12,45,.13);
bevel(0,62,36,85,63,3,5,shade);
bevel(0,62,38,81,59,3,5,ink);
bevel(0,62,40,77,55,2,6,glass);
bevel(0,63,41,73,50,1,5,0x30323b);
box(-21,85,42,20,1,1,0x65646a);
box(-31,83,42,3,2,1,0x65646a);
box(-33,79,42,1,5,1,0x54535c);
box(25,40,42,11,1,1,0x43454a);
// Power switch, drive slot, indicator light and speaker vents.
part(0,18,4,.06);
box(-35,21,36,12,10,3,ink);
box(-35,22,38,9,7,3,orange);
box(-35,25,40,7,1,1,0xffc385);
box(-23,21,36,5,3,2,0x558046);
box(-23,22,37,4,1,1,0x98dd6d);
box(21,22,36,38,5,2,shade);
box(21,22,37,36,3,1,ink);
box(37,16,36,6,2,2,shade);
for(let i=0;i<7;i++)box(-14+i*2,21,36,1,7,1,shade);
part(0,28,-40,0);
for(let i=0;i<7;i++)box(0,99,-23+i*4,58,1.1,1.0,0x8c7966);
for(const side of [-1,1]){
  for(let i=0;i<8;i++)box(48*side,80,-25+i*4,1,17,2,0x715f56);
  for(let i=0;i<5;i++)box(48*side,23+i*3,-10,1,1.6,30,0x6c5b54);
  for(const y of [23,86])box(side*33,y,-39,4,4,2,ink);
}
box(0,57,-39,54,26,2,shade);
box(0,57,-41,49,22,2,cream);
// Recessed barcode on the rear. // rear label
for(let i=0;i<12;i++)box(i*2-13,54,-43,1,7,1,ink);
box(0,62,-43,32,2,1,0x544747);
box(6,28,-40,30,8,3,ink);
box(6,28,-42,19,4,2,shade);
// Keyboard with staggered rows and a long space bar.
part(0,-20,54,.24);
box(1,3,61,88,5,28,shade);
box(1,6,61,88,3,28,cream);
box(1,8,61,83,2,24,ink);
for(let row=0;row<4;row++){
  const y=11-row*.55;
  for(let k=0;k<14;k++){
    if(row===3 && k>=3 && k<=9)continue;
    const color=(row===0&&k===0)||(row===2&&k===13)?orange:k===13||k===0||row===3?tan:white;
    box(-36+k*5.7+(row%2)*.8,y,52+row*6,4.6,4,4.5,color);
  }
}
box(-1,9.5,70,39,4,5,white);
for(let i=0;i<18;i++)box(10+4*Math.sin(i/4),2,32+i,2,2,2,ink);
// Mouse and cord.
part(35,-10,23,.27);
for(let i=0;i<=40;i++)box(46+16*Math.sin(i*.065)+i*.25,2,8+i,2,2,2,ink);
box(59,3,57,15,5,20,tan);
box(59,6,57,13,5,18,white);
box(59,9,53,1,1,10,ink);
box(59,10,54,2,2,4,shade);
// Coffee cup.
part(-52,26,4,.31);
box(-67,11,23,19,20,19,cream);
box(-67,21,23,16,1,16,0x663f32);
box(-67,22,23,13,1,13,0x452e2a);
box(-84,12,23,3,11,5,tan);
for(const y of [6,17])box(-80,y,23,10,3,5,cream);
for(const [j,row] of ['11011','11111','01110','00100'].entries()){
  [...row].forEach((bit,i)=>{if(bit==='1')box(-71+i*2,15-j*2,33,2,2,1,orange)});
}
// Terracotta planter and stepped leaves.
part(42,38,-22,.34);
box(70,10,-8,22,19,22,0xdd5923);
box(70,20,-8,27,7,27,orange);
box(70,23,-8,23,2,23,0x563931);
box(70,30,-8,4,18,4,0x386739);
for(let i=0;i<8;i++){
  const a=i*2.4;
  for(let j=1;j<7;j++){
    const span=Math.min(j*2+1,15-2*j);
    const r=i===0?0:j*(2+i%3*.5);
    box(70+r*Math.sin(a),27+j*(i===0?5:2+i%3),-8+r*Math.cos(a),span+2,7,span,
      [0x8ac456,leaf,0x396f49,0x68ad53][i%4]);
  }
}
part(0,12,45,.13); // screen pixels
const glyphs:Record<string,string[]>={
  A:['01110','10001','11111','10001','10001'],D:['11110','10001','10001','10001','11110'],
  M:['10001','11011','10101','10001','10001'],O:['01110','10001','10001','10001','01110'],
  S:['01111','10000','01110','00001','11110']
};
function display(face:number,progress:number,blink:boolean) {
  const parts:Block[]=[];
  const pixel=(x:number,y:number,w:number,h:number,c=orange)=>parts.push([x,y,43,w,h,1,c]);
  if(progress<0){
    // Charge the CRT from a point into a horizontal trace.
    if(progress>-.75)pixel(0,62,Math.min(59,(progress+.75)*108),2,0xffb65c);
  }else if(progress<1){
    [...'ADAMOS'].forEach((ch,k)=>glyphs[ch].forEach((line,j)=>[...line].forEach((v,i)=>{
      if(v==='1')pixel((k*6+i-17)*1.6,71-j*1.6,1.7,1.7,k<4?white:orange);
    })));
    for(let i=0;i<11;i++)pixel(-25+i*5,55,4,6,i<progress*11?orange:0x545560);
  }else if(face===1){
    ['01100110','11111111','11111111','01111110','00111100','00011000'].forEach((row,j)=>
      [...row].forEach((v,i)=>{if(v==='1')pixel(-14+i*4,73-j*4,4,4)}));
  }else{
    for(const side of [-1,1]){
      pixel(side*12,68,5,blink?2:10);
      pixel(side*13,56,5,5);
      pixel(side*9,53,5,5);
      if(face===2)for(let i=0;i<3;i++)pixel(side*(19+i*2),64-i*6,9,2);
    }
    pixel(0,51,15,4);
    if(face===2)pixel(0,61,5,3);
  }
  return parts;
}

// The pieces approach their seats independently, then settle with a small rebound.
function assemble(blocks:Block[], time:number){
  const scale=.57+.43*time*time*(3-2*time);
  let group=0,dx=0,dy=0,dz=0;
  for(let i=0;i<blocks.length;i++){
    if(i===parts[group]?.start){
      const {offset,delay}=parts[group++];
      const t=Math.max(0,Math.min(1,(time-delay)/.66));
      const distance=(1-t)**2*(1-1.72*t);
      dx=offset[0]*distance;
      dy=offset[1]*distance;
      dz=offset[2]*distance;
    }
    const [x,y,z,w,h,d,color]=blocks[i];
    blocks[i]=[(x+dx)*scale,46+(y-46+dy)*scale,8+(z-8+dz)*scale,w*scale,h*scale,d*scale,color];
  }
}

// Rasterize the three visible faces of each box into a shared depth buffer.
export function createRenderer(){
  const depth=new Float32Array(W*H);
  const pixels=new Uint8ClampedArray(W*H*4);
  const edges=new Uint8Array(W*H);
  return function render(yaw:number, pitch:number, face=0, progress=1, blink=false, assembly=1){
    pixels.fill(0);depth.fill(-1000);edges.fill(0);
    const s=Math.sin(yaw),c=Math.cos(yaw),t=Math.sin(pitch),u=Math.cos(pitch);
    const axes=[[c,-s*t,-s*u],[0,-u,t],[s,c*t,c*u]];
    const blocks=model.concat(display(face,progress,blink));
    if(assembly<1)assemble(blocks,assembly);
    for(const [x,y,z,w,h,d,color] of blocks){
      const size=[w,h,d], rx=x*c+(z-8)*s, rz=(z-8)*c-x*s;
      const px=W/2+rx,py=H/2-(y-46)*u+rz*t,pz=(y-46)*t+rz*u;
      for(let k=0;k<3;k++){
        const normal=axes[k], sign=Math.sign(normal[2]);
        if(Math.abs(normal[2])<.001)continue;
        const a=(k+1)%3,b=(k+2)%3;
        const ax=axes[a][0]*size[a],ay=axes[a][1]*size[a],az=axes[a][2]*size[a];
        const bx=axes[b][0]*size[b],by=axes[b][1]*size[b],bz=axes[b][2]*size[b];
        const off=sign*size[k]/2;
        const cx=px+off*normal[0],cy=py+off*normal[1],cz=pz+off*normal[2];
        const dx=(Math.abs(ax)+Math.abs(bx))/2,dy=(Math.abs(ay)+Math.abs(by))/2;
        const det=ax*by-ay*bx;
        const light=k===1?1.08:k===2?(sign>0?1:.86):.76;
        const r=(color>>16)*light,g=((color>>8)&255)*light,blue=(color&255)*light;
        for(let j=Math.max(0,Math.ceil(cy-dy));j<=cy+dy&&j<H;j++){
          for(let i=Math.max(0,Math.ceil(cx-dx));i<=cx+dx&&i<W;i++){
            const m=((i-cx)*by-(j-cy)*bx)/det,n=((j-cy)*ax-(i-cx)*ay)/det;
            if(Math.abs(m)>.500001||Math.abs(n)>.500001)continue;
            const idx=j*W+i,dist=cz+m*az+n*bz;
            if(dist<depth[idx])continue;
            depth[idx]=dist;
            pixels[idx*4]=r;pixels[idx*4+1]=g;pixels[idx*4+2]=blue;pixels[idx*4+3]=255;
          }
        }
      }
    }
    for(let i=W;i<depth.length-W;i++){
      const nearest=Math.max(depth[i-1],depth[i+1],depth[i-W],depth[i+W]);
      if(nearest-depth[i]>6)edges[i]=1;
    }
    for(let i=0;i<edges.length;i++)if(edges[i]){
      pixels[i*4]=48;pixels[i*4+1]=41;pixels[i*4+2]=44;pixels[i*4+3]=255;
    }
    return pixels;
  }
}
