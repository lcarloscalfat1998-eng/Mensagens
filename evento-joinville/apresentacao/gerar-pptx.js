// Gera a apresentação da noite: node apresentacao/gerar-pptx.js
// Requer pptxgenjs (NODE_PATH apontando para onde estiver instalado).
const pptxgen = require("pptxgenjs");
const path = require("path");
const { applyTheme } = require(process.env.PPTX_SKILL + "/scripts/apply_theme.js");

const D = __dirname;
const FOTOS = path.join(D, "..", "fotos");
const SL = path.join(D, "slides");
const OUT = path.join(D, "Do_Mundo_a_Mesa_03-12.pptx");

const THEME = {
  name: "Do Mundo a Mesa",
  headFontFace: "Arial",
  bodyFontFace: "Arial",
  colors: {
    dk1: "000000", lt1: "FFFFFF", dk2: "1A1A1A", lt2: "F2F2F2",
    accent1: "FFC709", accent2: "A3A3A3", accent3: "2A2A2A", accent4: "FFE07A", accent5: "6B6B6B", accent6: "D9D9D9",
    hlink: "FFC709", folHlink: "D9A800",
  },
};

const pres = new pptxgen();
pres.layout = "LAYOUT_WIDE"; // 13.333 x 7.5
pres.title = "Do Mundo à Mesa · 03/12";
pres.author = "Luiz Calfat";
pres.theme = { headFontFace: THEME.headFontFace, bodyFontFace: THEME.bodyFontFace };
const C = pres.SchemeColor;
const W = 13.333, H = 7.5;

// ---------- Layouts ----------
const footer = (color) => [
  { text: { text: "xp", options: { x: 0.6, y: 6.85, w: 0.8, h: 0.4, fontSize: 18, bold: true, color, margin: 0 } } },
  { text: { text: "DO MUNDO À MESA · JOINVILLE · 03.12", options: { x: 1.4, y: 6.9, w: 6, h: 0.3, fontSize: 10, color: C.accent2, charSpacing: 2, margin: 0 } } },
];

pres.defineSlideMaster({
  title: "CAPA",
  background: { color: C.text1 },
  objects: [
    { text: { text: "xp", options: { x: 0.8, y: 0.7, w: 1.5, h: 0.7, fontSize: 40, bold: true, color: C.background1, margin: 0 } } },
    { placeholder: { options: { name: "kicker", type: "body", x: 0.8, y: 2.3, w: 11, h: 0.5, fontSize: 16, bold: true, color: C.accent1, charSpacing: 4, margin: 0 }, text: "" } },
    { placeholder: { options: { name: "title", type: "title", x: 0.8, y: 2.85, w: 11.5, h: 2.2, fontSize: 72, bold: true, align: "left", color: C.background1, valign: "top", margin: 0 }, text: "" } },
    { placeholder: { options: { name: "body", type: "body", x: 0.8, y: 5.3, w: 11.5, h: 0.9, fontSize: 20, color: C.accent2, valign: "top", margin: 0 }, text: "" } },
  ],
});

pres.defineSlideMaster({
  title: "DIVISOR",
  background: { color: C.accent1 },
  objects: [
    { placeholder: { options: { name: "numero", type: "body", x: 0.8, y: 0.8, w: 3, h: 1.4, fontSize: 80, bold: true, color: C.text1, margin: 0 }, text: "" } },
    { placeholder: { options: { name: "title", type: "title", x: 0.8, y: 2.3, w: 11.7, h: 1.2, fontSize: 54, bold: true, align: "left", color: C.text1, valign: "top", margin: 0 }, text: "" } },
    { placeholder: { options: { name: "quem", type: "body", x: 0.8, y: 3.45, w: 11.7, h: 0.5, fontSize: 20, bold: true, color: C.text1, margin: 0 }, text: "" } },
    { placeholder: { options: { name: "body", type: "body", x: 0.8, y: 4.3, w: 11.7, h: 2.3, fontSize: 18, color: C.text1, valign: "top", margin: 0 }, text: "" } },
    ...footer(C.text1).map((o, i) => i === 1 ? { text: { text: o.text.text, options: { ...o.text.options, color: C.text1 } } } : o),
  ],
});

pres.defineSlideMaster({
  title: "CONTEUDO",
  background: { color: C.text1 },
  objects: [
    { placeholder: { options: { name: "kicker", type: "body", x: 0.6, y: 0.45, w: 12, h: 0.4, fontSize: 14, bold: true, color: C.accent1, charSpacing: 4, margin: 0 }, text: "" } },
    { placeholder: { options: { name: "title", type: "title", x: 0.6, y: 0.85, w: 12.1, h: 0.95, fontSize: 40, bold: true, align: "left", color: C.background1, valign: "top", margin: 0 }, text: "" } },
    ...footer(C.background1),
  ],
  slideNumber: { x: 12.3, y: 6.9, w: 0.5, h: 0.3, fontSize: 10, color: C.accent2 },
});

pres.defineSlideMaster({ title: "IMAGEM", background: { color: C.text1 }, objects: [] });

// ---------- Helpers ----------
const foto = (s, file, x, y, d, name) => {
  s.addShape(pres.shapes.OVAL, { x: x - 0.06, y: y - 0.06, w: d + 0.12, h: d + 0.12, fill: { color: C.accent1 }, line: { type: "none" }, objectName: "Anel " + name });
  s.addImage({ path: path.join(FOTOS, file), x, y, w: d, h: d, rounding: true, altText: "Foto de " + name, objectName: "Foto " + name });
};
const img = (secao, file, notes) => {
  const s = pres.addSlide({ masterName: "IMAGEM", sectionTitle: secao });
  s.addImage({ path: path.join(SL, file + ".jpg"), x: 0, y: 0, w: W, h: H, altText: "Slide " + file, objectName: "Slide " + file });
  s.addNotes(notes);
};
const divisor = (secao, num, titulo, quem, perguntas, notes, cab = "Perguntas para esta noite:") => {
  const s = pres.addSlide({ masterName: "DIVISOR", sectionTitle: secao });
  s.addText(num, { placeholder: "numero" });
  s.addText(titulo, { placeholder: "title" });
  s.addText(quem, { placeholder: "quem" });
  s.addText([
    { text: cab, options: { bold: true, breakLine: true, paraSpaceAfter: 8 } },
    ...perguntas.map((p, i) => ({ text: p, options: { bullet: true, italic: true, breakLine: i < perguntas.length - 1, paraSpaceAfter: 6 } })),
  ], { placeholder: "body" });
  s.addNotes(notes);
};

// ---------- Abertura ----------
pres.addSection({ title: "Abertura" });
let s = pres.addSlide({ masterName: "CAPA", sectionTitle: "Abertura" });
s.addText("JANTAR RESERVADO", { placeholder: "kicker" });
s.addText([{ text: "Do Mundo ", options: {} }, { text: "à Mesa", options: { color: C.accent1 } }], { placeholder: "title" });
s.addText("03 de dezembro de 2026 · Santa Mistura · Joinville/SC", { placeholder: "body" });
s.addNotes("Slide de espera, na tela durante a recepção (20h).");

s = pres.addSlide({ masterName: "CONTEUDO", sectionTitle: "Abertura" });
s.addText("ABERTURA · 20H30", { placeholder: "kicker" });
s.addText("Boas-vindas", { placeholder: "title" });
foto(s, "glaucio-goncalves.jpg", 0.9, 2.3, 3.2, "Glaucio Gonçalves");
s.addText([
  { text: "Glaucio Gonçalves", options: { fontSize: 32, bold: true, color: C.background1, breakLine: true } },
  { text: "Anfitrião", options: { fontSize: 18, bold: true, color: C.accent1, charSpacing: 3, breakLine: true } },
  { text: " ", options: { fontSize: 12, breakLine: true } },
  { text: "Obrigado por estarem aqui. Esta noite nasceu do convite do Glaucio, que reuniu este grupo para uma conversa franca sobre o que vem pela frente.", options: { fontSize: 20, color: C.accent2 } },
], { x: 4.9, y: 2.4, w: 7.6, h: 3.2, valign: "top", margin: 0, isTextBox: true, objectName: "Texto boas-vindas" });
s.addNotes("Glaucio (5 min): boas-vindas e por que reuniu este grupo. Em seguida, o Luiz agradece e apresenta o time.");

s = pres.addSlide({ masterName: "CONTEUDO", sectionTitle: "Abertura" });
s.addText("ANFITRIÕES E CONVIDADOS ESPECIAIS", { placeholder: "kicker" });
s.addText("Quem senta com vocês", { placeholder: "title" });
const pessoas = [
  ["luiz-calfat.jpg", "Luiz Calfat", "Anfitrião", "Banker · XP Investimentos"],
  ["glaucio-goncalves.jpg", "Glaucio Gonçalves", "Anfitrião · Abertura", ""],
  ["andre-torres.jpg", "André Torres", "Economista", "Cenários & Alocação · CNPI e CGA"],
  ["isabella-magalhaes.jpg", "Isabella Magalhães", "Advogada", "Patrimonial e Sucessório · CFP e CGA"],
];
pessoas.forEach(([f, n, r, c], i) => {
  const x = 0.75 + i * 3.1;
  foto(s, f, x + 0.45, 2.2, 2.0, n);
  s.addText([
    { text: r.toUpperCase(), options: { fontSize: 12, bold: true, color: C.accent1, charSpacing: 2, breakLine: true } },
    { text: n, options: { fontSize: 20, bold: true, color: C.background1, breakLine: true } },
    { text: c || " ", options: { fontSize: 14, color: C.accent2 } },
  ], { x, y: 4.55, w: 2.9, h: 1.6, align: "center", valign: "top", margin: 0, isTextBox: true, objectName: "Legenda " + n });
});
s.addNotes("Luiz (5 min): agradecer ao Glaucio pela generosidade de abrir a mesa e apresentar André e Isabella.");

s = pres.addSlide({ masterName: "CONTEUDO", sectionTitle: "Abertura" });
s.addText("PROGRAMAÇÃO", { placeholder: "kicker" });
s.addText("A agenda da noite", { placeholder: "title" });
s.addText("Uma conversa sobre o que vem pela frente: do cenário global ao planejamento de cada família.", {
  x: 0.6, y: 2.2, w: 4.6, h: 3.5, fontSize: 24, color: C.background1, valign: "top", margin: 0, isTextBox: true, objectName: "Texto formato" });
const agenda = [
  ["◆", "Abertura", "Glaucio Gonçalves", "20h30"],
  ["I", "Cenários", "André Torres", "20h40"],
  ["II", "Wealth Planning", "Isabella Magalhães", "21h05"],
  ["III", "Ecossistema XP 360°", "Luiz Calfat", "21h35"],
];
agenda.forEach(([r, t, q, h], i) => {
  const y = 2.2 + i * 1.08;
  s.addShape(pres.shapes.RECTANGLE, { x: 5.7, y, w: 7.0, h: 0.92, fill: { color: i === 0 ? C.accent1 : C.text2 }, line: { type: "none" }, objectName: "Bloco " + t });
  const tc = i === 0 ? C.text1 : C.background1;
  s.addText(r, { x: 5.9, y, w: 0.9, h: 0.92, fontSize: 26, bold: true, color: i === 0 ? C.text1 : C.accent1, valign: "middle", margin: 0, isTextBox: true, objectName: "Num " + t });
  s.addText([
    { text: t, options: { fontSize: 20, bold: true, color: tc, breakLine: true } },
    { text: "com " + q, options: { fontSize: 14, color: i === 0 ? C.text1 : C.accent2 } },
  ], { x: 6.9, y, w: 4.4, h: 0.92, valign: "middle", margin: 0, isTextBox: true, objectName: "Txt " + t });
  s.addText(h, { x: 11.3, y, w: 1.2, h: 0.92, fontSize: 16, bold: true, color: tc, align: "right", valign: "middle", margin: 0, isTextBox: true, objectName: "Hora " + t });
});
s.addNotes("Luiz: apresentar a agenda e passar a palavra ao André.");

// ---------- Bloco I · André ----------
pres.addSection({ title: "I · Cenários" });
divisor("I · Cenários", "I", "Cenários", "com André Torres · Economista", [
  "Seu patrimônio está preparado para um mundo menos previsível?",
  "Quanto do seu patrimônio depende de um único cenário para o Brasil?",
], "André (25 min). Abrir retomando as pílulas 03 ('O mundo mudou de regime') e 04 ('2027 começa agora').");
const andre = [
  ["andre-p3", "Abertura. 'Lembram da pílula O mundo mudou de regime? Isso foi 2026.' Pílula 03."],
  ["andre-p12", "Pílula 03, item Juros globais: bancos centrais de países desenvolvidos voltando a subir juros."],
  ["andre-p10", "Fed Funds: expectativa para a reunião de 09/12. Material de classificação interna."],
  ["andre-p7", "OPCIONAL. Pílula 03, risco político: perda das duas casas nos EUA."],
  ["andre-p18", "OPCIONAL. IA e hyperscalers: gancho para empresários."],
  ["andre-p5", "RESPOSTA DA PÍLULA 03: 'Diversificamos porque não temos 100% de certeza do futuro.'"],
  ["andre-p25", "Entrada da pílula 04: 2027 começa agora."],
  ["andre-p26", "Pílula 04: agenda fiscal pós-eleição. PIB para baixo, inflação para cima, dívida crescente."],
  ["andre-p28", "Pílula 04, item Juros reais altos."],
  ["andre-p32", "Pílula 04: oportunidade na renda fixa, e armadilha para quem fica parado."],
  ["andre-p29", "RESPOSTA DA PÍLULA 04: posicionamento pós-eleições; diversificação global com relevância reforçada."],
  ["andre-p38", "Carteiras recomendadas (Brasil): ponto de partida para a alocação. Reforçar que cada carteira depende do perfil."],
  ["andre-p39", "Carteiras de alocação global."],
  ["andre-p15", "Pílula 04, item Câmbio: o termômetro."],
  ["andre-p14", "PONTE: '7 motivos para investir no exterior. E como estruturar isso? Com a Isabella.'"],
];
andre.forEach(([f, n]) => img("I · Cenários", f, n));

// ---------- Bloco II · Isabella ----------
pres.addSection({ title: "II · Wealth Planning" });
divisor("II · Wealth Planning", "II", "Wealth Planning", "com Isabella Magalhães · Advogada", [
  "Se algo acontecesse amanhã, sua família saberia o que fazer?",
  "Sua estrutura foi desenhada para as regras de ontem?",
  "Sua estrutura internacional ainda faz sentido depois da nova lei?",
  "A sua holding foi feita sob medida ou de prateleira?",
], "Isabella (30 min). Mesma ordem das pílulas 05 a 08: sucessão, tributação, offshore, holdings.");
const isa = [
  ["isabella-p3", "Abertura: 'Seu patrimônio sobreviveria à próxima geração?' Retoma a pílula 05."],
  ["isabella-p4", "Quebra-gelo: o ditado das três gerações."],
  ["isabella-p6", "Dados: inventário leva em média 1 ano e 9 meses; só 30% das empresas familiares chegam à 2ª geração."],
  ["isabella-p11", "RESPOSTA DA PÍLULA 05: 'perda de até 20% do patrimônio'. É o número da imagem que o grupo recebeu."],
  ["isabella-p12", "Caso real: R$ 15 milhões de patrimônio, R$ 3 milhões de custo."],
  ["isabella-p10", "RESPOSTA DA PÍLULA 06 (ITCMD): alíquota obrigatoriamente progressiva e base pelo valor de mercado. Trazer a situação em SC."],
  ["isabella-p8", "OPCIONAL. Imposto sucessório pelo mundo: o Brasil ainda cobra pouco."],
  ["isabella-p14", "Mapa das ferramentas. Liga com 'Instrumentos certos' da pílula 05."],
  ["isabella-p17", "Pílula 05: doação com reserva de usufruto."],
  ["isabella-p19", "OPCIONAL. Pílula 05: testamento."],
  ["isabella-p21", "Pílula 05: seguro de vida como instrumento de liquidez."],
  ["isabella-p22", "Pílula 05: previdência; sem ITCMD (Tema 1.214 do STF)."],
  ["isabella-p38", "PÍLULA 06: 10% sobre dividendos acima de R$ 50 mil/mês e IR mínimo acima de R$ 600 mil/ano. Mesmos números da imagem."],
  ["isabella-p41", "Pílula 06: simulação isentos × tributáveis com R$ 15 milhões."],
  ["isabella-p47", "Tax News: propostas de tributação em discussão no Congresso. Apresentar de forma neutra."],
  ["isabella-p32", "PÍLULA 07: offshore, moeda forte, fora do inventário brasileiro, IR de 15%."],
  ["isabella-p34", "RESPOSTA DA PÍLULA 07: a estrutura certa, pessoa física × PIC."],
  ["isabella-p35", "OPCIONAL. Pílula 07: TOD e conta conjunta para evitar inventário no exterior."],
  ["isabella-p25", "PÍLULA 08: 'Holding não é moda, é arquitetura.'"],
  ["isabella-p45", "RESPOSTA DA PÍLULA 08: carga efetiva de holding × pessoa física após a reforma."],
  ["isabella-p27", "FECHAMENTO: 5 perguntas para empresários. 'Você já leu o contrato social da sua empresa?'"],
];
isa.forEach(([f, n]) => img("II · Wealth Planning", f, n));

// ---------- Bloco III · Ecossistema ----------
pres.addSection({ title: "III · Ecossistema XP" });
divisor("III · Ecossistema XP", "III", "Ecossistema XP 360°", "com Luiz Calfat · Banker", [
  "Quem conversa com quem no seu patrimônio hoje?",
], "Luiz (10 min). Ligar o que André e Isabella mostraram a quem executa cada parte dentro da XP.");

s = pres.addSlide({ masterName: "CONTEUDO", sectionTitle: "III · Ecossistema XP" });
s.addText("ECOSSISTEMA XP · VISÃO 360°", { placeholder: "kicker" });
s.addText("Você no centro", { placeholder: "title" });
const nodes = ["Serviços bancários", "Investimentos", "Mesa de Renda Fixa", "Mesa de Renda Variável", "Advogados", "Client Solutions", "Investors", "Consultoria", "Formas de atendimento"];
s.addText("Vocês escolhem o caminho. O ecossistema inteiro trabalha ao redor para executar.", {
  x: 0.6, y: 2.2, w: 4.6, h: 2.5, fontSize: 24, color: C.background1, valign: "top", margin: 0, isTextBox: true, objectName: "Texto ecossistema" });
const cx = 8.95, cy = 4.0, R = 2.3, nd = 1.25, cd = 1.8;
nodes.forEach((n, i) => {
  const a = -Math.PI / 2 + i * 2 * Math.PI / nodes.length;
  const x = cx + R * Math.cos(a), y = cy + R * Math.sin(a);
  s.addShape(pres.shapes.LINE, { x: Math.min(cx, x), y: Math.min(cy, y), w: Math.abs(x - cx) || 0.01, h: Math.abs(y - cy) || 0.01,
    flipH: (x < cx) !== (y < cy) ? true : false, line: { color: C.accent1, width: 1.25, dashType: "dash" }, objectName: "Ligação " + n });
});
nodes.forEach((n, i) => {
  const a = -Math.PI / 2 + i * 2 * Math.PI / nodes.length;
  const x = cx + R * Math.cos(a), y = cy + R * Math.sin(a);
  s.addShape(pres.shapes.OVAL, { x: x - nd / 2, y: y - nd / 2, w: nd, h: nd, fill: { color: C.text2 }, line: { color: C.accent1, width: 2 }, objectName: "Nó " + n });
  s.addText(n, { x: x - nd / 2, y: y - nd / 2, w: nd, h: nd, fontSize: 12, bold: true, color: C.background1, align: "center", valign: "middle", margin: 0.05, isTextBox: true, objectName: "Rótulo " + n });
});
s.addShape(pres.shapes.OVAL, { x: cx - cd / 2, y: cy - cd / 2, w: cd, h: cd, fill: { color: C.accent1 }, line: { type: "none" }, objectName: "Centro" });
s.addText([{ text: "Você", options: { fontSize: 32, bold: true, breakLine: true } }, { text: "QUEM ESCOLHE", options: { fontSize: 11, bold: true, charSpacing: 2 } }],
  { x: cx - cd / 2, y: cy - cd / 2, w: cd, h: cd, color: C.text1, align: "center", valign: "middle", margin: 0, isTextBox: true, objectName: "Texto centro" });
s.addNotes("A mesma imagem da pílula 12. 'Vocês escolhem o caminho. O ecossistema inteiro trabalha para executar.' Citar exemplos: o que o André mostrou vai para a mesa e para os investors; o que a Isabella mostrou vai para advogados, client solutions e consultoria.");

// ---------- Encerramento ----------
// ---------- Apêndice (reserva para perguntas) ----------
pres.addSection({ title: "Apêndice · Cenários" });
divisor("Apêndice · Cenários", "+", "Apêndice · Cenários", "Material de apoio · André Torres", ["Slides de reserva, para usar se surgirem perguntas sobre o tema."], "Não apresentar em sequência. Usar só se surgir pergunta sobre o tema.", "Material de apoio:");
["p2","p8","p9","p11","p17","p19","p20","p21","p23","p30","p31","p34","p36","p41","p42","p43"].forEach(p => img("Apêndice · Cenários", "andre-" + p, "Reserva."));
pres.addSection({ title: "Apêndice · Wealth Planning" });
divisor("Apêndice · Wealth Planning", "+", "Apêndice · Wealth Planning", "Material de apoio · Isabella Magalhães", ["Slides de reserva, para usar se surgirem perguntas sobre o tema."], "Não apresentar em sequência. Usar só se surgir pergunta sobre o tema.", "Material de apoio:");
["p2","p5","p7","p9","p16","p23","p30","p31","p33","p36","p39","p40","p43","p44"].forEach(p => img("Apêndice · Wealth Planning", "isabella-" + p, "Reserva."));

pres.addSection({ title: "Encerramento" });
s = pres.addSlide({ masterName: "CONTEUDO", sectionTitle: "Encerramento" });
s.addText("PRÓXIMOS PASSOS", { placeholder: "kicker" });
s.addText("Da mesa ao seu plano", { placeholder: "title" });
const passos = [
  ["1", "Conversa individual", "30 minutos, com calma, para entender a sua realidade e a da sua família."],
  ["2", "Olhar para a estrutura atual", "Investimentos, sucessão, tributação e patrimônio no exterior, lado a lado."],
  ["3", "Plano sob medida", "Com os especialistas certos do ecossistema para cada parte."],
];
passos.forEach(([n, t, d], i) => {
  const x = 0.6 + i * 4.1;
  s.addShape(pres.shapes.RECTANGLE, { x, y: 2.4, w: 3.8, h: 3.6, fill: { color: C.text2 }, line: { type: "none" }, objectName: "Cartão " + t });
  s.addShape(pres.shapes.OVAL, { x: x + 0.35, y: 2.75, w: 0.9, h: 0.9, fill: { color: C.accent1 }, line: { type: "none" }, objectName: "Num " + t });
  s.addText(n, { x: x + 0.35, y: 2.75, w: 0.9, h: 0.9, fontSize: 28, bold: true, color: C.text1, align: "center", valign: "middle", margin: 0, isTextBox: true, objectName: "Num txt " + t });
  s.addText([{ text: t, options: { fontSize: 22, bold: true, color: C.background1, breakLine: true, paraSpaceAfter: 6 } }, { text: d, options: { fontSize: 16, color: C.accent2 } }],
    { x: x + 0.35, y: 3.9, w: 3.15, h: 1.9, valign: "top", margin: 0, isTextBox: true, objectName: "Txt " + t });
});
s.addNotes("Convite para a conversa individual. A pílula 15, enviada no dia 04/12, reforça esse convite.");

s = pres.addSlide({ masterName: "CAPA", sectionTitle: "Encerramento" });
s.addText("OBRIGADO PELA NOITE", { placeholder: "kicker" });
s.addText([{ text: "A conversa ", options: {} }, { text: "continua.", options: { color: C.accent1 } }], { placeholder: "title" });
s.addText("Luiz Calfat · Banker · XP Investimentos\nConteúdo informativo e educacional; não constitui recomendação de investimento, jurídica ou tributária.", { placeholder: "body" });
s.addNotes("Agradecer novamente ao Glaucio, ao André e à Isabella. Abrir para perguntas e seguir com o jantar.");

(async () => {
  await pres.writeFile({ fileName: OUT });
  await applyTheme(OUT, THEME);
  console.log("ok", OUT);
})();
