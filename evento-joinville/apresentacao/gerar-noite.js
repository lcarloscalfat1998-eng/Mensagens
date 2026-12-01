// Apresentação da noite (até 30 slides): node apresentacao/gerar-noite.js
// Ordem: Abertura → I Ecossistema XP (Luiz) → II Cenários (André) → III Wealth Planning (Isabella) → Encerramento.
// Slides de André, Isabella e da apresentação institucional entram como imagem (pasta slides/).
const pptxgen = require("pptxgenjs");
const path = require("path");
const { applyTheme } = require(process.env.PPTX_SKILL + "/scripts/apply_theme.js");

const D = __dirname, FOTOS = path.join(D, "..", "fotos"), SL = path.join(D, "slides");
const OUT = path.join(D, "Do_Mundo_a_Mesa_03-12.pptx");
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
const W = 13.333, H = 7.5;

const rodape = (cor) => [
  { text: { text: "xp", options: { x: 0.6, y: 6.9, w: 0.8, h: 0.4, fontSize: 18, bold: true, color: cor, margin: 0 } } },
  { text: { text: "DO MUNDO À MESA · JOINVILLE · 03.12", options: { x: 1.4, y: 6.95, w: 6, h: 0.3, fontSize: 10, color: cor, charSpacing: 2, margin: 0 } } },
];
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
  title: "DIVISOR", background: { color: C.accent1 },
  objects: [
    { placeholder: { options: { name: "numero", type: "body", x: 0.8, y: 0.9, w: 3, h: 1.4, fontSize: 80, bold: true, color: C.text1, margin: 0 }, text: "" } },
    { placeholder: { options: { name: "title", type: "title", x: 0.8, y: 2.4, w: 11.7, h: 1.2, fontSize: 54, bold: true, color: C.text1, align: "left", valign: "top", margin: 0 }, text: "" } },
    { placeholder: { options: { name: "body", type: "body", x: 0.8, y: 3.7, w: 11.7, h: 2.6, fontSize: 22, color: C.text1, valign: "top", margin: 0 }, text: "" } },
    ...rodape(C.text1),
  ],
});
pres.defineSlideMaster({
  title: "CONTEUDO", background: { color: C.text1 },
  objects: [
    { placeholder: { options: { name: "kicker", type: "body", x: 0.6, y: 0.45, w: 12, h: 0.4, fontSize: 14, bold: true, color: C.accent1, charSpacing: 3, margin: 0 }, text: "" } },
    { placeholder: { options: { name: "title", type: "title", x: 0.6, y: 0.85, w: 12.1, h: 0.95, fontSize: 36, bold: true, color: C.background1, align: "left", valign: "top", margin: 0 }, text: "" } },
    ...rodape(C.background1),
  ],
  slideNumber: { x: 12.3, y: 6.95, w: 0.5, h: 0.3, fontSize: 10, color: C.accent2 },
});
pres.defineSlideMaster({ title: "IMAGEM", background: { color: C.text1 }, objects: [] });

const T = (s, text, o) => s.addText(text, { margin: 0, isTextBox: true, valign: "top", ...o });
const box = (s, x, y, w, h, fill, name) => s.addShape(pres.shapes.RECTANGLE, { x, y, w, h, fill: { color: fill }, line: { type: "none" }, objectName: name });
const foto = (s, file, x, y, d, name) => {
  s.addShape(pres.shapes.OVAL, { x: x - 0.05, y: y - 0.05, w: d + 0.1, h: d + 0.1, fill: { color: C.accent1 }, line: { type: "none" }, objectName: "Anel " + name });
  s.addImage({ path: path.join(FOTOS, file), x, y, w: d, h: d, rounding: true, altText: "Foto de " + name, objectName: "Foto " + name });
};
const img = (sec, file, notes) => {
  const s = pres.addSlide({ masterName: "IMAGEM", sectionTitle: sec });
  s.addImage({ path: path.join(SL, file + ".jpg"), x: 0, y: 0, w: W, h: H, altText: "Slide " + file, objectName: "Slide " + file });
  s.addNotes(notes);
};
const divisor = (sec, num, titulo, quem, frase, notes) => {
  const s = pres.addSlide({ masterName: "DIVISOR", sectionTitle: sec });
  s.addText(num, { placeholder: "numero" });
  s.addText(titulo, { placeholder: "title" });
  s.addText([{ text: quem, options: { bold: true, breakLine: true, paraSpaceAfter: 14 } }, { text: frase, options: { italic: true } }], { placeholder: "body" });
  s.addNotes(notes);
};
// Imagem que não é 16:9: encaixa pela largura ou altura, centralizada sobre fundo preto
const imgFit = (sec, file, pw, ph, notes) => {
  const s = pres.addSlide({ masterName: "IMAGEM", sectionTitle: sec });
  const r = pw / ph; let w = W, h = W / r; if (h > H) { h = H; w = H * r; }
  s.addImage({ path: path.join(SL, file + ".jpg"), x: (W - w) / 2, y: (H - h) / 2, w, h, altText: "Slide " + file, objectName: "Slide " + file });
  s.addNotes(notes);
};
// Slide reservado para material que o Luiz ainda vai enviar
const reservado = (sec, kicker, titulo, oque, notes) => {
  const s = pres.addSlide({ masterName: "CONTEUDO", sectionTitle: sec });
  s.addText(kicker, { placeholder: "kicker" }); s.addText(titulo, { placeholder: "title" });
  s.addShape(pres.shapes.RECTANGLE, { x: 0.6, y: 2.1, w: 12.1, h: 4.3, fill: { color: C.text2 }, line: { color: C.accent1, width: 2, dashType: "dash" }, objectName: "Área reservada" });
  T(s, oque, { x: 1.0, y: 3.6, w: 11.3, h: 1.2, fontSize: 22, color: C.accent2, align: "center", valign: "middle", objectName: "Texto reservado" });
  s.addNotes(notes);
};

// ================= ABERTURA =================
pres.addSection({ title: "Abertura" });
let s = pres.addSlide({ masterName: "CAPA", sectionTitle: "Abertura" });
s.addText("JANTAR RESERVADO", { placeholder: "kicker" });
s.addText([{ text: "Do Mundo ", options: {} }, { text: "à Mesa", options: { color: C.accent1 } }], { placeholder: "title" });
s.addText("03 de dezembro de 2026 · Santa Mistura · Joinville/SC", { placeholder: "body" });
s.addNotes("Na tela durante a recepção. 20h30: Glaucio abre a noite.");

s = pres.addSlide({ masterName: "CONTEUDO", sectionTitle: "Abertura" });
s.addText("ANFITRIÕES E CONVIDADOS ESPECIAIS", { placeholder: "kicker" }); s.addText("Quem senta com vocês", { placeholder: "title" });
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
s.addNotes("Glaucio (5 min): boas-vindas e por que reuniu este grupo. Luiz agradece e apresenta André e Isabella.");

s = pres.addSlide({ masterName: "CONTEUDO", sectionTitle: "Abertura" });
s.addText("PROGRAMAÇÃO", { placeholder: "kicker" }); s.addText("A agenda da noite", { placeholder: "title" });
T(s, "Uma conversa sobre o que vem pela frente: do cenário global ao planejamento de cada família.", { x: 0.6, y: 2.2, w: 4.6, h: 3.5, fontSize: 24, color: C.background1, objectName: "Texto agenda" });
[["◆", "Abertura", "Glaucio Gonçalves", "20h30"], ["I", "Ecossistema XP", "Luiz Calfat", "20h35"],
 ["II", "Cenários", "André Torres", "20h50"], ["III", "Wealth Planning", "Isabella Magalhães", "21h15"]].forEach(([r, t, q, h], i) => {
  const y = 2.2 + i * 1.08, dk = i === 0;
  box(s, 5.7, y, 7.0, 0.92, dk ? C.accent1 : C.text2, "Bloco " + t);
  const tc = dk ? C.text1 : C.background1;
  T(s, r, { x: 5.9, y, w: 0.9, h: 0.92, fontSize: 26, bold: true, color: dk ? C.text1 : C.accent1, valign: "middle", objectName: "Num " + t });
  T(s, [{ text: t, options: { fontSize: 20, bold: true, color: tc, breakLine: true } }, { text: "com " + q, options: { fontSize: 14, color: dk ? C.text1 : C.accent2 } }],
    { x: 6.9, y, w: 4.4, h: 0.92, valign: "middle", objectName: "Txt " + t });
  T(s, h, { x: 11.3, y, w: 1.2, h: 0.92, fontSize: 16, bold: true, color: tc, align: "right", valign: "middle", objectName: "Hora " + t });
});
s.addNotes("Luiz apresenta a agenda e emenda direto no bloco do Ecossistema XP.");

// ================= I · ECOSSISTEMA XP (Luiz) =================
const S1 = "I · Ecossistema XP";
pres.addSection({ title: S1 });
divisor(S1, "I", "Ecossistema XP", "com Luiz Calfat · Banker", "Vocês no centro. O ecossistema inteiro trabalha ao redor.",
  "Luiz (15 min). Apresenta a XP antes dos especialistas: quem somos, o tamanho, e como o cliente fica no centro.");
imgFit(S1, "luiz-trajetoria", 1122, 558, "Trajetória da XP, de 2001 a 2025: IPO na Nasdaq em 2019, R$ 1,8 trilhão sob custódia, 4 milhões de clientes, melhor assessoria pelo 7º ano (Folha de S.Paulo).");
imgFit(S1, "luiz-bignumbers", 1133, 636, "Big numbers: assessoria em todos os estados e mais de 170 cidades; mais de 2.500 assessores, mais de 1.000 especialistas e mais de 600 profissionais de qualidade.");
img(S1, "luiz-p8", "O ecossistema com o cliente no centro: banking, advogados de planejamento patrimonial, especialistas em PJ, RF/RV e derivativos, crédito e câmbio, seguros, investors e suporte. Mesma ideia da pílula 12.");
img(S1, "luiz-p12", "Processo de investimento: conecta os investimentos à vida e aos objetivos de cada cliente.");
img(S1, "luiz-p34", "Carteira global (XP International): investir fora do Brasil na prática. Gancho para o André.");
img(S1, "luiz-p35", "Planejamento patrimonial: as etapas e as preocupações comuns. Gancho para a Isabella.");
img(S1, "luiz-p29", "Soluções corporativas: para os empresários da mesa. Fecha o bloco e passa a palavra ao André.");

// ================= II · CENÁRIOS (André) =================
const S2 = "II · Cenários";
pres.addSection({ title: S2 });
divisor(S2, "II", "Cenários", "com André Torres · Economista", "Seu patrimônio está preparado para um mundo menos previsível?",
  "André (25 min). Retoma as pílulas 03 e 04.");
img(S2, "andre-p3", "Abertura: 2026, o ano em que o mundo mudou de regime.");
img(S2, "andre-p12", "Juros globais: bancos centrais de países desenvolvidos voltando a subir juros.");
img(S2, "andre-p26", "Brasil: PIB para baixo, inflação para cima e dívida crescente. 2027 começa agora.");
img(S2, "andre-p29", "Posicionamento pós-eleições: como cada classe deve se comportar.");
img(S2, "andre-p15", "Dólar: simulações de câmbio.");
img(S2, "andre-p14", "7 motivos para investir no exterior. Ponte para a Isabella.");

// ================= III · WEALTH PLANNING (Isabella) =================
const S3 = "III · Wealth Planning";
pres.addSection({ title: S3 });
divisor(S3, "III", "Wealth Planning", "com Isabella Magalhães · Advogada", "Se algo acontecesse amanhã, sua família saberia o que fazer?",
  "Isabella (25 min). Mesma ordem das pílulas 05 a 08: sucessão, tributação, offshore, holdings.");
img(S3, "isabella-p4", "Quebra-gelo: 'Pai rico, filho nobre, neto pobre'.");
img(S3, "isabella-p11", "Até 20% do patrimônio: o número da pílula 05. Citar o caso real: R$ 15 milhões de patrimônio, R$ 3 milhões de custo.");
img(S3, "isabella-p10", "O que mudou com a reforma: ITCMD progressivo e base pelo valor de mercado. Comentar a situação em SC.");
img(S3, "isabella-p38", "Lei 15.270: dividendos e IR mínimo. Mesmos números da pílula 06.");
img(S3, "isabella-p14", "As ferramentas disponíveis.");
img(S3, "isabella-p34", "Offshore: a PIC como estrutura. Pílula 07.");
img(S3, "isabella-p45", "Holding × pessoa física após a reforma. Pílula 08.");

// ================= ENCERRAMENTO =================
pres.addSection({ title: "Encerramento" });
s = pres.addSlide({ masterName: "CONTEUDO", sectionTitle: "Encerramento" });
s.addText("PRÓXIMOS PASSOS", { placeholder: "kicker" }); s.addText("Da mesa ao seu plano", { placeholder: "title" });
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
s.addNotes("Luiz fecha (5 min): convite para a conversa individual.");

s = pres.addSlide({ masterName: "CAPA", sectionTitle: "Encerramento" });
s.addText("OBRIGADO PELA NOITE", { placeholder: "kicker" });
s.addText([{ text: "A conversa ", options: {} }, { text: "continua.", options: { color: C.accent1 } }], { placeholder: "title" });
s.addText("Um agradecimento especial ao Glaucio Gonçalves por abrir a mesa.\nConteúdo informativo e educacional; não constitui recomendação de investimento, jurídica ou tributária.", { placeholder: "body" });
s.addNotes("Agradecer ao Glaucio, ao André e à Isabella. Abrir para perguntas e seguir com o jantar.");

(async () => { await pres.writeFile({ fileName: OUT }); await applyTheme(OUT, THEME); console.log("ok", OUT); })();
