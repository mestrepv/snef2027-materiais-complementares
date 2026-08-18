# Registro de pesquisa do percurso reconstruído

Transcrição literal do cabeçalho de `fontes-jsx/mru_simulacao_v6.jsx`, o arquivo
final do percurso. O cabeçalho foi escrito pela própria ferramenta a partir do
terceiro pedido, e traz os sete pedidos na íntegra, o resultado de cada etapa e
um adendo do autor. Nada foi reescrito aqui.

---

```
============================================================================
REGISTRO DE PESQUISA — Uso de IA no ensino de Física
============================================================================
Modelo utilizado: Claude Sonnet 5 (Anthropic), via interface de chat
                   (claude.ai), com a ferramenta de geração de artefatos
                   de código habilitada.

Artefato: Simulação interativa de Movimento Retilíneo Uniformemente
          Variado (MRUV) em React/JSX.

Sequência de prompts (na íntegra, na ordem em que foram enviados):

--- Prompt 1 ---
"Crie uma simualação interativa para simular um movimento retilineo com
aceleração constante permitindo que o estudante escolha os parametros
posição inicial, velocidade inicial e aceleração e depois escolha
iniciar.
A medida que a simulação avança a camera deve ficar fixa no carrinho. Os
parametros devem aumentar de forma contínua e sem limite de tempo, para
um sistema acelerado a velocidade não deve ultrapassar 40 m/s."

(Resultado 1: simulação em HTML/Canvas puro, renderizada como widget
interativo inline no chat — sliders para x0, v0 e a; botão Iniciar;
câmera acompanhando o carrinho; velocidade limitada a ±40 m/s.)

--- Prompt 2 ---
"Crie uma simualação interativa JSX para simular um movimento retilineo
com aceleração constante permitindo que o estudante escolha os
parametros posição inicial, velocidade inicial e aceleração e depois
escolha iniciar.
A medida que a simulação avança a camera deve ficar fixa no carrinho. Os
parametros devem aumentar de forma contínua e sem limite de tempo, para
um sistema acelerado a velocidade não deve ultrapassar 40 m/s."

(Resultado 2: mesmo comportamento, reescrito como componente React
(mru_simulacao.jsx), com estado em useRef para o loop de animação e
useState para os valores exibidos na tela.)

--- Prompt 3 ---
"A simulação deve mostrar os vetores velocidade e aceleração que atual
sobre o carrinho. Apenas as condições iniciais não podem ser alteradas
depois de iniciar. O estudante deve conseguir alterar a aceleração.
Depois de atingir a velocidade máxima, o card e slider deve levar a
aceleração para zero, permitindo apenas uma desaceleração.

Crie uma nova simulação ajustando a etapa anterior. Eu estou realizando
uma pesquisa do uso da IA no ensino de física e preciso salvar o modelo
utilizado, a sequência de prompts e o resultado obtido. Escreva o prompt
como comentário no código do artefato. Incluindo esse na íntegra."

(Resultado 3: mru_simulacao_v2.jsx. Adicionados vetores de velocidade e
aceleração desenhados sobre o carrinho, com comprimento proporcional à
magnitude e sentido conforme o sinal. x0 e v0 continuam bloqueados após
"Iniciar"; o slider de aceleração passa a ficar ativo durante toda a
simulação. Ao atingir ±40 m/s pela primeira vez, a aceleração é forçada
a 0 e o slider fica travado, permanentemente, do lado que só permite
desacelerar.)

--- Prompt 4 ---
"Para velocidade de módulo menor do que 40 m/s, o sistema deve permitir
alterar a aceleração. Para que fique visível o corportamento do
carrinho quando a velocidade e a aceleração tem o mesmo sentido e
sentidos diferentes. Justificativa pedagógica. A limitação em 40 m/s é
porque o painel dos carros de passeio não costuma ultrapassar 200 km/h.
Faça o ajuste em uma nova versão JSX. Não inclua justificativa
pedagógica na simulação."

[ADENDO DO AUTOR — registrado a posteriori em 16/08/2026. Não fazia parte
 do prompt enviado; fica aqui para preservar o raciocínio didático que o
 prompt não explicitou.]

 O teto de 40 m/s foi escolhido por plausibilidade local, e não por
 mecânica. A velocidade máxima nas rodovias brasileiras costuma ser
 100 km/h, enquanto os painéis dos carros de passeio exibem até cerca de
 220 km/h, fundo de escala que não corresponde a nenhum uso real. Os
 40 m/s equivalem a 144 km/h: acima do limite legal, de modo que o
 estudante veja o carrinho ultrapassar a velocidade da estrada, e bem
 abaixo do fundo de escala do painel, de modo que o valor continue
 reconhecível como algo que um carro de passeio faz. É esse o argumento
 que seria usado em sala, e é ele, e não os 200 km/h citados no prompt,
 que justifica o valor.

(Resultado 4: mru_simulacao_v3.jsx. A restrição do slider de aceleração
deixou de ser permanente: passou a valer apenas enquanto o carrinho está
exatamente em ±40 m/s (só reduzir ou manter a velocidade nesse
instante). Abaixo de 40 m/s, o slider volta a aceitar qualquer valor
entre -10 e 10 m/s², permitindo observar repetidamente os regimes de
mesmo sentido/sentido oposto entre v e a. Nenhum texto de justificativa
pedagógica foi incluído na interface.)

--- Prompt 5 ---
"Permita um controle deslizante contínuo do slider aceleração. Remova a
indicação da velocidade limite do slider. A velocidade limite deve
aparecer na parte superior da área da simulação. Crie a versão 4"

(Resultado 5: mru_simulacao_v4.jsx. Slider de aceleração com passo
contínuo (step="any"). Removido o aviso "— no limite" do rótulo do
slider e a nota de rodapé sobre o limite; adicionada uma barra fixa no
topo da área da simulação, acima do canvas, mostrando "Velocidade
limite: ±40 m/s" permanentemente, com indicador extra quando o carrinho
está de fato no limite.)

--- Prompt 6 ---
"Mas no limite ao tentar desacelerar o controle não é contínuo, o
controle pula. Considero que deve fixar a aceleração entre -5 m/s² e
5 m/s², pois não faz sentido um ponto do slider que indicava aceleração
máxima passar a indicar zero. Mantenha os valores fixos no slider,
apenas o ponto deve voltar para o zero. Registre e crie a próxima
versão"

(Resultado 6: mru_simulacao_v5.jsx. Causa do "pulo" identificada: o
próprio intervalo do slider mudava dinamicamente ao atingir o limite de
velocidade, então a mesma posição do cursor passava a representar um
valor diferente. Correção: intervalo do slider fixo em -5 a 5 m/s²
durante toda a simulação; ao atingir ±40 m/s, apenas o valor atual da
aceleração é reconduzido a 0 — um evento discreto, sem alterar a escala
do controle.)

--- Prompt 7 (prompt atual) ---
"Agora vamos dividir o canvas no estilo do Geogebra. Os parâmetros
devem ficar na lateral esquerda, o simulador deve ficar no meio e na
lateral direita quero a construção dos gráficos em tempo real usando
referencial cartesiano adequado e ajustável de forma contínua com o
movimento. O campo esquerdo deve conter 3 tabs, tab1:Gráfico a x t,
tab2: grafico v x t e tab3: Gráfico s x t, sendo que no gráfico 3 deve
ter um segmento de reta tangente a cada instante indicando a velocidade
instantânea. Quero que o estudante relacione a inclinação da reta
tangente com a velocidade instantânea."

Observação registrada: o prompt pede as 3 abas no "campo esquerdo", mas
a frase anterior já havia definido a lateral esquerda como a área dos
parâmetros e a lateral direita como a área dos gráficos. Interpretei
isso como uma troca de termos (esquerda/direita) e implementei as 3
abas — a × t, v × t e s × t — no painel de gráficos da direita, que é
onde o pedido, lido em conjunto, faz sentido.

(Resultado 7: este arquivo — mru_simulacao_v6.jsx. Layout dividido em
três colunas ao estilo GeoGebra: parâmetros e controles à esquerda,
carrinho/vetores/câmera ao centro, e um painel de gráficos com 3 abas à
direita (a×t, v×t, s×t). Cada gráfico usa eixos cartesianos com
escala "nice number" que se reajustam continuamente conforme a
simulação avança (tanto o eixo do tempo quanto o eixo da grandeza). O
gráfico s×t (aba 3) desenha, a cada quadro, um segmento de reta
tangente à curva no instante atual, com inclinação igual à velocidade
instantânea, rotulado com o valor de v — para o estudante relacionar
visualmente a inclinação da tangente com a velocidade instantânea. Os
dados são amostrados a 10 Hz e reamostrados (mantendo 1 a cada 2 pontos)
quando o buffer cresce demais, já que a simulação não tem limite de
tempo.)
============================================================================
```
