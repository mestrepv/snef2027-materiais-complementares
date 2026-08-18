import React, { useRef, useState, useEffect, useCallback } from "react";

const VMAX = 40;

export default function MRUVSimulator() {
  const [x0, setX0] = useState(0);
  const [v0, setV0] = useState(0);
  const [acc, setAcc] = useState(2);

  const [running, setRunning] = useState(false);
  const [started, setStarted] = useState(false);
  const [capped, setCapped] = useState(false);

  const [t, setT] = useState(0);
  const [x, setX] = useState(0);
  const [v, setV] = useState(0);

  const canvasRef = useRef(null);
  const rafRef = useRef(null);
  const lastFrameRef = useRef(null);
  const stateRef = useRef({ t: 0, x: 0, v: 0, x0: 0, v0: 0, a: 0, capped: false });

  const fmt = (n, d) => (Math.round(n * Math.pow(10, d)) / Math.pow(10, d)).toFixed(d);

  const draw = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    const dpr = window.devicePixelRatio || 1;
    const rect = canvas.parentElement.getBoundingClientRect();
    if (canvas.width !== rect.width * dpr || canvas.height !== rect.height * dpr) {
      canvas.width = rect.width * dpr;
      canvas.height = rect.height * dpr;
      canvas.style.width = rect.width + "px";
      canvas.style.height = rect.height + "px";
    }
    const w = canvas.width;
    const h = canvas.height;
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.clearRect(0, 0, w, h);

    const dark = window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
    const roadColor = dark ? "#2c2c2a" : "#d3d1c7";
    const lineColor = dark ? "#5f5e5a" : "#b4b2a9";
    const carColor = "#378ADD";
    const wheelColor = "#042C53";
    const textColor = dark ? "#f0efec" : "#0b0b0b";

    const carX = stateRef.current.x;

    const groundY = h * 0.72;
    ctx.fillStyle = roadColor;
    ctx.fillRect(0, groundY, w, h - groundY);

    const pxPerM = 8 * dpr;

    const dashOffset = (((carX % 10) + 10) % 10) * pxPerM;
    ctx.strokeStyle = lineColor;
    ctx.lineWidth = 3 * dpr;
    ctx.setLineDash([16 * dpr, 16 * dpr]);
    ctx.beginPath();
    const dashY = groundY + (h - groundY) * 0.5;
    for (let px = -dashOffset; px < w; px += 10 * pxPerM) {
      ctx.moveTo(px, dashY);
      ctx.lineTo(px + 40 * dpr, dashY);
    }
    ctx.stroke();
    ctx.setLineDash([]);

    const spacing = 10;
    ctx.fillStyle = textColor;
    ctx.font = 11 * dpr + "px sans-serif";
    ctx.textAlign = "center";
    const firstMark = Math.floor((carX - w / pxPerM / 2) / spacing) * spacing;
    for (let m = firstMark; m < carX + w / pxPerM / 2 + spacing; m += spacing) {
      const mx = w / 2 + (m - carX) * pxPerM;
      if (mx < -30 || mx > w + 30) continue;
      ctx.strokeStyle = lineColor;
      ctx.lineWidth = 2 * dpr;
      ctx.beginPath();
      ctx.moveTo(mx, groundY - 6 * dpr);
      ctx.lineTo(mx, groundY + 6 * dpr);
      ctx.stroke();
      ctx.fillText(Math.round(m) + "m", mx, groundY + 22 * dpr);
    }

    const carW = 60 * dpr;
    const carH = 26 * dpr;
    const drawX = w / 2 - carW / 2;
    const drawY = groundY - carH;
    const r = 6 * dpr;
    ctx.fillStyle = carColor;
    ctx.beginPath();
    ctx.moveTo(drawX + r, drawY);
    ctx.lineTo(drawX + carW - r, drawY);
    ctx.quadraticCurveTo(drawX + carW, drawY, drawX + carW, drawY + r);
    ctx.lineTo(drawX + carW, drawY + carH - r);
    ctx.quadraticCurveTo(drawX + carW, drawY + carH, drawX + carW - r, drawY + carH);
    ctx.lineTo(drawX + r, drawY + carH);
    ctx.quadraticCurveTo(drawX, drawY + carH, drawX, drawY + carH - r);
    ctx.lineTo(drawX, drawY + r);
    ctx.quadraticCurveTo(drawX, drawY, drawX + r, drawY);
    ctx.fill();

    ctx.fillStyle = wheelColor;
    ctx.beginPath();
    ctx.arc(drawX + carW * 0.25, drawY + carH, 7 * dpr, 0, Math.PI * 2);
    ctx.arc(drawX + carW * 0.75, drawY + carH, 7 * dpr, 0, Math.PI * 2);
    ctx.fill();
  }, []);

  const step = useCallback(
    (now) => {
      if (lastFrameRef.current === null) lastFrameRef.current = now;
      const dt = Math.min((now - lastFrameRef.current) / 1000, 0.05);
      lastFrameRef.current = now;

      const s = stateRef.current;
      s.t += dt;
      const vUnclamped = s.v0 + s.a * s.t;
      let vNext, isCapped;
      if (vUnclamped > VMAX) {
        vNext = VMAX;
        isCapped = true;
      } else if (vUnclamped < -VMAX) {
        vNext = -VMAX;
        isCapped = true;
      } else {
        vNext = vUnclamped;
        isCapped = false;
      }
      s.x += vNext * dt;
      s.v = vNext;
      s.capped = isCapped;

      draw();
      setT(s.t);
      setX(s.x);
      setV(s.v);
      setCapped(s.capped);

      rafRef.current = requestAnimationFrame(step);
    },
    [draw]
  );

  useEffect(() => {
    draw();
    const onResize = () => draw();
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, [draw]);

  useEffect(() => {
    if (running) {
      lastFrameRef.current = null;
      rafRef.current = requestAnimationFrame(step);
    } else if (rafRef.current) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [running, step]);

  const handleStart = () => {
    if (!started) {
      stateRef.current = { t: 0, x: x0, v: v0, x0: x0, v0: v0, a: acc, capped: false };
      setT(0);
      setX(x0);
      setV(v0);
      setCapped(false);
      setStarted(true);
    }
    setRunning(true);
  };

  const handlePause = () => setRunning(false);

  const handleReset = () => {
    setRunning(false);
    setStarted(false);
    stateRef.current = { t: 0, x: x0, v: v0, x0: x0, v0: v0, a: acc, capped: false };
    setT(0);
    setX(x0);
    setV(v0);
    setCapped(false);
    requestAnimationFrame(draw);
  };

  const onX0Change = (val) => {
    setX0(val);
    if (!started) {
      stateRef.current.x = val;
      stateRef.current.x0 = val;
      requestAnimationFrame(draw);
    }
  };
  const onV0Change = (val) => {
    setV0(val);
    if (!started) {
      stateRef.current.v = val;
      stateRef.current.v0 = val;
      setV(val);
    }
  };
  const onAccChange = (val) => {
    setAcc(val);
    if (!started) stateRef.current.a = val;
  };

  return (
    <div className="w-full max-w-2xl mx-auto flex flex-col gap-4 p-4 font-sans">
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div>
          <label className="block text-sm text-neutral-500 mb-1">
            Posição inicial x0 (m)
          </label>
          <input
            type="range"
            min={-100}
            max={100}
            step={1}
            value={x0}
            disabled={started}
            onChange={(e) => onX0Change(Number(e.target.value))}
            className="w-full"
          />
          <div className="text-sm font-medium">{fmt(x0, 0)} m</div>
        </div>
        <div>
          <label className="block text-sm text-neutral-500 mb-1">
            Velocidade inicial v0 (m/s)
          </label>
          <input
            type="range"
            min={-40}
            max={40}
            step={1}
            value={v0}
            disabled={started}
            onChange={(e) => onV0Change(Number(e.target.value))}
            className="w-full"
          />
          <div className="text-sm font-medium">{fmt(v0, 0)} m/s</div>
        </div>
        <div>
          <label className="block text-sm text-neutral-500 mb-1">
            Aceleração a (m/s²)
          </label>
          <input
            type="range"
            min={-10}
            max={10}
            step={0.5}
            value={acc}
            disabled={started}
            onChange={(e) => onAccChange(Number(e.target.value))}
            className="w-full"
          />
          <div className="text-sm font-medium">{fmt(acc, 1)} m/s²</div>
        </div>
      </div>

      <div className="flex gap-2">
        <button
          onClick={handleStart}
          disabled={running}
          className="flex-1 border border-neutral-300 rounded-md py-2 text-sm font-medium disabled:opacity-40 hover:bg-neutral-100"
        >
          {started ? "Continuar" : "Iniciar"}
        </button>
        <button
          onClick={handlePause}
          disabled={!running}
          className="flex-1 border border-neutral-300 rounded-md py-2 text-sm font-medium disabled:opacity-40 hover:bg-neutral-100"
        >
          Pausar
        </button>
        <button
          onClick={handleReset}
          className="flex-1 border border-neutral-300 rounded-md py-2 text-sm font-medium hover:bg-neutral-100"
        >
          Reiniciar
        </button>
      </div>

      <div className="relative h-36 bg-neutral-100 rounded-md overflow-hidden">
        <canvas ref={canvasRef} className="block w-full h-full" />
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <div className="bg-neutral-100 rounded-md p-3 text-center">
          <div className="text-xs text-neutral-500">tempo</div>
          <div className="text-lg font-medium">{fmt(t, 1)} s</div>
        </div>
        <div className="bg-neutral-100 rounded-md p-3 text-center">
          <div className="text-xs text-neutral-500">posição</div>
          <div className="text-lg font-medium">{fmt(x, 1)} m</div>
        </div>
        <div className="bg-neutral-100 rounded-md p-3 text-center">
          <div className="text-xs text-neutral-500">velocidade</div>
          <div className="text-lg font-medium">{fmt(v, 1)} m/s</div>
        </div>
        <div className="bg-neutral-100 rounded-md p-3 text-center">
          <div className="text-xs text-neutral-500">aceleração</div>
          <div className="text-lg font-medium">{fmt(acc, 1)} m/s²</div>
        </div>
      </div>

      <div className="text-xs text-neutral-400 h-4">
        {capped ? "Velocidade limitada a ±40 m/s." : "\u00A0"}
      </div>
    </div>
  );
}
