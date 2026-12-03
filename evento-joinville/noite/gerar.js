// Gera os PDFs da noite: node noite/gerar.js
const { chromium } = require("playwright");
const path = require("path");
const docs = [
  ["guia-da-noite.html", "Guia_da_Noite_03-12.pdf"],
  ["checklist-andre.html", "Checklist_Andre_Torres.pdf"],
  ["checklist-isabella.html", "Checklist_Isabella_Magalhaes.pdf"],
  ["roteiro-luiz.html", "Roteiro_Luiz_03-12.pdf"],
];
(async () => {
  const b = await chromium.launch();
  const p = await b.newPage();
  for (const [src, out] of docs) {
    await p.goto("file://" + path.join(__dirname, src), { waitUntil: "networkidle" });
    await p.evaluate(() => document.fonts.ready);
    await p.pdf({ path: path.join(__dirname, out), format: "A4", printBackground: true, preferCSSPageSize: true });
    console.log("ok", out);
  }
  await b.close();
})();
