// Apresentação da noite (enxuta, slides próprios): node apresentacao/gerar-noite.js
// Conteúdo sintetizado dos decks de André Torres (Cenário Econômico, nov/26),
// Isabella Magalhães (Wealth Planning 2026) e da apresentação institucional XP.
const pptxgen = require("pptxgenjs");
const path = require("path");
const { applyTheme } = require(process.env.PPTX_SKILL + "/scripts/apply_theme.js");

const D = __dirname, FOTOS = path.join(D, "..", "fotos");
const OUT = path.join(D, "Do_Mundo_a_Mesa_03-12_resumo.pptx");
const THEME = {
  name: "Do Mundo a Mesa", headFontFace: "Arial", bodyFontFace: "Arial",
  colors: { dk1: "000000", lt1: "FFFFFF", dk2: "1A1A1A", lt2: "F2F2F2", accent1: "FFC709", accent2: "A3A3A3",
    accent3: "2A2A2A", accent4: "FFE07A", accent5: "6B6B6B", accent6: "D9D9D9", hlink: "FFC709", folHlink: "D9A800" },
};
const pres = new pptxgen();
pres.layout = "LAYOUT_WIDE";
pres.title = "Do Mundo à Mesa · 03/12";
pres.author = "Luiz Calfat";
pres.theme = { headFontFace: "Arial", bodyFontFace: "Arial" };
const C = pres.SchemeColor;

// ---------- Layouts ----------
pres.defineSlideMaster({
  title: "CAPA", background: { color: C.text1 },
  objects: [
    { text: { text: "xp", options: { x: 0.8, y: 0.7, w: 1.5, h: 0.7, fontSize: 40, bold: true, color: C.background1, margin: 0 } } },
    { placeholder: { options: { name: "kicker", type: "body", x: 0.8, y: 2.3, w: 11, h: 0.5, fontSize: 16, bold: true, color: C.accent1, charSpacing: 4, margin: 0 }, text: "" } },
    { placeholder: { options: { name: "title", type: "title", x: 0.8, y: 2.85, w: 11.7, h: 2.2, fontSize: 68, bold: true, color: C.background1, align: "left", valign: "top", margin: 0 }, text: "" } },
    { placeholder: { options: { name: "body", type: "body", x: 0.8, y: 5.3, w: 11.7, h: 1.2, fontSize: 20, color: C.accent2, valign: "top", margin: 0 }, text: "" } },
  ],
});
pres.defineSlideMaster({
  title: "CONTEUDO", background: { color: C.text1 },
  objects: [
    { placeholder: { options: { name: "kicker", type: "body", x: 0.6, y: 0.45, w: 12, h: 0.4, fontSize: 14, bold: true, color: C.accent1, charSpacing: 3, margin: 0 }, text: "" } },
    { placeholder: { options: { name: "title", type: "title", x: 0.6, y: 0.85, w: 12.1, h: 0.95, fontSize: 36, bold: true, color: C.background1, align: "left", valign: "top", margin: 0 }, text: "" } },
    { text: { text: "xp", options: { x: 0.6, y: 6.9, w: 0.8, h: 0.4, fontSize: 18, bold: true, color: C.background1, margin: 0 } } },
    { text: { text: "DO MUNDO À MESA · JOINVILLE · 03.12", options: { x: 1.4, y: 6.95, w: 6, h: 0.3, fontSize: 10, color: C.accent2, charSpacing: 2, margin: 0 } } },
  ],
  slideNumber: { x: 12.3, y: 6.95, w: 0.5, h: 0.3, fontSize: 10, color: C.accent2 },
});

// ---------- Helpers ----------
const slide = (sec, kicker, title, notes) => {
  const s = pres.addSlide({ masterName: "CONTEUDO", sectionTitle: sec });
  s.addText(kicker, { placeholder: "kicker" }); s.addText(title, { placeholder: "title" });
  if (notes) s.addNotes(notes); return s;
};
const T = (s, text, o) => s.addText(text, { margin: 0, isTextBox: true, valign: "top", ...o });
const box = (s, x, y, w, h, fill, name) => s.addShape(pres.shapes.RECTANGLE, { x, y, w, h, fill: { color: fill }, line: { type: "none" }, objectName: name });
const fonte = (s, t, w = 12.1) => T(s, "Fonte: " + t, { x: 0.6, y: 6.55, w, h: 0.25, fontSize: 10, color: C.accent5, objectName: "Fonte" });
const foto = (s, file, x, y, d, name) => {
  s.addShape(pres.shapes.OVAL, { x: x - 0.05, y: y - 0.05, w: d + 0.1, h: d + 0.1, fill: { color: C.accent1 }, line: { type: "none" }, objectName: "Anel " + name });
  s.addImage({ path: path.join(FOTOS, file), x, y, w: d, h: d, rounding: true, altText: "Foto de " + name, objectName: "Foto " + name });
};
const card = (s, x, y, w, h, titulo, texto, o = {}) => {
  box(s, x, y, w, h, o.fill || C.text2, "Card " + titulo);
  const dark = o.fill === C.accent1;
  T(s, [{ text: titulo, options: { fontSize: o.tsize || 21, bold: true, color: dark ? C.text1 : (o.tcolor || C.background1), breakLine: true, paraSpaceAfter: 6 } },
        { text: texto, options: { fontSize: o.size || 17, color: dark ? C.text1 : C.accent2 } }],
    { x: x + 0.3, y: y + 0.28, w: w - 0.6, h: h - 0.5, objectName: "Txt " + titulo });
};
const stat = (s, x, y, w, v, l, name) => {
  T(s, v, { x, y, w, h: 1.0, fontSize: 54, bold: true, color: C.accent1, objectName: "Stat " + name });
  T(s, l, { x, y: y + 1.05, w, h: 0.9, fontSize: 15, color: C.background1, objectName: "Stat label " + name });
};

// ================= ABERTURA =================
pres.addSection({ title: "Abertura" });
let s = pres.addSlide({ masterName: "CAPA", sectionTitle: "Abertura" });
s.addText("JANTAR RESERVADO", { placeholder: "kicker" });
s.addText([{ text: "Do Mundo ", options: {} }, { text: "à Mesa", options: { color: C.accent1 } }], { placeholder: "title" });
s.addText("03 de dezembro de 2026 · Santa Mistura · Joinville/SC", { placeholder: "body" });
s.addNotes("Na tela durante a recepção. 20h30: Glaucio abre a noite.");

s = slide("Abertura", "ANFITRIÕES E CONVIDADOS ESPECIAIS", "Quem senta com vocês",
  "Glaucio (5 min): boas-vindas e por que reuniu este grupo. Luiz (5 min): agradece ao Glaucio pela generosidade de abrir a mesa e apresenta André e Isabella.");
[["glaucio-goncalves.jpg", "Glaucio Gonçalves", "Anfitrião · Abertura", " "],
 ["luiz-calfat.jpg", "Luiz Calfat", "Anfitrião", "Banker · XP Investimentos"],
 ["andre-torres.jpg", "André Torres", "Economista", "Cenários e alocação"],
 ["isabella-magalhaes.jpg", "Isabella Magalhães", "Advogada", "Patrimonial e sucessório"]].forEach(([f, n, r, c], i) => {
  const x = 0.75 + i * 3.1;
  foto(s, f, x + 0.45, 2.15, 2.0, n);
  T(s, [{ text: r.toUpperCase(), options: { fontSize: 12, bold: true, color: C.accent1, charSpacing: 2, breakLine: true } },
        { text: n, options: { fontSize: 20, bold: true, color: C.background1, breakLine: true } },
        { text: c, options: { fontSize: 15, color: C.accent2 } }], { x, y: 4.5, w: 2.9, h: 1.6, align: "center", objectName: "Legenda " + n });
});

s = slide("Abertura", "A NOITE", "Do mundo à mesa, em três conversas",
  "Luiz: 'Vamos do mais amplo ao mais pessoal: o mundo, o Brasil, a família e quem cuida disso.' Passa a palavra ao André.");
[["I", "Cenários", "O mundo de 2026 e o Brasil depois da eleição", "André Torres"],
 ["II", "Wealth Planning", "Sucessão, tributação, offshore e holdings", "Isabella Magalhães"],
 ["III", "Ecossistema XP", "Quem coloca o plano de pé, com vocês no centro", "Luiz Calfat"]].forEach(([n, t, d, q], i) => {
  const x = 0.6 + i * 4.1;
  box(s, x, 2.2, 3.8, 3.9, i === 0 ? C.accent1 : C.text2, "Bloco " + t);
  const dk = i === 0;
  T(s, n, { x: x + 0.35, y: 2.45, w: 3.1, h: 1.1, fontSize: 60, bold: true, color: dk ? C.text1 : C.accent1, objectName: "Num " + t });
  T(s, [{ text: t, options: { fontSize: 24, bold: true, color: dk ? C.text1 : C.background1, breakLine: true, paraSpaceAfter: 6 } },
        { text: d, options: { fontSize: 16, color: dk ? C.text1 : C.accent2, breakLine: true, paraSpaceAfter: 10 } },
        { text: "com " + q, options: { fontSize: 15, bold: true, color: dk ? C.text1 : C.background1 } }],
    { x: x + 0.35, y: 3.7, w: 3.1, h: 2.2, objectName: "Txt " + t });
});

// ================= I · CENÁRIOS =================
pres.addSection({ title: "I · Cenários" });
s = slide("I · Cenários", "I · CENÁRIOS · ANDRÉ TORRES", "2026: o ano em que o mundo mudou de regime",
  "André (25 min no bloco). Retoma a pílula 03. Percorrer a linha do tempo rapidamente; o ponto é: risco geopolítico virou variável de portfólio.");
const ev = [["Jan", "EUA capturam Maduro"], ["Fev–Mar", "EUA e Israel atacam o Irã; Ormuz é fechado"], ["Mar", "Selic começa a cair: de 15,00% para 14,75%"],
  ["Jul", "EUA confirmam tarifas de 25% sobre o Brasil"], ["Set", "Fed sobe juros pela 1ª vez em 3 anos"], ["Out", "Eleições: Flávio vence o 1º turno; Lula, o 2º"]];
s.addShape(pres.shapes.LINE, { x: 0.8, y: 3.0, w: 11.7, h: 0, line: { color: C.accent1, width: 2 }, objectName: "Linha do tempo" });
ev.forEach(([m, t], i) => {
  const x = 0.6 + i * 2.05;
  s.addShape(pres.shapes.OVAL, { x: x + 0.15, y: 2.82, w: 0.36, h: 0.36, fill: { color: C.accent1 }, line: { type: "none" }, objectName: "Marco " + m });
  T(s, m, { x, y: 2.1, w: 1.9, h: 0.5, fontSize: 20, bold: true, color: C.accent1, objectName: "Mês " + i });
  T(s, t, { x, y: 3.45, w: 1.85, h: 1.8, fontSize: 16, color: C.background1, objectName: "Evento " + i });
});
card(s, 0.6, 5.3, 12.1, 1.05, "Risco geopolítico deixou de ser ruído e passou a ser variável de portfólio.", "", { tsize: 20, fill: C.text2 });
fonte(s, "XP Unique, Cenário Econômico, novembro de 2026");

s = slide("I · Cenários", "I · CENÁRIOS · O MUNDO", "Três forças para acompanhar",
  "Juros globais: maioria dos BCs desenvolvidos elevando juros; Fed subiu em setembro e o mercado precifica alta em 09/12. EUA: perda das duas casas nas eleições de meio de mandato. IA: construtivos, com seletividade.");
card(s, 0.6, 2.1, 3.8, 4.1, "Juros globais", "A maioria dos bancos centrais de países desenvolvidos voltou a subir juros. O Fed subiu em setembro, e o mercado precifica nova alta em 09/12.");
card(s, 4.75, 2.1, 3.8, 4.2, "EUA dividido", "Com a perda das duas casas no Congresso, fica mais difícil aprovar a agenda econômica de Trump na segunda metade do mandato.");
card(s, 8.9, 2.1, 3.8, 4.2, "Inteligência artificial", "Seguimos construtivos, com seletividade. O gargalo é capacidade computacional, e as big techs bancaram com caixa próprio o investimento dos últimos dois anos.");
fonte(s, "XP Research e XP Alocação");

s = slide("I · Cenários", "I · CENÁRIOS · BRASIL", "2027 começa agora",
  "Retoma a pílula 04. PIB para baixo, inflação para cima e dívida crescente: o ponto central é a trajetória fiscal.");
stat(s, 0.6, 2.2, 3.7, "PIB ↓", "Crescimento desacelerando", "PIB");
stat(s, 4.75, 2.2, 3.7, "IPCA ↑", "Inflação pressionada", "IPCA");
stat(s, 8.9, 2.2, 3.7, "Dívida ↑", "Dívida pública crescente", "Divida");
card(s, 0.6, 4.4, 12.1, 1.9, "O ponto central continua sendo a trajetória fiscal",
  "Selic alta por mais tempo sustenta o carrego. O juro real atual está bem acima da média histórica: oportunidade na renda fixa, e armadilha para quem fica parado.", { fill: C.accent1 });
fonte(s, "XP Research, Projeções XP");

s = slide("I · Cenários", "I · CENÁRIOS · POSICIONAMENTO PÓS-ELEIÇÕES", "Como cada classe deve se comportar",
  "Mensagens do Comitê de Alocação XP. Reforçar que a alocação de cada um depende do perfil e dos objetivos.");
const hd = (t) => ({ text: t, options: { bold: true, color: C.text1, fill: { color: C.accent1 }, fontSize: 14 } });
const pos = [["▲", "Pós-fixado", "Elevada relevância", "Selic alta por mais tempo sustenta carrego, liquidez e reserva. No crédito privado, emissores de qualidade."],
  ["▲", "Inflação (IPCA+)", "Proteção preservada", "Retorno real e proteção do poder de compra, com controle de duration."],
  ["▲", "Diversificação global", "Relevância reforçada", "Reduz a dependência do cenário doméstico. Componente estrutural, não só tático."],
  ["◆", "Prefixado", "Atrativo, com seletividade", "Preferência por vencimentos curtos e intermediários."],
  ["▼", "Risco Brasil", "Maior cautela", "Ações de qualidade e geração de caixa; nos fundos imobiliários, fundos de papel."]];
s.addTable([[hd(""), hd("Classe"), hd("Leitura"), hd("Por quê")],
  ...pos.map(([a, c, l, d]) => [
    { text: a, options: { color: a === "▼" ? C.accent2 : C.accent1, bold: true, fontSize: 18, align: "center", fill: { color: C.text2 } } },
    { text: c, options: { color: C.background1, bold: true, fontSize: 15, fill: { color: C.text2 } } },
    { text: l, options: { color: C.accent1, bold: true, fontSize: 14, fill: { color: C.text2 } } },
    { text: d, options: { color: C.background1, fontSize: 14, fill: { color: C.text2 } } }])],
  { x: 0.6, y: 2.05, w: 12.1, colW: [0.6, 2.6, 2.7, 6.2], rowH: 0.72, border: { type: "solid", pt: 2, color: "000000" }, valign: "middle", objectName: "Tabela posicionamento" });
fonte(s, "XP Investimentos, Comitê de Alocação");

s = slide("I · Cenários", "I · CENÁRIOS · A RESPOSTA", "Por que diversificar, inclusive fora do Brasil",
  "Resposta das pílulas 03 e 04. Fecha com a ponte: 'E como estruturar isso, inclusive fora do Brasil? Com a Isabella.'");
const mot = ["Risco Brasil", "Proteção cambial", "Patrimônio dolarizado", "Tamanho do mercado", "Viés de investir só no Brasil", "Força dos mercados globais", "Diversificação"];
T(s, "\"Diversificamos porque não temos 100% de certeza do futuro.\" Os 7 motivos para investir no exterior:", { x: 0.6, y: 2.1, w: 12, h: 0.5, fontSize: 18, bold: true, color: C.accent1, objectName: "Sub motivos" });
mot.forEach((m, i) => {
  const col = i < 4 ? 0 : 1, row = i < 4 ? i : i - 4, x = 0.6 + col * 6.15, y = 3.0 + row * 0.85;
  s.addShape(pres.shapes.OVAL, { x, y, w: 0.62, h: 0.62, fill: { color: C.accent1 }, line: { type: "none" }, objectName: "N " + m });
  T(s, String(i + 1), { x, y, w: 0.62, h: 0.62, fontSize: 18, bold: true, color: C.text1, align: "center", valign: "middle", objectName: "Nt " + m });
  T(s, m, { x: x + 0.85, y, w: 5.0, h: 0.62, fontSize: 19, bold: true, color: C.background1, valign: "middle", objectName: "Motivo " + m });
});
fonte(s, "XP Unique");

// ================= II · WEALTH PLANNING =================
pres.addSection({ title: "II · Wealth Planning" });
s = slide("II · Wealth Planning", "II · WEALTH PLANNING · ISABELLA MAGALHÃES", "\"Pai rico, filho nobre, neto pobre\"",
  "Isabella (30 min no bloco). Abre com o ditado e retoma a pílula 05: 'Se algo acontecesse amanhã, sua família saberia o que fazer?'");
stat(s, 0.6, 2.2, 2.9, "30%", "das empresas familiares chegam à 2ª geração", "30");
stat(s, 3.65, 2.2, 2.9, "12%", "chegam à 3ª geração", "12");
stat(s, 6.7, 2.2, 2.9, "~70%", "das empresas fecham após a morte do fundador", "70");
stat(s, 9.75, 2.2, 2.9, "1a 9m", "é a duração média de um inventário", "inv");
card(s, 0.6, 4.6, 12.1, 1.7, "Patrimônio se constrói em décadas. Pode se perder em um inventário.",
  "Os efeitos são jurídicos, financeiros, operacionais e familiares: venda forçada de ativos, empresas paradas e brigas entre herdeiros.");
fonte(s, "PwC (2023), CNJ, Sebrae e IBGE, via XP Wealth Planning");

s = slide("II · Wealth Planning", "II · WEALTH PLANNING · O CUSTO DE NÃO PLANEJAR", "Até 20% do patrimônio",
  "É o número da imagem da pílula 05. O caso real torna o número concreto.");
T(s, "até 20%", { x: 0.6, y: 2.0, w: 5.6, h: 1.6, fontSize: 96, bold: true, color: C.accent1, objectName: "Grande 20" });
T(s, "do patrimônio familiar pode ser perdido pela falta de planejamento sucessório.", { x: 0.6, y: 3.7, w: 5.4, h: 1.0, fontSize: 18, color: C.background1, objectName: "Legenda 20" });
[["Imposto (ITCMD)", "2% a 8%"], ["Honorários advocatícios", "até 8%"], ["Custas cartorárias", "variáveis"]].forEach(([k, v], i) => {
  box(s, 0.6, 4.85 + i * 0.52, 5.4, 0.46, C.text2, "Custo " + k);
  T(s, k, { x: 0.8, y: 4.85 + i * 0.52, w: 2.9, h: 0.46, fontSize: 14, color: C.background1, valign: "middle", objectName: "K " + k });
  T(s, v, { x: 3.6, y: 4.85 + i * 0.52, w: 2.25, h: 0.46, fontSize: 14, bold: true, color: C.accent1, align: "right", valign: "middle", objectName: "V " + k });
});
box(s, 6.6, 2.0, 6.1, 4.3, C.text2, "Caso real");
T(s, [{ text: "CASO REAL", options: { fontSize: 13, bold: true, color: C.accent1, charSpacing: 2, breakLine: true, paraSpaceAfter: 8 } },
      { text: "Homem, 64 anos, patrimônio de R$ 15 milhões: 7 imóveis em diferentes estados e 2 empresas. Sem cônjuge, herdeira única, nenhum planejamento.", options: { fontSize: 16, color: C.background1, breakLine: true, paraSpaceAfter: 14 } },
      { text: "Custo total estimado", options: { fontSize: 15, color: C.accent2, breakLine: true } },
      { text: "R$ 3 milhões", options: { fontSize: 44, bold: true, color: C.accent1 } }], { x: 6.95, y: 2.3, w: 5.4, h: 3.8, objectName: "Txt caso" });
fonte(s, "XP Wealth Planning");

s = slide("II · Wealth Planning", "II · WEALTH PLANNING · AS REGRAS MUDARAM", "O que mudou na tributação do patrimônio",
  "Retoma a pílula 06. Pedir à Isabella para comentar como está o ITCMD em Santa Catarina. 'No radar': propostas em discussão, tratar de forma neutra.");
card(s, 0.6, 2.05, 5.95, 3.15, "Herança e doação (ITCMD)",
  "Alíquota passa a ser obrigatoriamente progressiva, com teto de 8%. A base sai do valor venal e vai para o valor de mercado, inclusive nas holdings. Previdência e seguro de vida ficam fora do ITCMD. Efeitos dependem de lei estadual.", { size: 16 });
card(s, 6.75, 2.05, 5.95, 3.15, "Renda (Lei 15.270/2025)",
  "Retenção de 10% sobre dividendos acima de R$ 50 mil por mês, por empresa. IR mínimo progressivo de 0% a 10% para rendas entre R$ 600 mil e R$ 1,2 milhão por ano, e de 10% acima disso.", { size: 16 });
card(s, 0.6, 5.35, 12.1, 1.05, "No radar: propostas em discussão no Congresso",
  "IR de 15% sobre dividendos sem faixa de isenção, fim da isenção de LCI e LCA e imposto sobre grandes fortunas acima de R$ 15 milhões.", { fill: C.accent1, tsize: 15, size: 13 });
fonte(s, "XP Wealth Planning; LC 227/2026; Lei 15.270/2025");

s = slide("II · Wealth Planning", "II · WEALTH PLANNING · AS FERRAMENTAS", "Cada família precisa da sua combinação",
  "Visão geral das ferramentas. Detalhar 1 ou 2 conforme o interesse da mesa: doação com reserva de usufruto e previdência/seguro costumam gerar mais perguntas.");
card(s, 0.6, 2.05, 3.85, 4.3, "Transferência em vida", "Doação com reserva de usufruto, com cláusulas de proteção\n\nTestamento\n\nContratos entre familiares");
card(s, 4.75, 2.05, 3.85, 4.3, "Estrutura patrimonial", "Holding\n\nReestruturação empresarial e regularização imobiliária\n\nEstruturas internacionais: offshore e trust");
card(s, 8.9, 2.05, 3.8, 4.3, "Liquidez e proteção", "Seguro de vida\n\nPrevidência privada (VGBL): fora do inventário e sem ITCMD\n\nLiquidez imediata para a família pagar custos");
fonte(s, "XP Wealth Planning");

s = slide("II · Wealth Planning", "II · WEALTH PLANNING · OFFSHORE", "Pessoa física ou PIC: a estrutura certa",
  "Retoma a pílula 07. Desde a Lei 14.754/2023, o IR de 15% é anual. Mencionar TOD e conta conjunta (JTWRS) como formas simples de evitar inventário no exterior.");
const off = [["Proteção patrimonial", "Moeda forte e acesso global", "Uma camada extra de proteção"],
  ["Inventário no Brasil", "Pode exigir inventário no exterior (TOD e JTWRS ajudam)", "Não entra no inventário brasileiro"],
  ["Estate tax americano", "Pode incidir, conforme volume e ativos", "Não incide"],
  ["Imposto de renda", "15%, com compensação de perdas", "15%, com escolha entre regime transparente ou opaco"],
  ["Custo", "Baixo", "Cerca de USD 4 mil para montar e USD 4 mil por ano"]];
s.addTable([[hd(""), hd("Conta em nome da pessoa física"), hd("Empresa offshore (PIC)")],
  ...off.map(r => r.map((c, j) => ({ text: c, options: { color: j === 0 ? C.accent1 : C.background1, bold: j === 0, fontSize: 15, fill: { color: C.text2 } } })))],
  { x: 0.6, y: 2.05, w: 12.1, colW: [3.0, 4.55, 4.55], rowH: 0.72, border: { type: "solid", pt: 2, color: "000000" }, valign: "middle", objectName: "Tabela offshore" });
fonte(s, "XP Wealth Planning; Lei 14.754/2023");

s = slide("II · Wealth Planning", "II · WEALTH PLANNING · HOLDINGS", "Holding não é moda, é arquitetura",
  "Retoma a pílula 08. Fechar com as 5 perguntas para empresários: 'Você já leu o contrato social da sua empresa? O que acontece no caso de divórcio ou falecimento de um sócio?'");
card(s, 0.6, 2.05, 4.6, 4.3, "Por que fazer", "Governança e organização\n\nSucessão em vida, por doação de quotas\n\nProteção patrimonial\n\nEficiência tributária, quando faz sentido");
T(s, "Carga efetiva estimada após a reforma tributária, em 2033", { x: 5.5, y: 2.05, w: 7.2, h: 0.4, fontSize: 15, bold: true, color: C.accent1, objectName: "Sub carga" });
const carga = [["Locação acima de 90 dias", "19,88%", "até 36,5%"], ["Locação curta (até 90 dias)", "28,88%", "até 45,5%"], ["Venda de imóvel", "18,08%", "até 37,5%"]];
s.addTable([[hd("Operação"), hd("Holding"), hd("Pessoa física")],
  ...carga.map(r => r.map((c, j) => ({ text: c, options: { color: j === 1 ? C.accent1 : C.background1, bold: j > 0, fontSize: 15, fill: { color: C.text2 } } })))],
  { x: 5.5, y: 2.55, w: 7.2, colW: [3.4, 1.9, 1.9], rowH: 0.62, border: { type: "solid", pt: 2, color: "000000" }, valign: "middle", objectName: "Tabela carga" });
T(s, "Estimativas conceituais com IBS/CBS de 30%, sem créditos e redutores. Com a tributação de dividendos, avaliar o efeito consolidado (pessoa física + jurídica). Cada caso pede um desenho próprio.",
  { x: 5.5, y: 5.2, w: 7.2, h: 1.1, fontSize: 13, color: C.accent2, objectName: "Nota carga" });
fonte(s, "XP Wealth Planning; LC 214/2025");

// ================= III · ECOSSISTEMA =================
pres.addSection({ title: "III · Ecossistema XP" });
s = slide("III · Ecossistema XP", "III · ECOSSISTEMA XP · LUIZ CALFAT", "Vocês no centro",
  "Luiz (10 min no bloco). Mesma imagem da pílula 12. 'Vocês escolhem o caminho; o ecossistema inteiro trabalha para executar.' Ligar: o cenário do André vira alocação com Investors e especialistas; o plano da Isabella vira estrutura com advogados e seguros.");
T(s, "Uma equipe multidisciplinar para cuidar de todas as esferas do patrimônio e da vida financeira, com um assessor coordenando tudo.",
  { x: 0.6, y: 2.2, w: 4.4, h: 2.4, fontSize: 20, color: C.background1, objectName: "Texto ecossistema" });
T(s, "Vocês escolhem. O ecossistema executa.", { x: 0.6, y: 4.9, w: 4.4, h: 1.0, fontSize: 20, bold: true, color: C.accent1, objectName: "Frase ecossistema" });
const nodes = ["Banker e assessor", "Banking", "Advogados patrimoniais", "Especialista PJ", "RF, RV e derivativos", "Crédito e câmbio", "Seguros", "Investors", "Suporte"];
const cx = 9.0, cy = 4.1, R = 2.05, nd = 1.22, cd = 1.65;
nodes.forEach((n, i) => {
  const a = -Math.PI / 2 + i * 2 * Math.PI / nodes.length, x = cx + R * Math.cos(a), y = cy + R * Math.sin(a);
  s.addShape(pres.shapes.LINE, { x: Math.min(cx, x), y: Math.min(cy, y), w: Math.abs(x - cx) || 0.01, h: Math.abs(y - cy) || 0.01,
    flipH: (x < cx) !== (y < cy), line: { color: C.accent1, width: 1.25, dashType: "dash" }, objectName: "Ligação " + n });
});
nodes.forEach((n, i) => {
  const a = -Math.PI / 2 + i * 2 * Math.PI / nodes.length, x = cx + R * Math.cos(a), y = cy + R * Math.sin(a);
  s.addShape(pres.shapes.OVAL, { x: x - nd / 2, y: y - nd / 2, w: nd, h: nd, fill: { color: C.text2 }, line: { color: C.accent1, width: 2 }, objectName: "Nó " + n });
  T(s, n, { x: x - nd / 2, y: y - nd / 2, w: nd, h: nd, fontSize: 12, bold: true, color: C.background1, align: "center", valign: "middle", margin: 0.06, objectName: "Rótulo " + n });
});
s.addShape(pres.shapes.OVAL, { x: cx - cd / 2, y: cy - cd / 2, w: cd, h: cd, fill: { color: C.accent1 }, line: { type: "none" }, objectName: "Centro" });
T(s, [{ text: "Você", options: { fontSize: 30, bold: true, breakLine: true } }, { text: "QUEM ESCOLHE", options: { fontSize: 10, bold: true, charSpacing: 2 } }],
  { x: cx - cd / 2, y: cy - cd / 2, w: cd, h: cd, color: C.text1, align: "center", valign: "middle", objectName: "Texto centro" });
fonte(s, "XP Investimentos, apresentação institucional", 4.4);

s = slide("III · Ecossistema XP", "III · ECOSSISTEMA XP · DO CENÁRIO AO PLANO", "Como o que vimos hoje vira um plano",
  "Mostrar que nada do que André e Isabella falaram fica no ar: há um processo e um time para cada parte.");
const etapas = [["1", "Diagnóstico", "Objetivos, vida pessoal e profissional, patrimônio total: investimentos, imóveis, empresas, offshore e previdência."],
  ["2", "Alternativas", "Alocação (o cenário do André) e estruturas patrimoniais (o plano da Isabella), dentro das regras atuais."],
  ["3", "Validação", "Apresentação do diagnóstico e escolha do caminho, sempre com vocês decidindo."],
  ["4", "Acompanhamento", "Relatórios, revisões periódicas e ajustes conforme o mercado e as regras mudam."]];
etapas.forEach(([n, t, d], i) => {
  const x = 0.6 + i * 3.1;
  box(s, x, 2.2, 2.85, 4.1, C.text2, "Etapa " + t);
  s.addShape(pres.shapes.OVAL, { x: x + 0.3, y: 2.5, w: 0.8, h: 0.8, fill: { color: C.accent1 }, line: { type: "none" }, objectName: "N " + t });
  T(s, n, { x: x + 0.3, y: 2.5, w: 0.8, h: 0.8, fontSize: 26, bold: true, color: C.text1, align: "center", valign: "middle", objectName: "Nt " + t });
  T(s, [{ text: t, options: { fontSize: 18, bold: true, color: C.background1, breakLine: true, paraSpaceAfter: 6 } }, { text: d, options: { fontSize: 15, color: C.accent2 } }],
    { x: x + 0.25, y: 3.55, w: 2.4, h: 2.6, objectName: "Txt " + t });
});
fonte(s, "XP Investimentos, processo de investimento e planejamento patrimonial");

// ================= ENCERRAMENTO =================
pres.addSection({ title: "Encerramento" });
s = slide("Encerramento", "PRÓXIMOS PASSOS", "Da mesa ao seu plano",
  "Convite para a conversa individual. No dia 04/12, a mensagem de agradecimento no grupo reforça o convite.");
[["1", "Conversa individual", "30 minutos, com calma, para entender a sua realidade e a da sua família."],
 ["2", "Diagnóstico da estrutura atual", "Investimentos, sucessão, tributação e patrimônio no exterior, lado a lado."],
 ["3", "Plano sob medida", "Com os especialistas certos do ecossistema para cada parte."]].forEach(([n, t, d], i) => {
  const x = 0.6 + i * 4.1;
  box(s, x, 2.2, 3.8, 3.9, C.text2, "Passo " + t);
  s.addShape(pres.shapes.OVAL, { x: x + 0.35, y: 2.55, w: 0.9, h: 0.9, fill: { color: C.accent1 }, line: { type: "none" }, objectName: "N " + t });
  T(s, n, { x: x + 0.35, y: 2.55, w: 0.9, h: 0.9, fontSize: 28, bold: true, color: C.text1, align: "center", valign: "middle", objectName: "Nt " + t });
  T(s, [{ text: t, options: { fontSize: 22, bold: true, color: C.background1, breakLine: true, paraSpaceAfter: 6 } }, { text: d, options: { fontSize: 16, color: C.accent2 } }],
    { x: x + 0.35, y: 3.7, w: 3.1, h: 2.2, objectName: "Txt " + t });
});

s = pres.addSlide({ masterName: "CAPA", sectionTitle: "Encerramento" });
s.addText("OBRIGADO PELA NOITE", { placeholder: "kicker" });
s.addText([{ text: "A conversa ", options: {} }, { text: "continua.", options: { color: C.accent1 } }], { placeholder: "title" });
s.addText("Um agradecimento especial ao Glaucio Gonçalves por abrir a mesa.\nConteúdo informativo e educacional; não constitui recomendação de investimento, jurídica ou tributária.", { placeholder: "body" });
s.addNotes("Agradecer ao Glaucio, ao André e à Isabella. Abrir para perguntas e seguir com o jantar.");

(async () => { await pres.writeFile({ fileName: OUT }); await applyTheme(OUT, THEME); console.log("ok", OUT); })();
