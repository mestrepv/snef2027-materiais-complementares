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
 * --- Prompt 6 ---
 * "Mas no limite ao tentar desacelerar o controle não é contínuo, o
 * controle pula. Considero que deve fixar a aceleração entre -5 m/s² e
 * 5 m/s², pois não faz sentido um ponto do slider que indicava aceleração
 * máxima passar a indicar zero. Mantenha os valores fixos no slider,
 * apenas o ponto deve voltar para o zero. Registre e crie a próxima
 * versão"
 *
 * (Resultado 6: mru_simulacao_v5.jsx. Causa do "pulo" identificada: o
 * próprio intervalo do slider mudava dinamicamente ao atingir o limite de
 * velocidade, então a mesma posição do cursor passava a representar um
 * valor diferente. Correção: intervalo do slider fixo em -5 a 5 m/s²
 * durante toda a simulação; ao atingir ±40 m/s, apenas o valor atual da
 * aceleração é reconduzido a 0 — um evento discreto, sem alterar a escala
 * do controle.)
 *
 * --- Prompt 7 (prompt atual) ---
 * "Agora vamos dividir o canvas no estilo do Geogebra. Os parâmetros
 * devem ficar na lateral esquerda, o simulador deve ficar no meio e na
 * lateral direita quero a construção dos gráficos em tempo real usando
 * referencial cartesiano adequado e ajustável de forma contínua com o
 * movimento. O campo esquerdo deve conter 3 tabs, tab1:Gráfico a x t,
 * tab2: grafico v x t e tab3: Gráfico s x t, sendo que no gráfico 3 deve
 * ter um segmento de reta tangente a cada instante indicando a velocidade
 * instantânea. Quero que o estudante relacione a inclinação da reta
 * tangente com a velocidade instantânea."
 *
 * Observação registrada: o prompt pede as 3 abas no "campo esquerdo", mas
 * a frase anterior já havia definido a lateral esquerda como a área dos
 * parâmetros e a lateral direita como a área dos gráficos. Interpretei
 * isso como uma troca de termos (esquerda/direita) e implementei as 3
 * abas — a × t, v × t e s × t — no painel de gráficos da direita, que é
 * onde o pedido, lido em conjunto, faz sentido.
 *
 * (Resultado 7: este arquivo — mru_simulacao_v6.jsx. Layout dividido em
 * três colunas ao estilo GeoGebra: parâmetros e controles à esquerda,
 * carrinho/vetores/câmera ao centro, e um painel de gráficos com 3 abas à
 * direita (a×t, v×t, s×t). Cada gráfico usa eixos cartesianos com
 * escala "nice number" que se reajustam continuamente conforme a
 * simulação avança (tanto o eixo do tempo quanto o eixo da grandeza). O
 * gráfico s×t (aba 3) desenha, a cada quadro, um segmento de reta
 * tangente à curva no instante atual, com inclinação igual à velocidade
 * instantânea, rotulado com o valor de v — para o estudante relacionar
 * visualmente a inclinação da tangente com a velocidade instantânea. Os
 * dados são amostrados a 10 Hz e reamostrados (mantendo 1 a cada 2 pontos)
 * quando o buffer cresce demais, já que a simulação não tem limite de
 * tempo.)
 * ============================================================================
 */

import React, { useRef, useState, useEffect, useCallback } from "react";

const VMAX = 40;
const ACC_MIN = -5;
const ACC_MAX = 5;
const SAMPLE_DT = 0.1; // segundos entre amostras dos gráficos
const MAX_SAMPLES = 1500;

function niceNum(range, round) {
  if (range <= 0) range = 1;
  const exponent = Math.floor(Math.log10(range));
  const fraction = range / Math.pow(10, exponent);
  let niceFraction;
  if (round) {
    if (fraction < 1.5) niceFraction = 1;
    else if (fraction < 3) niceFraction = 2;
    else if (fraction < 7) niceFraction = 5;
    else niceFraction = 10;
  } else {
    if (fraction <= 1) niceFraction = 1;
    else if (fraction <= 2) niceFraction = 2;
    else if (fraction <= 5) niceFraction = 5;
    else niceFraction = 10;
  }
  return niceFraction * Math.pow(10, exponent);
}

function niceAxis(min, max, ticks) {
  const range = niceNum(max - min, false);
  const step = niceNum(range / (ticks - 1), true);
  const niceMin = Math.floor(min / step) * step;
  const niceMax = Math.ceil(max / step) * step;
  return { min: niceMin, max: niceMax, step };
}

const TABS = [
  { key: "a", title: "a \u00d7 t", label: "Acelera\u00e7\u00e3o", unit: "m/s\u00b2", color: "#E76F51" },
  { key: "v", title: "v \u00d7 t", label: "Velocidade", unit: "m/s", color: "#2A9D8F" },
  { key: "x", title: "s \u00d7 t", label: "Posi\u00e7\u00e3o", unit: "m", color: "#378ADD" },
];

export default function MRUVSimulator() {
  const [x0, setX0] = useState(0);
  const [v0, setV0] = useState(0);
  const [acc, setAcc] = useState(2);

  const [running, setRunning] = useState(false);
  const [started, setStarted] = useState(false);
  const [capSide, setCapSide] = useState(0); // 0 = livre, 1 = no limite +40, -1 = no limite -40

  const [t, setT] = useState(0);
  const [x, setX] = useState(0);
  const [v, setV] = useState(0);

  const [activeTab, setActiveTab] = useState("x");

  const simCanvasRef = useRef(null);
  const graphCanvasRef = useRef(null);
  const rafRef = useRef(null);
  const lastFrameRef = useRef(null);
  const activeTabRef = useRef("x");
  const samplesRef = useRef([]); // [{t,a,v,x}]
  const stateRef = useRef({ t: 0, x: 0, v: 0, x0: 0, v0: 0, a: 0, capSide: 0 });

  const fmt = (n, d) => (Math.round(n * Math.pow(10, d)) / Math.pow(10, d)).toFixed(d);

  const prepareCanvas = (canvas) => {
    const dpr = window.devicePixelRatio || 1;
    const rect = canvas.parentElement.getBoundingClientRect();
    if (canvas.width !== rect.width * dpr || canvas.height !== rect.height * dpr) {
      canvas.width = rect.width * dpr;
      canvas.height = rect.height * dpr;
      canvas.style.width = rect.width + "px";
      canvas.style.height = rect.height + "px";
    }
    return { ctx: canvas.getContext("2d"), w: canvas.width, h: canvas.height, dpr };
  };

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

  const drawSim = useCallback(() => {
    const canvas = simCanvasRef.current;
    if (!canvas) return;
    const { ctx, w, h, dpr } = prepareCanvas(canvas);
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

    const centerX = w / 2;
    const vScale = 2.2 * dpr;
    const aScale = 12 * dpr;
    const maxArrow = 90 * dpr;

    let vLen = curV * vScale;
    vLen = Math.max(-maxArrow, Math.min(maxArrow, vLen));
    drawArrow(ctx, centerX, drawY - 30 * dpr, vLen, vColor, dpr, "v", fmt(curV, 1) + " m/s");

    let aLen = curA * aScale;
    aLen = Math.max(-maxArrow, Math.min(maxArrow, aLen));
    drawArrow(ctx, centerX, drawY - 58 * dpr, aLen, aColor, dpr, "a", fmt(curA, 1) + " m/s\u00b2");
  }, []);

  const drawGraph = useCallback(() => {
    const canvas = graphCanvasRef.current;
    if (!canvas) return;
    const { ctx, w, h, dpr } = prepareCanvas(canvas);
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.clearRect(0, 0, w, h);

    const dark = window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
    const gridColor = dark ? "#3a3a37" : "#e2e0d6";
    const axisColor = dark ? "#8a8983" : "#8c8a80";
    const textColor = dark ? "#cfcdc6" : "#5c5a52";

    const tabInfo = TABS.find((tb) => tb.key === activeTabRef.current) || TABS[2];
    const samples = samplesRef.current;

    const marginLeft = 46 * dpr;
    const marginRight = 14 * dpr;
    const marginTop = 16 * dpr;
    const marginBottom = 30 * dpr;
    const plotW = Math.max(1, w - marginLeft - marginRight);
    const plotH = Math.max(1, h - marginTop - marginBottom);

    const curT = stateRef.current.t;
    const tMaxRaw = Math.max(curT, samples.length ? samples[samples.length - 1].t : 0, 1);
    const tPad = Math.max(1, tMaxRaw * 0.12);
    const xAxis = niceAxis(0, tMaxRaw + tPad, 5);

    let yMinRaw = 0;
    let yMaxRaw = 0;
    for (let i = 0; i < samples.length; i++) {
      const val = samples[i][tabInfo.key];
      if (val < yMinRaw) yMinRaw = val;
      if (val > yMaxRaw) yMaxRaw = val;
    }
    if (yMinRaw === 0 && yMaxRaw === 0) {
      yMinRaw = -1;
      yMaxRaw = 1;
    }
    const yPad = (yMaxRaw - yMinRaw) * 0.15 || 1;
    const yAxis = niceAxis(yMinRaw - yPad, yMaxRaw + yPad, 5);

    const mapT = (tv) => marginLeft + ((tv - xAxis.min) / (xAxis.max - xAxis.min)) * plotW;
    const mapV = (val) => marginTop + (1 - (val - yAxis.min) / (yAxis.max - yAxis.min)) * plotH;

    // grade
    ctx.strokeStyle = gridColor;
    ctx.lineWidth = 1 * dpr;
    ctx.fillStyle = textColor;
    ctx.font = 10 * dpr + "px sans-serif";

    ctx.textAlign = "center";
    for (let xv = xAxis.min; xv <= xAxis.max + 1e-9; xv += xAxis.step) {
      const px = mapT(xv);
      ctx.beginPath();
      ctx.moveTo(px, marginTop);
      ctx.lineTo(px, marginTop + plotH);
      ctx.stroke();
      ctx.fillText(fmt(xv, xAxis.step < 1 ? 1 : 0), px, marginTop + plotH + 14 * dpr);
    }
    ctx.textAlign = "right";
    for (let yv = yAxis.min; yv <= yAxis.max + 1e-9; yv += yAxis.step) {
      const py = mapV(yv);
      ctx.beginPath();
      ctx.moveTo(marginLeft, py);
      ctx.lineTo(marginLeft + plotW, py);
      ctx.stroke();
      ctx.fillText(fmt(yv, yAxis.step < 1 ? 1 : 0), marginLeft - 6 * dpr, py + 3 * dpr);
    }

    // eixos (t=0 e valor=0), mais fortes
    ctx.strokeStyle = axisColor;
    ctx.lineWidth = 1.6 * dpr;
    if (xAxis.min <= 0 && xAxis.max >= 0) {
      const px0 = mapT(0);
      ctx.beginPath();
      ctx.moveTo(px0, marginTop);
      ctx.lineTo(px0, marginTop + plotH);
      ctx.stroke();
    }
    if (yAxis.min <= 0 && yAxis.max >= 0) {
      const py0 = mapV(0);
      ctx.beginPath();
      ctx.moveTo(marginLeft, py0);
      ctx.lineTo(marginLeft + plotW, py0);
      ctx.stroke();
    }

    // rótulos dos eixos
    ctx.textAlign = "left";
    ctx.fillStyle = textColor;
    ctx.font = 11 * dpr + "px sans-serif";
    ctx.fillText("t (s)", marginLeft + plotW - 24 * dpr, marginTop + plotH + 14 * dpr);
    ctx.fillText(tabInfo.label + " (" + tabInfo.unit + ")", marginLeft, 12 * dpr);

    // curva
    if (samples.length > 1) {
      ctx.strokeStyle = tabInfo.color;
      ctx.lineWidth = 2.2 * dpr;
      ctx.beginPath();
      for (let i = 0; i < samples.length; i++) {
        const px = mapT(samples[i].t);
        const py = mapV(samples[i][tabInfo.key]);
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.stroke();
    }

    // ponto atual
    if (samples.length > 0) {
      const last = samples[samples.length - 1];
      const px = mapT(last.t);
      const py = mapV(last[tabInfo.key]);
      ctx.fillStyle = tabInfo.color;
      ctx.beginPath();
      ctx.arc(px, py, 3.5 * dpr, 0, Math.PI * 2);
      ctx.fill();

      // reta tangente apenas no gráfico s x t: inclinação = velocidade instantânea
      if (tabInfo.key === "x") {
        const curV = stateRef.current.v;
        const deltaT = (xAxis.max - xAxis.min) * 0.12;
        const t1 = last.t - deltaT;
        const t2 = last.t + deltaT;
        const s1 = last.x - curV * deltaT;
        const s2 = last.x + curV * deltaT;
        ctx.strokeStyle = "#E76F51";
        ctx.lineWidth = 2 * dpr;
        ctx.setLineDash([6 * dpr, 4 * dpr]);
        ctx.beginPath();
        ctx.moveTo(mapT(t1), mapV(s1));
        ctx.lineTo(mapT(t2), mapV(s2));
        ctx.stroke();
        ctx.setLineDash([]);

        ctx.fillStyle = "#E76F51";
        ctx.font = "bold " + 11 * dpr + "px sans-serif";
        ctx.textAlign = "left";
        ctx.fillText(
          "inclina\u00e7\u00e3o = v = " + fmt(curV, 1) + " m/s",
          Math.min(marginLeft + plotW - 4 * dpr, mapT(t2) + 6 * dpr),
          mapV(s2) - 6 * dpr
        );
      }
    }
  }, []);

  const pushSample = () => {
    const s = stateRef.current;
    const arr = samplesRef.current;
    const last = arr[arr.length - 1];
    if (!last || s.t - last.t >= SAMPLE_DT) {
      arr.push({ t: s.t, a: s.a, v: s.v, x: s.x });
      if (arr.length > MAX_SAMPLES) {
        samplesRef.current = arr.filter((_, i) => i % 2 === 0);
      }
    }
  };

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
      s.x += ((s.v + vNext) / 2) * dt;
      s.v = vNext;

      const newCapSide = isAtCap ? (vNext > 0 ? 1 : -1) : 0;
      if (newCapSide !== s.capSide) {
        if (newCapSide !== 0 && s.capSide === 0) {
          s.a = 0;
          setAcc(0);
        }
        s.capSide = newCapSide;
        setCapSide(newCapSide);
      }

      pushSample();
      drawSim();
      drawGraph();
      setT(s.t);
      setX(s.x);
      setV(s.v);

      rafRef.current = requestAnimationFrame(step);
    },
    [drawSim, drawGraph]
  );

  useEffect(() => {
    drawSim();
    drawGraph();
    const onResize = () => {
      drawSim();
      drawGraph();
    };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    activeTabRef.current = activeTab;
    drawGraph();
  }, [activeTab, drawGraph]);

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
      samplesRef.current = [{ t: 0, a: acc, v: v0, x: x0 }];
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
    samplesRef.current = [];
    setT(0);
    setX(x0);
    setV(v0);
    requestAnimationFrame(() => {
      drawSim();
      drawGraph();
    });
  };

  const onX0Change = (val) => {
    setX0(val);
    if (!started) {
      stateRef.current.x = val;
      stateRef.current.x0 = val;
      setX(val);
      requestAnimationFrame(drawSim);
    }
  };
  const onV0Change = (val) => {
    setV0(val);
    if (!started) {
      stateRef.current.v = val;
      stateRef.current.v0 = val;
      setV(val);
      requestAnimationFrame(drawSim);
    }
  };
  const onAccChange = (val) => {
    const clamped = Math.max(ACC_MIN, Math.min(ACC_MAX, val));
    setAcc(clamped);
    stateRef.current.a = clamped;
    if (!running) requestAnimationFrame(drawSim);
  };

  return (
    <div className="w-full max-w-6xl mx-auto p-4 font-sans">
      <div className="flex flex-col lg:flex-row gap-4">
        {/* ---------- coluna esquerda: parâmetros ---------- */}
        <div className="lg:w-56 shrink-0 flex flex-col gap-4">
          <div>
            <label className="block text-sm text-neutral-500 mb-1">Posição inicial x0 (m)</label>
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
            <label className="block text-sm text-neutral-500 mb-1">Velocidade inicial v0 (m/s)</label>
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

          <div className="flex flex-col gap-2 pt-2">
            <button
              onClick={handleStart}
              disabled={running}
              className="border border-neutral-300 rounded-md py-2 text-sm font-medium disabled:opacity-40 hover:bg-neutral-100"
            >
              {started ? "Continuar" : "Iniciar"}
            </button>
            <button
              onClick={handlePause}
              disabled={!running}
              className="border border-neutral-300 rounded-md py-2 text-sm font-medium disabled:opacity-40 hover:bg-neutral-100"
            >
              Pausar
            </button>
            <button
              onClick={handleReset}
              className="border border-neutral-300 rounded-md py-2 text-sm font-medium hover:bg-neutral-100"
            >
              Reiniciar
            </button>
          </div>

          <div className="grid grid-cols-2 gap-2 pt-2">
            <div className="bg-neutral-100 rounded-md p-2 text-center">
              <div className="text-[11px] text-neutral-500">tempo</div>
              <div className="text-sm font-medium">{fmt(t, 1)} s</div>
            </div>
            <div className="bg-neutral-100 rounded-md p-2 text-center">
              <div className="text-[11px] text-neutral-500">posição</div>
              <div className="text-sm font-medium">{fmt(x, 1)} m</div>
            </div>
            <div className="bg-neutral-100 rounded-md p-2 text-center">
              <div className="text-[11px] text-neutral-500">velocidade</div>
              <div className="text-sm font-medium">{fmt(v, 1)} m/s</div>
            </div>
            <div className="bg-neutral-100 rounded-md p-2 text-center">
              <div className="text-[11px] text-neutral-500">aceleração</div>
              <div className="text-sm font-medium">{fmt(acc, 1)} m/s²</div>
            </div>
          </div>
        </div>

        {/* ---------- coluna central: simulador ---------- */}
        <div className="flex-1 min-w-[260px] flex flex-col gap-2">
          <div className="rounded-md overflow-hidden bg-neutral-100">
            <div className="flex items-center justify-between px-3 py-1.5 text-xs bg-neutral-200/70">
              <span className="text-neutral-600">Velocidade limite: ±40 m/s</span>
              {capSide !== 0 && (
                <span className="font-medium text-orange-600">No limite — só desacelera</span>
              )}
            </div>
            <div className="relative h-56 lg:h-[420px]">
              <canvas ref={simCanvasRef} className="block w-full h-full" />
            </div>
          </div>
        </div>

        {/* ---------- coluna direita: gráficos com abas ---------- */}
        <div className="lg:w-80 shrink-0 flex flex-col gap-2">
          <div className="flex gap-1">
            {TABS.map((tb) => (
              <button
                key={tb.key}
                onClick={() => setActiveTab(tb.key)}
                className={
                  "flex-1 text-xs font-medium py-1.5 rounded-t-md border-b-2 " +
                  (activeTab === tb.key
                    ? "border-neutral-800 bg-neutral-100 text-neutral-900"
                    : "border-transparent bg-neutral-50 text-neutral-500 hover:bg-neutral-100")
                }
              >
                {tb.title}
              </button>
            ))}
          </div>
          <div className="rounded-md overflow-hidden bg-white border border-neutral-200">
            <div className="relative h-56 lg:h-[420px]">
              <canvas ref={graphCanvasRef} className="block w-full h-full" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
