/**
 * ============================================================================
 * REGISTRO DE PESQUISA — Uso de IA no ensino de Física
 * ============================================================================
 * Modelo utilizado: Claude Sonnet 5 (Anthropic), via interface de chat
 *                    (claude.ai), com a ferramenta de geração de artefatos
 *                    de código habilitada.
 *
 * Artefato: Simulação interativa de Movimento Retilíneo Uniformemente
 *           Variado (MRUV) em React/JSX.
 *
 * Sequência de prompts (na íntegra, na ordem em que foram enviados):
 *
 * --- Prompt 1 ---
 * "Crie uma simualação interativa para simular um movimento retilineo com
 * aceleração constante permitindo que o estudante escolha os parametros
 * posição inicial, velocidade inicial e aceleração e depois escolha
 * iniciar.
 * A medida que a simulação avança a camera deve ficar fixa no carrinho. Os
 * parametros devem aumentar de forma contínua e sem limite de tempo, para
 * um sistema acelerado a velocidade não deve ultrapassar 40 m/s."
 *
 * (Resultado 1: simulação em HTML/Canvas puro, renderizada como widget
 * interativo inline no chat — sliders para x0, v0 e a; botão Iniciar;
 * câmera acompanhando o carrinho; velocidade limitada a ±40 m/s.)
 *
 * --- Prompt 2 ---
 * "Crie uma simualação interativa JSX para simular um movimento retilineo
 * com aceleração constante permitindo que o estudante escolha os
 * parametros posição inicial, velocidade inicial e aceleração e depois
 * escolha iniciar.
 * A medida que a simulação avança a camera deve ficar fixa no carrinho. Os
 * parametros devem aumentar de forma contínua e sem limite de tempo, para
 * um sistema acelerado a velocidade não deve ultrapassar 40 m/s."
 *
 * (Resultado 2: mesmo comportamento, reescrito como componente React
 * (mru_simulacao.jsx), com estado em useRef para o loop de animação e
 * useState para os valores exibidos na tela.)
 *
 * --- Prompt 3 ---
 * "A simulação deve mostrar os vetores velocidade e aceleração que atual
 * sobre o carrinho. Apenas as condições iniciais não podem ser alteradas
 * depois de iniciar. O estudante deve conseguir alterar a aceleração.
 * Depois de atingir a velocidade máxima, o card e slider deve levar a
 * aceleração para zero, permitindo apenas uma desaceleração.
 *
 * Crie uma nova simulação ajustando a etapa anterior. Eu estou realizando
 * uma pesquisa do uso da IA no ensino de física e preciso salvar o modelo
 * utilizado, a sequência de prompts e o resultado obtido. Escreva o prompt
 * como comentário no código do artefato. Incluindo esse na íntegra."
 *
 * (Resultado 3: mru_simulacao_v2.jsx. Adicionados vetores de velocidade e
 * aceleração desenhados sobre o carrinho, com comprimento proporcional à
 * magnitude e sentido conforme o sinal. x0 e v0 continuam bloqueados após
 * "Iniciar"; o slider de aceleração passa a ficar ativo durante toda a
 * simulação. Ao atingir ±40 m/s pela primeira vez, a aceleração é forçada
 * a 0 e o slider fica travado, permanentemente, do lado que só permite
 * desacelerar.)
 *
 * --- Prompt 4 ---
 * "Para velocidade de módulo menor do que 40 m/s, o sistema deve permitir
 * alterar a aceleração. Para que fique visível o corportamento do
 * carrinho quando a velocidade e a aceleração tem o mesmo sentido e
 * sentidos diferentes. Justificativa pedagógica. A limitação em 40 m/s é
 * porque o painel dos carros de passeio não costuma ultrapassar 200 km/h.
 * Faça o ajuste em uma nova versão JSX. Não inclua justificativa
 * pedagógica na simulação."
 *
 * [ADENDO DO AUTOR — registrado a posteriori em 16/08/2026. Não fazia parte
 *  do prompt enviado; fica aqui para preservar o raciocínio didático que o
 *  prompt não explicitou.]
 *
 *  O teto de 40 m/s foi escolhido por plausibilidade local, e não por
 *  mecânica. A velocidade máxima nas rodovias brasileiras costuma ser
 *  100 km/h, enquanto os painéis dos carros de passeio exibem até cerca de
 *  220 km/h, fundo de escala que não corresponde a nenhum uso real. Os
 *  40 m/s equivalem a 144 km/h: acima do limite legal, de modo que o
 *  estudante veja o carrinho ultrapassar a velocidade da estrada, e bem
 *  abaixo do fundo de escala do painel, de modo que o valor continue
 *  reconhecível como algo que um carro de passeio faz. É esse o argumento
 *  que seria usado em sala, e é ele, e não os 200 km/h citados no prompt,
 *  que justifica o valor.
 *
 * (Resultado 4: mru_simulacao_v3.jsx. A restrição do slider de aceleração
 * deixou de ser permanente: passou a valer apenas enquanto o carrinho está
 * exatamente em ±40 m/s (só reduzir ou manter a velocidade nesse
 * instante). Abaixo de 40 m/s, o slider volta a aceitar qualquer valor
 * entre -10 e 10 m/s², permitindo observar repetidamente os regimes de
 * mesmo sentido/sentido oposto entre v e a. Nenhum texto de justificativa
 * pedagógica foi incluído na interface.)
 *
 * --- Prompt 5 ---
 * "Permita um controle deslizante contínuo do slider aceleração. Remova a
 * indicação da velocidade limite do slider. A velocidade limite deve
 * aparecer na parte superior da área da simulação. Crie a versão 4"
 *
 * (Resultado 5: mru_simulacao_v4.jsx. Slider de aceleração com passo
 * contínuo (step="any"). Removido o aviso "— no limite" do rótulo do
 * slider e a nota de rodapé sobre o limite; adicionada uma barra fixa no
 * topo da área da simulação, acima do canvas, mostrando "Velocidade
 * limite: ±40 m/s" permanentemente, com indicador extra quando o carrinho
 * está de fato no limite.)
 *
 * --- Prompt 6 (prompt atual) ---
 * "Mas no limite ao tentar desacelerar o controle não é contínuo, o
 * controle pula. Considero que deve fixar a aceleração entre -5 m/s² e
 * 5 m/s², pois não faz sentido um ponto do slider que indicava aceleração
 * máxima passar a indicar zero. Mantenha os valores fixos no slider,
 * apenas o ponto deve voltar para o zero. Registre e crie a próxima
 * versão"
 *
 * (Resultado 6: este arquivo — mru_simulacao_v5.jsx. Causa do "pulo":
 * nas versões anteriores o próprio intervalo (min/max) do slider mudava
 * dinamicamente ao atingir o limite de velocidade — ex.: de [-10, 10]
 * para [-10, 0] — então a mesma posição física do cursor passava a
 * representar um valor de aceleração diferente, e o valor era reencaixado
 * nesse novo intervalo de forma abrupta. Correção: o intervalo do slider
 * agora é FIXO em -5 a 5 m/s² (valor pedido) durante toda a simulação e
 * nunca mais muda. Ao atingir ±40 m/s, apenas o PONTO (o valor atual da
 * aceleração) é reconduzido a 0 — um único evento discreto, sem alterar a
 * escala do controle — e o estudante continua livre para mover o slider
 * para qualquer lado depois disso; a velocidade em si permanece limitada
 * pela física da simulação (o painel), não pelo controle.)
 * ============================================================================
 */

import React, { useRef, useState, useEffect, useCallback } from "react";

const VMAX = 40;
const ACC_MIN = -5;
const ACC_MAX = 5;

export default function MRUVSimulator() {
  const [x0, setX0] = useState(0);
  const [v0, setV0] = useState(0);
  const [acc, setAcc] = useState(2);

  const [running, setRunning] = useState(false);
  const [started, setStarted] = useState(false);
  const [capSide, setCapSide] = useState(0); // 0 = livre, 1 = no limite +40, -1 = no limite -40 (só para o indicador visual)

  const [t, setT] = useState(0);
  const [x, setX] = useState(0);
  const [v, setV] = useState(0);

  const canvasRef = useRef(null);
  const rafRef = useRef(null);
  const lastFrameRef = useRef(null);
  const stateRef = useRef({ t: 0, x: 0, v: 0, x0: 0, v0: 0, a: 0, capSide: 0 });

  const fmt = (n, d) => (Math.round(n * Math.pow(10, d)) / Math.pow(10, d)).toFixed(d);

  const drawArrow = (ctx, fromX, fromY, length, color, dpr, label, valueText) => {
    if (Math.abs(length) < 1) return;
    const toX = fromX + length;
    const headSize = 7 * dpr;
    const dir = length >= 0 ? 1 : -1;

    ctx.strokeStyle = color;
    ctx.fillStyle = color;
    ctx.lineWidth = 3 * dpr;
    ctx.beginPath();
    ctx.moveTo(fromX, fromY);
    ctx.lineTo(toX, fromY);
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(toX, fromY);
    ctx.lineTo(toX - dir * headSize, fromY - headSize * 0.6);
    ctx.lineTo(toX - dir * headSize, fromY + headSize * 0.6);
    ctx.closePath();
    ctx.fill();

    ctx.textAlign = "center";
    ctx.font = "bold " + 12 * dpr + "px sans-serif";
    ctx.fillText(label, toX + dir * 14 * dpr, fromY + 4 * dpr);
    ctx.font = 10 * dpr + "px sans-serif";
    ctx.fillText(valueText, (fromX + toX) / 2, fromY - 8 * dpr);
  };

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
    const vColor = "#2A9D8F";
    const aColor = "#E76F51";

    const carPos = stateRef.current.x;
    const curV = stateRef.current.v;
    const curA = stateRef.current.a;

    const groundY = h * 0.78;
    ctx.fillStyle = roadColor;
    ctx.fillRect(0, groundY, w, h - groundY);

    const pxPerM = 8 * dpr;

    const dashOffset = (((carPos % 10) + 10) % 10) * pxPerM;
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
    const firstMark = Math.floor((carPos - w / pxPerM / 2) / spacing) * spacing;
    for (let m = firstMark; m < carPos + w / pxPerM / 2 + spacing; m += spacing) {
      const mx = w / 2 + (m - carPos) * pxPerM;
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

    // vetores de velocidade e aceleração, centrados no carrinho
    const centerX = w / 2;
    const vScale = 2.2 * dpr; // px por (m/s)
    const aScale = 12 * dpr; // px por (m/s^2)
    const maxArrow = 90 * dpr;

    let vLen = curV * vScale;
    vLen = Math.max(-maxArrow, Math.min(maxArrow, vLen));
    drawArrow(ctx, centerX, drawY - 30 * dpr, vLen, vColor, dpr, "v", fmt(curV, 1) + " m/s");

    let aLen = curA * aScale;
    aLen = Math.max(-maxArrow, Math.min(maxArrow, aLen));
    drawArrow(ctx, centerX, drawY - 58 * dpr, aLen, aColor, dpr, "a", fmt(curA, 1) + " m/s\u00b2");
  }, []);

  const step = useCallback(
    (now) => {
      if (lastFrameRef.current === null) lastFrameRef.current = now;
      const dt = Math.min((now - lastFrameRef.current) / 1000, 0.05);
      lastFrameRef.current = now;

      const s = stateRef.current;
      s.t += dt;

      let vNext = s.v + s.a * dt;
      let isAtCap = false;
      if (vNext >= VMAX) {
        vNext = VMAX;
        isAtCap = true;
      } else if (vNext <= -VMAX) {
        vNext = -VMAX;
        isAtCap = true;
      }
      s.x += ((s.v + vNext) / 2) * dt; // trapézio: integra a posição com a média da velocidade no passo
      s.v = vNext;

      // o slider NUNCA muda de intervalo (fica sempre -5..5). Só o valor
      // atual da aceleração é reconduzido a 0 no instante em que o
      // carrinho atinge o limite de velocidade pela primeira vez.
      const newCapSide = isAtCap ? (vNext > 0 ? 1 : -1) : 0;
      if (newCapSide !== s.capSide) {
        if (newCapSide !== 0 && s.capSide === 0) {
          s.a = 0;
          setAcc(0);
        }
        s.capSide = newCapSide;
        setCapSide(newCapSide);
      }

      draw();
      setT(s.t);
      setX(s.x);
      setV(s.v);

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
      stateRef.current = { t: 0, x: x0, v: v0, x0: x0, v0: v0, a: acc, capSide: 0 };
      setT(0);
      setX(x0);
      setV(v0);
      setCapSide(0);
      setStarted(true);
    }
    setRunning(true);
  };

  const handlePause = () => setRunning(false);

  const handleReset = () => {
    setRunning(false);
    setStarted(false);
    setCapSide(0);
    stateRef.current = { t: 0, x: x0, v: v0, x0: x0, v0: v0, a: acc, capSide: 0 };
    setT(0);
    setX(x0);
    setV(v0);
    requestAnimationFrame(draw);
  };

  const onX0Change = (val) => {
    setX0(val);
    if (!started) {
      stateRef.current.x = val;
      stateRef.current.x0 = val;
      setX(val);
      requestAnimationFrame(draw);
    }
  };
  const onV0Change = (val) => {
    setV0(val);
    if (!started) {
      stateRef.current.v = val;
      stateRef.current.v0 = val;
      setV(val);
      requestAnimationFrame(draw);
    }
  };
  const onAccChange = (val) => {
    const clamped = Math.max(ACC_MIN, Math.min(ACC_MAX, val));
    setAcc(clamped);
    stateRef.current.a = clamped;
    if (!running) requestAnimationFrame(draw);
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
            className="w-full disabled:opacity-40"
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
            className="w-full disabled:opacity-40"
          />
          <div className="text-sm font-medium">{fmt(v0, 0)} m/s</div>
        </div>
        <div>
          <label className="block text-sm text-neutral-500 mb-1">Aceleração a (m/s²)</label>
          <input
            type="range"
            min={ACC_MIN}
            max={ACC_MAX}
            step="any"
            value={acc}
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

      <div className="rounded-md overflow-hidden bg-neutral-100">
        <div className="flex items-center justify-between px-3 py-1.5 text-xs bg-neutral-200/70">
          <span className="text-neutral-600">Velocidade limite: ±40 m/s</span>
          {capSide !== 0 && (
            <span className="font-medium text-orange-600">No limite — só desacelera</span>
          )}
        </div>
        <div className="relative h-40">
          <canvas ref={canvasRef} className="block w-full h-full" />
        </div>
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
    </div>
  );
}
