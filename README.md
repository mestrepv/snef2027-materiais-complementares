# Materiais complementares

[![DOI](https://zenodo.org/badge/DOI/10.5281/zenodo.21997098.svg)](https://doi.org/10.5281/zenodo.21997098)

Artefatos que acompanham o artigo **Modelagem de conceitos de cinemática em simulações
interativas construídas com inteligência artificial generativa**, submetido ao XXVII
Simpósio Nacional de Ensino de Física.

Paulo Vicente Moreira dos Santos  
Instituto Federal da Bahia, Campus Simões Filho  
Programa de Pós-Graduação em Difusão do Conhecimento, PPGDC (IFBA/UFBA/UNEB/SENAI CIMATEC)

O artigo relata o primeiro ciclo de uma pesquisa baseada em design em que três simulações
de cinemática foram especificadas em linguagem natural e construídas com inteligência
artificial generativa, sem que o professor escrevesse uma linha de código. Este repositório
reúne o que foi produzido, para que qualquer pessoa possa abrir os artefatos, ler o código
e conferir as afirmações do texto.

## O que está aqui

```
index.html                       página de entrada, com links para tudo
simulacoes/                      os três artefatos descritos na seção 5
percurso-reconstruido/
  registro-de-pesquisa.md        os sete prompts na íntegra e o resultado de cada etapa
  fontes-jsx/                    o que o modelo entregou, sem edição
  html/                          os mesmos componentes, executáveis no navegador
vendor/                          React, ReactDOM e Tailwind, usados pela pasta html/
LICENSE                          Creative Commons Atribuição 4.0 Internacional
CITATION.cff                     dados de citação lidos pelo GitHub
```

Abrir `index.html` é o caminho mais curto para ver tudo. Publicada, ela fica em
https://mestrepv.github.io/snef2027-materiais-complementares/, que é o endereço a divulgar.

## As três simulações

| Arquivo | O que faz |
|---|---|
| `simulacoes/1-movimento-retilineo.html` | MRU e MRUV como casos particulares do movimento com aceleração constante. Posição inicial, velocidade inicial e aceleração ficam sob controle por meio de controles deslizantes. |
| `simulacoes/2-pista-de-teste.html` | Os controles deslizantes dão lugar a pedais. Com acelerar, frear e ré, o estudante comanda o carro e vê os gráficos se construírem. Traz o modo Missão, em que é preciso parar sobre a marca dos 300 m. |
| `simulacoes/3-pista-aceleracao-variavel.html` | Duas físicas no mesmo carro, o MRUV ideal e o modo realista, em que a aceleração varia com a velocidade e com o tempo e a velocidade máxima emerge do equilíbrio entre tração e resistência. |

Basta abrir cada arquivo no navegador. Os dois primeiros carregam a biblioteca KaTeX de um
CDN e os três usam uma fonte do Google Fonts, então convém estar com a internet ligada na
primeira abertura. A física de todos eles roda localmente, sem rede.

Os arquivos estão exatamente como foram publicados, porque são o objeto de estudo do artigo.
Nenhuma correção foi aplicada aqui.

## O percurso reconstruído

A seção 6 do artigo relata uma reconstrução do percurso, feita com uma conta gratuita e menos
de uma hora de trabalho, em sete prompts escritos em linguagem natural. O modelo utilizado foi
o Claude Sonnet 5, da Anthropic, pela interface de chat do claude.ai, com a ferramenta de
geração de artefatos de código habilitada.

A partir do terceiro prompt, a ferramenta passou a gravar no cabeçalho do código o modelo
utilizado, a sequência de prompts na íntegra e o resultado de cada etapa. Esse cabeçalho está
transcrito em `percurso-reconstruido/registro-de-pesquisa.md` e é a fonte para quem quiser
acompanhar o raciocínio prompt a prompt.

**O que estas seis versões são.** Elas registram um percurso de menos de uma hora e entregam
o núcleo do simulador, com a física correta e os controles funcionando. Elas não são o artefato
acabado, e chegar ao acabamento exigiria mais horas de trabalho. Quem procura os artefatos
prontos para levar à sala de aula deve abrir a pasta `simulacoes/`. Quem quer ver como o núcleo
aparece prompt a prompt está no lugar certo aqui. A aparência destas versões é a que o modelo
entregou, e ela foi preservada de propósito, porque é o objeto de estudo do artigo.

| Fonte | Etapa | O que mudou |
|---|---|---|
| `mru_simulacao.jsx` | prompt 2 | Primeira versão como componente React. |
| `mru_simulacao_v2.jsx` | prompt 3 | Vetores de velocidade e aceleração sobre o carrinho, e o registro dos prompts passa a ser gravado no cabeçalho. |
| `mru_simulacao_v3.jsx` | prompt 4 | A aceleração volta a ser ajustável abaixo do teto de 40 m/s, para tornar visível o comportamento quando velocidade e aceleração têm o mesmo sentido e sentidos diferentes. |
| `mru_simulacao_v4.jsx` | prompt 5 | Controle deslizante contínuo, e a velocidade limite migra para o topo da área de simulação. |
| `mru_simulacao_v5.jsx` | prompt 6 | A escala da aceleração fica fixa entre −5 m/s² e 5 m/s². |
| `mru_simulacao_v6.jsx` | prompt 7 | Layout em três colunas, abas para os gráficos a×t, v×t e s×t, e um segmento de reta tangente sobre a curva de posição. |

O primeiro prompt não tem arquivo correspondente, porque o resultado dele foi um widget em
HTML e Canvas puro, renderizado dentro da própria conversa.

Cada página de `html/` abre com a simulação. Logo abaixo dela vêm os botões de etapa anterior
e próxima etapa, e depois, recolhidos, o **prompt que a produziu, na íntegra**, e o resumo do
que mudou naquela etapa. Os dois textos são transcrições do cabeçalho de registro que a
ferramenta gravou no próprio código, e não paráfrases. A etapa do prompt 4 traz ainda o adendo
em que o autor registra, a posteriori, por que o teto ficou em 40 m/s. As páginas são
encadeadas, então dá para percorrer as seis etapas na ordem e ver o simulador mudar a cada
prompt.

### Por que existem duas pastas

Os arquivos de `fontes-jsx/` são as fontes de registro. Eles estão **exatamente como o modelo
os entregou**, com os nomes originais, e é a eles que o artigo se refere. Um componente React
solto não abre no navegador, então cada um foi embrulhado num HTML equivalente em `html/`.

O que foi feito para gerar cada HTML, e nada além disso:

1. a linha `import React, { ... } from "react"` virou uma desestruturação do React global;
2. `export default function` virou `function`;
3. o JSX foi transpilado com o Babel 7, preset `react`, fora do navegador.

A lógica das simulações não foi tocada. A transformação está descrita também no comentário no
topo de cada arquivo gerado.

React, ReactDOM e Tailwind ficam em `vendor/`, compartilhados pelas seis versões. Assim cada
HTML tem entre 12 e 30 KB e continua legível para quem quiser conferir o código, em vez de
esconder o componente atrás de meio megabyte de biblioteca minificada. Os arquivos abrem com
dois cliques, sem servidor e sem rede, desde que a pasta `vendor/` continue ao lado deles, que
é o caso ao clonar o repositório ou baixar o zip.

Para conferir que um HTML corresponde à sua fonte, basta repetir os três passos acima sobre
o `.jsx` e comparar.

## Verificação

Os valores citados no artigo podem ser conferidos diretamente no código:

| Afirmação do artigo | Onde conferir |
|---|---|
| Teto de 40 m/s, equivalente a 144 km/h | `VMAX_KMH` em `1-movimento-retilineo.html` e `V_MAX` nos demais |
| Freio de 5 m/s² sempre contrário ao movimento | `A_BRAKE` e o sinal em `2-pista-de-teste.html` |
| Atrito residual de 0,4 m/s² | `A_DRAG` |
| Missão a 300 m com tolerância de 1 m | `target` e `tolerance` |
| Constante de 0,35 s no atraso do motor | `TAU_ENG` em `3-pista-aceleracao-variavel.html` |
| Velocidade máxima em torno de 139 km/h emergindo da física | `A_TRACTION`, `V_CORNER`, `A_DRAG` e `K_AERO` |
| 773 linhas ao final dos sete prompts | `wc -l fontes-jsx/mru_simulacao_v6.jsx` |

## Licença

Todo o conteúdo deste repositório está sob a licença **Creative Commons Atribuição 4.0
Internacional (CC BY 4.0)**. O texto legal completo está em `LICENSE` e também em
https://creativecommons.org/licenses/by/4.0/legalcode.pt

O uso é livre. Você pode copiar, redistribuir, adaptar e transformar estes materiais, para
qualquer finalidade, inclusive comercial, em sala de aula ou fora dela. A licença pede uma
coisa em troca: **citar o artigo e este repositório**, indicar se houve mudanças e não sugerir
que o autor endossa o seu uso.

Adaptações são bem-vindas. Se você mudar o modelo, o teto de velocidade ou a interface para
atender à sua turma, diga que mudou, porque as decisões de modelagem são o assunto do artigo
e um leitor precisa saber qual versão está vendo.

## Como citar

Cite as duas coisas, o artigo e o repositório.

**O artigo, em ABNT:**

```
SANTOS, Paulo Vicente Moreira dos. Modelagem de conceitos de cinemática em simulações
interativas construídas com inteligência artificial generativa. In: SIMPÓSIO NACIONAL DE
ENSINO DE FÍSICA, 27., 2027, [cidade]. Anais [...]. [local]: [editora], 2027. p. [páginas].
```

**O repositório:**

```
SANTOS, Paulo Vicente Moreira dos. Materiais complementares: modelagem de conceitos de
cinemática em simulações interativas construídas com inteligência artificial generativa.
2026. DOI: 10.5281/zenodo.21997098. Disponível em:
https://mestrepv.github.io/snef2027-materiais-complementares/. Acesso em: [data].
```

O repositório está arquivado no Zenodo, com DOI permanente. Cite o DOI de conceito,
`10.5281/zenodo.21997098`, que aponta sempre para a versão mais recente. O DOI da versão v1.0.1 é `10.5281/zenodo.21997099`.

Os campos entre colchetes são preenchidos depois do aceite e da publicação dos anais.
O arquivo `CITATION.cff` traz os mesmos dados em formato legível por gerenciadores de
referência, e precisa da mesma atualização.
