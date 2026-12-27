"use client";

import { useEffect, useRef, useState, type PointerEvent } from "react";

const colors = ["#28252c", "#663754", "#c85754", "#ff782e", "#ffda80", "#82aa64", "#70b2e5", "#fff9eb"];
type Point = { x: number; y: number };

export function PixelEditor({ landscape = false }: { landscape?: boolean }) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const past = useRef<ImageData[]>([]);
  const stroke = useRef<{ id: number; point: Point } | null>(null);
  const [undoable, setUndoable] = useState(false);
  const [ink, setInk] = useState(colors[3]);
  const [cursor, setCursor] = useState<Point | null>(null);
  const [exported, setExported] = useState("");
  const [ready, setReady] = useState(!landscape);
  const width = landscape ? 104 : 16;
  const height = landscape ? 58 : 16;
  // Preserve the landscape at native resolution while keeping the brush usable on touch screens.
  const density = landscape ? 2 : 1;
  const context = () => canvas.current!.getContext("2d", { willReadFrequently: true })!;

  useEffect(() => {
    const ctx = canvas.current!.getContext("2d", { willReadFrequently: true })!;
    if (landscape) {
      ctx.setTransform(density, 0, 0, density, 0, 0);
      const image = new Image();
      image.onload = () => {
        ctx.imageSmoothingEnabled = false;
        ctx.drawImage(image, 0, 0, width, height);
        setReady(true);
      };
      image.onerror = () => setReady(true);
      image.src = "/sunset.png";
      return () => { image.onload = image.onerror = null; };
    }
    ctx.fillStyle = colors[0];
    ctx.fillRect(0, 0, width, height);
    ctx.fillStyle = colors[3];
    ctx.fillRect(4, 3, 2, 4);
    ctx.fillRect(10, 3, 2, 4);
    ctx.fillRect(3, 9, 2, 2);
    ctx.fillRect(11, 9, 2, 2);
    ctx.fillRect(5, 11, 6, 2);
  }, [landscape, height, width, density]);

  function snapshot() {
    setExported("");
    const frames = past.current;
    frames.push(context().getImageData(0, 0, width * density, height * density));
    if (frames.length > 50) frames.shift();
    setUndoable(true);
  }
  function undo() {
    setExported("");
    const frame = past.current.pop();
    if (frame) context().putImageData(frame, 0, 0);
    setUndoable(past.current.length > 0);
  }
  function paint(from: Point, to: Point) {
    const ctx = context();
    ctx.fillStyle = ink || colors[0];
    const dx = to.x - from.x;
    const dy = to.y - from.y;
    // Fill skipped cells during fast pointer movement.
    const steps = Math.max(Math.abs(dx), Math.abs(dy), 1);
    for (let i = 0; i <= steps; i++) {
      const x = Math.round(from.x + dx * i / steps);
      const y = Math.round(from.y + dy * i / steps);
      if (ink) ctx.fillRect(x, y, 1, 1);
      else ctx.clearRect(x, y, 1, 1);
    }
  }
  function position(event: PointerEvent<HTMLCanvasElement>) {
    const r = event.currentTarget.getBoundingClientRect();
    return {
      x: Math.floor((event.clientX - r.left) * width / r.width),
      y: Math.floor((event.clientY - r.top) * height / r.height)
    };
  }
  function save() {
    const output = document.createElement("canvas");
    const scale = landscape ? 10 : 48;
    output.width = width * scale;
    output.height = height * scale;
    const ctx = output.getContext("2d")!;
    ctx.imageSmoothingEnabled = false;
    ctx.drawImage(canvas.current!, 0, 0, output.width, output.height);
    const a = document.createElement("a");
    a.href = output.toDataURL("image/png");
    a.download = "pixel-studio.png";
    setExported(a.href);
    document.body.appendChild(a);
    a.click();
    a.remove();
  }
  return <>
    <div className={landscape ? "artboard" : "artboard face"}>
      <canvas ref={canvas} width={width * density} height={height * density} tabIndex={0}
        aria-label="Pixel canvas. Use arrow keys to move and space to draw."
        onKeyDown={e => {
          if (!ready) return;
          const p = cursor ?? { x: 0, y: 0 };
          if (e.key === " " || e.key === "Enter") {
            e.preventDefault();
            snapshot();
            paint(p, p);
          } else if (e.key.startsWith("Arrow")) {
            e.preventDefault();
            const x = p.x + Number(e.key === "ArrowRight") - Number(e.key === "ArrowLeft");
            const y = p.y + Number(e.key === "ArrowDown") - Number(e.key === "ArrowUp");
            setCursor({ x: (x + width) % width, y: (y + height) % height });
          }
        }}
        onFocus={e => { if (e.target.matches(":focus-visible")) setCursor({x:0, y:0}); }}
        onBlur={() => setCursor(null)}
        onPointerDown={e => {
          if (!ready || e.button !== 0 || stroke.current) return;
          setCursor(null);
          e.currentTarget.setPointerCapture(e.pointerId);
          snapshot();
          const point = position(e);
          stroke.current = { id:e.pointerId, point };
          paint(point, point);
        }}
        onPointerMove={e => {
          if (stroke.current?.id !== e.pointerId) return;
          const point = position(e);
          paint(stroke.current.point, point);
          stroke.current.point = point;
        }}
        onLostPointerCapture={e => { if (stroke.current?.id === e.pointerId) stroke.current = null; }}
      />
      {cursor && <span style={{
        left: cursor.x / width * 100 + "%", top: cursor.y / height * 100 + "%",
        width: 100 / width + "%", height: 100 / height + "%"
      }}/>}
    </div>
    <div className="swatches">
      {colors.map(color => <button key={color} aria-label={"Paint " + color}
        aria-pressed={ink === color} style={{ background:color }} onClick={() => setInk(color)}/>)}
      <button aria-pressed={!ink} onClick={() => setInk("")}>Erase</button>
    </div>
    <div className="choices">
      <button disabled={!undoable} onClick={undo}>Undo</button>
      <button disabled={!ready} onClick={() => { snapshot(); context().clearRect(0, 0, width, height); }}>Clear</button>
      <button className="download" disabled={!ready} onClick={save}>Save PNG ↓</button>
    </div>
    {exported && <div className="export-result" role="status">
      <img src={exported} alt="Your exported pixel art"/>
      <span>PNG ready. <a href={exported} download="pixel-studio.png">Download again</a> or press and hold the image to save it.</span>
    </div>}
    <small>Draw with a mouse or touch, or use arrow keys and space. Changes last until you reload.</small>
  </>;
}
