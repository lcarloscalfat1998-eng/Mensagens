// Deck de alinhamento do time: node apresentacao/gerar-time.js
const pptxgen = require("pptxgenjs");
const path = require("path");
const { applyTheme } = require(process.env.PPTX_SKILL + "/scripts/apply_theme.js");

const D = __dirname, FOTOS = path.join(D, "..", "fotos"), PNG = path.join(D, "..", "png");
const OUT = path.join(D, "Alinhamento_do_Time_03-12.pptx");
const THEME = {
  name: "Do Mundo a Mesa", headFontFace: "Arial", bodyFontFace: "Arial",
  colors: { dk1: "000000", lt1: "FFFFFF", dk2: "1A1A1A", lt2: "F2F2F2", accent1: "FFC709", accent2: "A3A3A3",
    accent3: "2A2A2A", accent4: "FFE07A", accent5: "6B6B6B", accent6: "D9D9D9", hlink: "FFC709", folHlink: "D9A800" },
};
const pres = new pptxgen();
pres.layout = "LAYOUT_WIDE";
pres.title = "Do Mundo à Mesa · Alinhamento do time";
pres.author = "Luiz Calfat";
pres.theme = { headFontFace: "Arial", bodyFontFace: "Arial" };
const C = pres.SchemeColor;

pres.defineSlideMaster({
  title: "CAPA", background: { color: C.text1 },
  objects: [
    { text: { text: "xp", options: { x: 0.8, y: 0.7, w: 1.5, h: 0.7, fontSize: 40, bold: true, color: C.background1, margin: 0 } } },
    { placeholder: { options: { name: "kicker", type: "body", x: 0.8, y: 2.3, w: 11, h: 0.5, fontSize: 16, bold: true, color: C.accent1, charSpacing: 4, margin: 0 }, text: "" } },
    { placeholder: { options: { name: "title", type: "title", x: 0.8, y: 2.85, w: 11.5, h: 2.2, fontSize: 66, bold: true, color: C.background1, align: "left", valign: "top", margin: 0 }, text: "" } },
    { placeholder: { options: { name: "body", type: "body", x: 0.8, y: 5.3, w: 11.5, h: 0.9, fontSize: 20, color: C.accent2, valign: "top", margin: 0 }, text: "" } },
  ],
});
pres.defineSlideMaster({
  title: "CONTEUDO", background: { color: C.text1 },
  objects: [
    { placeholder: { options: { name: "kicker", type: "body", x: 0.6, y: 0.45, w: 12, h: 0.4, fontSize: 14, bold: true, color: C.accent1, charSpacing: 4, margin: 0 }, text: "" } },
    { placeholder: { options: { name: "title", type: "title", x: 0.6, y: 0.85, w: 12.1, h: 0.95, fontSize: 36, bold: true, color: C.background1, align: "left", valign: "top", margin: 0 }, text: "" } },
    { text: { text: "xp", options: { x: 0.6, y: 6.85, w: 0.8, h: 0.4, fontSize: 18, bold: true, color: C.background1, margin: 0 } } },
    { text: { text: "DO MUNDO À MESA · ALINHAMENTO DO TIME", options: { x: 1.4, y: 6.9, w: 6, h: 0.3, fontSize: 10, color: C.accent2, charSpacing: 2, margin: 0 } } },
  ],
  slideNumber: { x: 12.3, y: 6.9, w: 0.5, h: 0.3, fontSize: 10, color: C.accent2 },
});

const slide = (sec, kicker, title) => {
  const s = pres.addSlide({ masterName: "CONTEUDO", sectionTitle: sec });
  s.addText(kicker, { placeholder: "kicker" }); s.addText(title, { placeholder: "title" }); return s;
};
const T = (s, text, o) => s.addText(text, { margin: 0, isTextBox: true, valign: "top", ...o });
const box = (s, x, y, w, h, fill, name) => s.addShape(pres.shapes.RECTANGLE, { x, y, w, h, fill: { color: fill }, line: { type: "none" }, objectName: name });
const foto = (s, file, x, y, d, name) => {
  s.addShape(pres.shapes.OVAL, { x: x - 0.05, y: y - 0.05, w: d + 0.1, h: d + 0.1, fill: { color: C.accent1 }, line: { type: "none" }, objectName: "Anel " + name });
  s.addImage({ path: path.join(FOTOS, file), x, y, w: d, h: d, rounding: true, altText: "Foto de " + name, objectName: "Foto " + name });
};

// 1 · Capa
pres.addSection({ title: "Abertura" });
let s = pres.addSlide({ masterName: "CAPA", sectionTitle: "Abertura" });
s.addText("ALINHAMENTO DO TIME", { placeholder: "kicker" });
s.addText([{ text: "Do Mundo ", options: {} }, { text: "à Mesa", options: { color: C.accent1 } }], { placeholder: "title" });
s.addText("Jantar reservado · 03/12 · 20h · Santa Mistura, Joinville/SC", { placeholder: "body" });

// 2 · O evento
s = slide("Abertura", "O EVENTO", "Um jantar, cinco convidados, uma conversa");
const fatos = [["03/12", "quinta-feira"], ["20h", "recepção a partir das 20h"], ["5", "convidados do Glaucio"], ["3", "blocos de conteúdo"]];
fatos.forEach(([v, l], i) => {
  const x = 0.6 + i * 3.1;
  box(s, x, 2.2, 2.85, 2.0, C.text2, "Fato " + v);
  T(s, v, { x: x + 0.3, y: 2.4, w: 2.4, h: 0.95, fontSize: 48, bold: true, color: C.accent1, objectName: "Valor " + v });
  T(s, l, { x: x + 0.3, y: 3.4, w: 2.4, h: 0.7, fontSize: 15, color: C.background1, objectName: "Rótulo " + v });
});
T(s, [
  { text: "Local: ", options: { bold: true, color: C.accent1 } }, { text: "Santa Mistura · R. Otto Boehm, 722, América, Joinville/SC", options: { color: C.background1, breakLine: true } },
  { text: "Objetivo: ", options: { bold: true, color: C.accent1 } }, { text: "apresentar cenários e soluções de wealth planning a prospects apresentados pelo Glaucio, e abrir conversas individuais.", options: { color: C.background1 } },
], { x: 0.6, y: 4.6, w: 12.1, h: 1.6, fontSize: 18, paraSpaceAfter: 8, objectName: "Local e objetivo" });

// 3 · O time
s = slide("Abertura", "O TIME", "Quem faz o quê na noite");
const time = [
  ["luiz-calfat.jpg", "Luiz Calfat", "Anfitrião · Banker XP", "Conduz a noite, apresenta o time e o Ecossistema XP 360°"],
  ["glaucio-goncalves.jpg", "Glaucio Gonçalves", "Anfitrião", "Convida os prospects e faz a abertura"],
  ["andre-torres.jpg", "André Torres", "Economista", "Bloco I · Cenários global e Brasil"],
  ["isabella-magalhaes.jpg", "Isabella Magalhães", "Advogada", "Bloco II · Sucessão, tributação, offshore e holdings"],
];
time.forEach(([f, n, r, d], i) => {
  const x = 0.6 + i * 3.1;
  foto(s, f, x + 0.55, 2.1, 1.75, n);
  T(s, [{ text: r.toUpperCase(), options: { fontSize: 12, bold: true, color: C.accent1, charSpacing: 1, breakLine: true } },
        { text: n, options: { fontSize: 19, bold: true, color: C.background1, breakLine: true } },
        { text: d, options: { fontSize: 14, color: C.accent2 } }],
    { x, y: 4.1, w: 2.85, h: 2.4, align: "center", objectName: "Legenda " + n });
});

// 4 · A jornada no WhatsApp
pres.addSection({ title: "Comunicação" });
s = slide("Comunicação", "A JORNADA ATÉ A MESA", "15 pílulas no grupo, do mundo à mesa");
const fases = [
  ["13–16/11", "Convite e agenda", "Save the date e os três blocos da noite", "Enviadas"],
  ["18–27/11", "Conteúdo", "Geopolítica, Brasil, sucessão, tributação, offshore, holdings", "Enviadas"],
  ["30/11–01/12", "Pessoas e ecossistema", "Quem estará à mesa, André, Isabella, Ecossistema XP", "Em envio"],
  ["02–04/12", "Reta final", "Véspera, é hoje e agradecimento", "A enviar"],
];
fases.forEach(([d, t, c, st], i) => {
  const x = 0.6 + i * 3.1;
  box(s, x, 2.1, 2.85, 2.2, i < 2 ? C.text2 : (i === 2 ? C.accent1 : C.text2), "Fase " + t);
  const tc = i === 2 ? C.text1 : C.background1;
  T(s, [{ text: d, options: { fontSize: 14, bold: true, color: i === 2 ? C.text1 : C.accent1, breakLine: true } },
        { text: t, options: { fontSize: 20, bold: true, color: tc, breakLine: true } },
        { text: c, options: { fontSize: 14, color: i === 2 ? C.text1 : C.accent2, breakLine: true } },
        { text: st.toUpperCase(), options: { fontSize: 11, bold: true, color: tc, charSpacing: 2 } }],
    { x: x + 0.25, y: 2.3, w: 2.4, h: 1.9, objectName: "Txt fase " + t });
});
["01_13-11_save-the-date", "03_18-11_geopolitica-macro", "05_24-11_sucessao", "09_30-11_quem-estara-a-mesa", "12_01-12_ecossistema"].forEach((f, i) => {
  s.addImage({ path: path.join(PNG, f + ".png"), x: 2.3 + i * 1.8, y: 4.5, w: 1.6, h: 2.0, altText: "Pílula " + f, objectName: "Pílula " + f });
});

// 5 · Pílula → resposta
s = slide("Comunicação", "A LÓGICA DA NOITE", "Cada pílula fez uma pergunta; a noite responde");
const rows = [
  ["03 Geopolítica", "Seu patrimônio está preparado para um mundo menos previsível?", "André"],
  ["04 Brasil", "Quanto do seu patrimônio depende de um único cenário para o Brasil?", "André"],
  ["05 Sucessão", "Se algo acontecesse amanhã, sua família saberia o que fazer?", "Isabella"],
  ["06 Tributação", "Sua estrutura foi desenhada para as regras de ontem?", "Isabella"],
  ["07 Offshore", "Sua estrutura internacional ainda faz sentido depois da nova lei?", "Isabella"],
  ["08 Holdings", "A sua holding foi feita sob medida ou de prateleira?", "Isabella"],
  ["12 Ecossistema", "Quem conversa com quem no seu patrimônio hoje?", "Luiz"],
];
const hd = (t) => ({ text: t, options: { bold: true, color: C.text1, fill: { color: C.accent1 }, fontSize: 13 } });
s.addTable([[hd("Pílula"), hd("Pergunta enviada ao grupo"), hd("Quem responde")],
  ...rows.map(r => r.map((c, j) => ({ text: c, options: { color: j === 2 ? C.accent1 : C.background1, bold: j !== 1, fontSize: 14, fill: { color: C.text2 } } })))],
  { x: 0.6, y: 2.0, w: 12.1, colW: [2.3, 7.8, 2.0], rowH: 0.52, border: { type: "solid", pt: 1, color: "000000" }, valign: "middle", objectName: "Tabela pílulas" });

// 6 · Programação
pres.addSection({ title: "A noite" });
s = slide("A noite", "PROGRAMAÇÃO", "Roteiro da noite");
const prog = [["20h00", "Recepção", "Luiz e Glaucio", 30], ["20h30", "Abertura", "Glaucio", 5], ["20h35", "Time e agenda", "Luiz", 5],
  ["20h40", "I · Cenários", "André", 25], ["21h05", "II · Wealth Planning", "Isabella", 30], ["21h35", "III · Ecossistema XP 360°", "Luiz", 10], ["21h45", "Perguntas e jantar", "Todos", 0]];
prog.forEach(([h, t, q, m], i) => {
  const y = 2.0 + i * 0.64, dest = i >= 3 && i <= 5;
  box(s, 0.6, y, 12.1, 0.56, dest ? C.accent1 : C.text2, "Linha " + t);
  const tc = dest ? C.text1 : C.background1;
  T(s, h, { x: 0.85, y, w: 1.3, h: 0.56, fontSize: 16, bold: true, color: dest ? C.text1 : C.accent1, valign: "middle", objectName: "Hora " + t });
  T(s, t, { x: 2.3, y, w: 5.5, h: 0.56, fontSize: 16, bold: true, color: tc, valign: "middle", objectName: "Momento " + t });
  T(s, q, { x: 8.0, y, w: 2.8, h: 0.56, fontSize: 15, color: tc, valign: "middle", objectName: "Quem " + t });
  T(s, m ? m + " min" : "livre", { x: 11.0, y, w: 1.5, h: 0.56, fontSize: 15, color: tc, align: "right", valign: "middle", objectName: "Dur " + t });
});
s.addNotes("Sugestão: apresentações entre a entrada e o prato principal. Combinar o tempo do serviço com o Santa Mistura.");

// 7–9 · Blocos
const bloco = (num, nome, quem, foto_, tempo, fio, destaques) => {
  s = slide("A noite", "BLOCO " + num + " · " + tempo, nome);
  foto(s, foto_, 0.75, 2.2, 1.6, quem);
  T(s, [{ text: quem, options: { fontSize: 20, bold: true, color: C.background1, breakLine: true } },
        { text: fio, options: { fontSize: 15, color: C.accent2 } }], { x: 0.6, y: 4.1, w: 3.4, h: 2.5, objectName: "Fio " + nome });
  destaques.forEach(([pg, t, d], i) => {
    const y = 2.0 + i * 0.94;
    box(s, 4.4, y, 8.3, 0.82, C.text2, "Destaque " + t);
    T(s, pg, { x: 4.6, y, w: 1.45, h: 0.82, fontSize: 14, bold: true, color: C.accent1, valign: "middle", objectName: "Pág " + t });
    T(s, [{ text: t, options: { bold: true, color: C.background1, fontSize: 15, breakLine: true } }, { text: d, options: { color: C.accent2, fontSize: 13 } }],
      { x: 6.15, y, w: 6.35, h: 0.82, valign: "middle", objectName: "Txt " + t });
  });
};
bloco("I", "Cenários", "André Torres", "andre-torres.jpg", "25 MIN", "Do mundo de 2026 ao Brasil pós-eleição. Mensagem: diversificar, inclusive fora do Brasil.", [
  ["p.3", "Eventos importantes em 2026", "Abertura: o mundo mudou de regime"],
  ["p.12 e 10", "Juros globais e Fed Funds", "Bancos centrais voltando a subir juros"],
  ["p.5", "Tabela periódica do retorno", "Resposta da pílula 03: diversificamos porque não há certeza"],
  ["p.29, 38, 39", "Posicionamento pós-eleições e carteiras", "Resposta da pílula 04"],
  ["p.14", "7 motivos para investir no exterior", "Ponte para a Isabella"],
]);
bloco("II", "Wealth Planning", "Isabella Magalhães", "isabella-magalhaes.jpg", "30 MIN", "Patrimônio se constrói em décadas e pode se perder em um inventário. Cada família precisa da sua combinação de ferramentas.", [
  ["p.11 e 12", "Custo da sucessão: até 20%", "Resposta da pílula 05; caso real de R$ 15 mi"],
  ["p.10, 38, 41", "ITCMD, Lei 15.270 e simulação", "Resposta da pílula 06"],
  ["p.32 e 34", "Offshore: pessoa física × PIC", "Resposta da pílula 07"],
  ["p.25 e 45", "Holding × pessoa física", "Resposta da pílula 08"],
  ["p.27", "5 perguntas para empresários", "Fechamento"],
]);
s = slide("A noite", "BLOCO III · 10 MIN", "Ecossistema XP 360°");
foto(s, "luiz-calfat.jpg", 0.75, 2.2, 1.6, "Luiz Calfat");
T(s, [{ text: "Luiz Calfat", options: { fontSize: 20, bold: true, color: C.background1, breakLine: true } },
      { text: "Liga o que André e Isabella mostraram a quem executa cada parte. Fecha com o convite para a conversa individual.", options: { fontSize: 15, color: C.accent2 } }],
  { x: 0.6, y: 4.1, w: 3.4, h: 2.5, objectName: "Fio ecossistema" });
const nodes = ["Serviços bancários", "Investimentos", "Mesa RF", "Mesa RV", "Advogados", "Client Solutions", "Investors", "Consultoria", "Atendimento"];
const cx = 8.5, cy = 4.15, R = 2.1, nd = 1.15, cd = 1.6;
nodes.forEach((n, i) => {
  const a = -Math.PI / 2 + i * 2 * Math.PI / nodes.length, x = cx + R * Math.cos(a), y = cy + R * Math.sin(a);
  s.addShape(pres.shapes.OVAL, { x: x - nd / 2, y: y - nd / 2, w: nd, h: nd, fill: { color: C.text2 }, line: { color: C.accent1, width: 2 }, objectName: "Nó " + n });
  T(s, n, { x: x - nd / 2, y: y - nd / 2, w: nd, h: nd, fontSize: 12, bold: true, color: C.background1, align: "center", valign: "middle", margin: 0.05, objectName: "Rótulo " + n });
});
s.addShape(pres.shapes.OVAL, { x: cx - cd / 2, y: cy - cd / 2, w: cd, h: cd, fill: { color: C.accent1 }, line: { type: "none" }, objectName: "Centro" });
T(s, [{ text: "Cliente", options: { fontSize: 24, bold: true, breakLine: true } }, { text: "QUEM ESCOLHE", options: { fontSize: 10, bold: true } }],
  { x: cx - cd / 2, y: cy - cd / 2, w: cd, h: cd, color: C.text1, align: "center", valign: "middle", objectName: "Texto centro" });

// 10 · Pontos de atenção
pres.addSection({ title: "Preparação" });
s = slide("Preparação", "PONTOS DE ATENÇÃO", "O que alinhar antes do dia 3");
const pontos = [
  ["Dados atualizados", "Deck do André vai até 30/10. Atualizar mercado com o fechamento de 01 ou 02/12 e citar o Fed de 09/12."],
  ["ITCMD em Santa Catarina", "As novas regras dependem de lei estadual. O público de Joinville vai perguntar."],
  ["Material interno", "Fed Funds, carteiras e Tax News entram. Carteiras dependem do perfil; Tax News como propostas em discussão."],
  ["Tempo", "65 minutos de apresentação. Respeitar os blocos; perguntas longas vão para o jantar."],
];
pontos.forEach(([t, d], i) => {
  const x = 0.6 + (i % 2) * 6.15, y = 2.0 + Math.floor(i / 2) * 2.3;
  box(s, x, y, 5.95, 2.05, C.text2, "Ponto " + t);
  s.addShape(pres.shapes.OVAL, { x: x + 0.3, y: y + 0.3, w: 0.55, h: 0.55, fill: { color: C.accent1 }, line: { type: "none" }, objectName: "Marca " + t });
  T(s, "!", { x: x + 0.3, y: y + 0.3, w: 0.55, h: 0.55, fontSize: 20, bold: true, color: C.text1, align: "center", valign: "middle", objectName: "Sinal " + t });
  T(s, [{ text: t, options: { fontSize: 18, bold: true, color: C.background1, breakLine: true, paraSpaceAfter: 4 } }, { text: d, options: { fontSize: 14, color: C.accent2 } }],
    { x: x + 1.05, y: y + 0.3, w: 4.6, h: 1.6, objectName: "Txt ponto " + t });
});

// 11 · Checklist e prazos
s = slide("Preparação", "CHECKLIST", "Quem entrega o quê, e quando");
const hd2 = (t) => ({ text: t, options: { bold: true, color: C.text1, fill: { color: C.accent1 }, fontSize: 13 } });
const ck = [
  ["André", "Deck enxuto, com dados atualizados", "02/12 · 12h"],
  ["Isabella", "Deck enxuto, com ITCMD em SC", "02/12 · 12h"],
  ["Luiz", "Apresentação final consolidada e testada", "02/12 · 18h"],
  ["Luiz", "TV ou projetor, cabo HDMI e passador de slides no Santa Mistura", "02/12"],
  ["Luiz", "Lista final de confirmados e reserva da mesa", "02/12"],
  ["Glaucio", "Reforço pessoal do convite aos 5 convidados", "02/12"],
  ["Todos", "Chegada ao Santa Mistura", "03/12 · 19h45"],
  ["Todos", "Arquivo da apresentação em pen drive (backup)", "03/12"],
];
s.addTable([[hd2("Quem"), hd2("Entrega"), hd2("Prazo")],
  ...ck.map(r => r.map((c, j) => ({ text: c, options: { color: j === 0 ? C.accent1 : C.background1, bold: j !== 1, fontSize: 14, fill: { color: C.text2 } } })))],
  { x: 0.6, y: 2.0, w: 12.1, colW: [2.0, 7.6, 2.5], rowH: 0.5, border: { type: "solid", pt: 1, color: "000000" }, valign: "middle", objectName: "Tabela checklist" });

// 12 · Depois do jantar
pres.addSection({ title: "Depois" });
s = slide("Depois", "DEPOIS DO JANTAR", "Da mesa ao plano de cada convidado");
const dep = [
  ["04/12", "Agradecimento no grupo", "Pílula 15, com agradecimento especial ao Glaucio e convite para conversa individual."],
  ["Até 11/12", "Conversas individuais", "30 minutos com cada convidado interessado, com André ou Isabella quando fizer sentido."],
  ["Até 18/12", "Proposta sob medida", "Diagnóstico da estrutura atual e plano com o ecossistema."],
];
dep.forEach(([d, t, c], i) => {
  const x = 0.6 + i * 4.1;
  box(s, x, 2.2, 3.8, 3.6, C.text2, "Etapa " + t);
  T(s, [{ text: d, options: { fontSize: 16, bold: true, color: C.accent1, breakLine: true, paraSpaceAfter: 6 } },
        { text: t, options: { fontSize: 22, bold: true, color: C.background1, breakLine: true, paraSpaceAfter: 6 } },
        { text: c, options: { fontSize: 15, color: C.accent2 } }], { x: x + 0.35, y: 2.5, w: 3.1, h: 3.1, objectName: "Txt etapa " + t });
});
s.addNotes("Prazos de follow-up sugeridos; ajustar com o time.");

(async () => { await pres.writeFile({ fileName: OUT }); await applyTheme(OUT, THEME); console.log("ok", OUT); })();
