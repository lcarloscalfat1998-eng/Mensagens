import sys, datetime as dt
from openpyxl import Workbook
from openpyxl.styles import Font, PatternFill, Alignment, Border, Side
from openpyxl.worksheet.datavalidation import DataValidation
from openpyxl.formatting.rule import CellIsRule, DataBarRule, FormulaRule
from openpyxl.chart import BarChart, Reference
from openpyxl.comments import Comment
from openpyxl.utils import get_column_letter as CL

EXEMPLO = "--exemplo" in sys.argv
LOGO = next((a.split("=", 1)[1] for a in sys.argv if a.startswith("--logo=")), None)
OUT = sys.argv[1]

PRETO, SUP, AMAR, CINZA, CLARO = "0A0A0A", "151515", "FFC709", "8A8A8A", "FFF6D6"
F = "Arial"
MOEDA = 'R$ #,##0.00;[Red]-R$ #,##0.00;"-"'
PCT = '0.0%;[Red]-0.0%;"-"'
DATA = "dd/mm/yyyy"
fill = lambda c: PatternFill("solid", start_color=c, end_color=c)
fino = Side(style="thin", color="D9D9D9")
borda = Border(left=fino, right=fino, top=fino, bottom=fino)

ANO = 2027
NL, NP, NC, NF = 1000, 100, 30, 20          # linhas de lançamentos, parcelamentos, categorias, formas
L0, P0 = 6, 6
LF, PF = L0 + NL - 1, P0 + NP - 1
MESES = ["Janeiro", "Fevereiro", "Março", "Abril", "Maio", "Junho", "Julho",
         "Agosto", "Setembro", "Outubro", "Novembro", "Dezembro"]

wb = Workbook()
S = {}
for nome in ["Como usar", "Painel", "Lançamentos", "Parcelamentos", "Orçamento",
             "Resumo Anual", "Pagamentos", "Metas", "Configurações"]:
    S[nome] = wb.create_sheet(nome)
del wb["Sheet"]
q = lambda n: f"'{n}'"
CFG, LAN, PAR, ORC, RES, PAG, MET, PAI = (q(n) for n in
    ["Configurações", "Lançamentos", "Parcelamentos", "Orçamento", "Resumo Anual", "Pagamentos", "Metas", "Painel"])
ANO_REF = f"{CFG}!$B$3"


def faixa(ws, titulo, ncols, sub=True):
    ws.sheet_view.showGridLines = False
    for r in (1, 2, 3):
        for c in range(1, ncols + 1):
            ws.cell(r, c).fill = fill(PRETO)
    ws.row_dimensions[1].height = 10
    ws.row_dimensions[2].height = 34
    ws.row_dimensions[3].height = 20
    ws["A2"] = titulo
    ws["A2"].font = Font(name=F, size=18, bold=True, color=AMAR)
    ws["A2"].alignment = Alignment(vertical="center", indent=1)
    if sub:
        ws["A3"] = f'="Cliente  "&IF({CFG}!$B$4="","",{CFG}!$B$4)&"     |     Ano  "&{ANO_REF}'
        ws["A3"].font = Font(name=F, size=10, color="D0D0D0")
        ws["A3"].alignment = Alignment(vertical="top", indent=1)
    if LOGO:
        from openpyxl.drawing.image import Image
        img = Image(LOGO)
        h = 46
        img.width, img.height = img.width * h / img.height, h
        ws.add_image(img, f"{CL(max(ncols - 1, 2))}1")


def cab(ws, row, cols, start=1):
    for i, t in enumerate(cols):
        c = ws.cell(row, start + i, t)
        c.font = Font(name=F, bold=True, color=PRETO, size=10)
        c.fill = fill(AMAR)
        c.alignment = Alignment(horizontal="center", vertical="center", wrap_text=True)
        c.border = borda
    ws.row_dimensions[row].height = 32


def corpo(ws, r1, r2, c1, c2, fmt=None, entrada=False, calc=False):
    for r in range(r1, r2 + 1):
        for c in range(c1, c2 + 1):
            cell = ws.cell(r, c)
            cell.font = Font(name=F, size=10, color="000000")
            cell.border = borda
            if fmt:
                cell.number_format = fmt
            if calc:
                cell.fill = fill("F2F2F2")


def larguras(ws, d):
    for k, v in d.items():
        ws.column_dimensions[k].width = v


def dv_lista(ws, formula, rng, msg=None):
    dv = DataValidation(type="list", formula1=formula, allow_blank=True)
    if msg:
        dv.error, dv.errorTitle = msg, "Valor inválido"
    ws.add_data_validation(dv)
    dv.add(rng)


def nota(ws, cell, txt):
    ws[cell] = txt
    ws[cell].font = Font(name=F, size=9, italic=True, color=CINZA)


# ---------------- Configurações ----------------
ws = S["Configurações"]
faixa(ws, "Configurações", 11)
for r, (lab, val, fmt) in enumerate([("Ano de referência", ANO, "0"),
                                     ("Nome do cliente", "Maria Exemplo" if EXEMPLO else "", None),
                                     ("Meses de reserva de emergência", 6, "0")], start=3):
    pass
itens = [("Ano de referência", ANO, "0"), ("Nome do cliente", "Maria Exemplo" if EXEMPLO else "", "@"),
         ("Meses de reserva de emergência", 6, "0")]
# linhas 3-5 ficam na faixa? não: faixa usa 1-3. Coloca parâmetros em 3..5 colunas A/B abaixo da faixa -> usar linhas 3,4,5 exige faixa só até 2.
for c in range(1, 12):
    ws.cell(3, c).fill = PatternFill()
ws["A3"] = None
for r, (lab, val, fmt) in enumerate(itens, start=3):
    ws.cell(r, 1, lab).font = Font(name=F, bold=True, size=10)
    c = ws.cell(r, 2, val)
    c.font = Font(name=F, size=11, bold=True, color="0000FF")
    c.fill = fill(CLARO)
    c.border = borda
    c.number_format = fmt
ws.row_dimensions[3].height = 20
ws["B3"].comment = Comment("Ano que a planilha acompanha. Troque aqui e todas as abas se ajustam.", "Assessoria")
ws["B5"].comment = Comment("Quantos meses de despesas a reserva de emergência deve cobrir (referência usual 6).", "Assessoria")

cab(ws, 7, ["Categoria", "Tipo", "Previsto mensal (R$)"], 1)
cab(ws, 7, ["Formas de pagamento"], 5)
cab(ws, 7, ["Meses"], 7)
cab(ws, 7, ["Tipos"], 9)
cab(ws, 7, ["Natureza"], 11)
cats = [("Salário", "Receita", 11500), ("Renda extra", "Receita", 1200),
        ("Rendimentos de investimentos", "Receita", 300), ("Outras receitas", "Receita", 0),
        ("Moradia (aluguel, condomínio, IPTU)", "Despesa", 2600), ("Contas da casa (luz, água, gás, internet)", "Despesa", 550),
        ("Supermercado", "Despesa", 1400), ("Alimentação fora", "Despesa", 600),
        ("Transporte e combustível", "Despesa", 700), ("Saúde (plano, farmácia)", "Despesa", 650),
        ("Educação", "Despesa", 500), ("Lazer", "Despesa", 400), ("Viagens", "Despesa", 300),
        ("Assinaturas e streaming", "Despesa", 120), ("Vestuário", "Despesa", 250),
        ("Cuidados pessoais", "Despesa", 200), ("Pets", "Despesa", 150), ("Filhos", "Despesa", 0),
        ("Presentes e doações", "Despesa", 100), ("Impostos e taxas", "Despesa", 100),
        ("Seguros", "Despesa", 180), ("Eletrônicos e casa", "Despesa", 200),
        ("Outras despesas", "Despesa", 150),
        ("Aportes em investimentos", "Investimento", 1500), ("Previdência privada", "Investimento", 500)]
for i in range(NC):
    r = 8 + i
    if i < len(cats):
        n, t, v = cats[i]
        ws.cell(r, 1, n); ws.cell(r, 2, t); ws.cell(r, 3, v if EXEMPLO else None)
corpo(ws, 8, 8 + NC - 1, 1, 3)
for r in range(8, 8 + NC):
    ws.cell(r, 3).number_format = MOEDA
    for c in (1, 2, 3):
        ws.cell(r, c).font = Font(name=F, size=10, color="0000FF")
formas = ["Pix", "Débito", "Dinheiro", "Boleto", "Transferência", "Cartão de crédito 1", "Cartão de crédito 2",
          "Cartão de crédito 3", "Débito automático"]
if EXEMPLO:
    formas[5:8] = ["Cartão XP Visa", "Cartão Nubank", "Cartão Itaú"]
for i in range(NF):
    c = ws.cell(8 + i, 5, formas[i] if i < len(formas) else None)
corpo(ws, 8, 8 + NF - 1, 5, 5)
for i, m in enumerate(MESES):
    ws.cell(8 + i, 7, m)
corpo(ws, 8, 19, 7, 7)
for i, t in enumerate(["Receita", "Despesa", "Investimento"]):
    ws.cell(8 + i, 9, t)
corpo(ws, 8, 10, 9, 9)
for i, t in enumerate(["Fixo", "Variável"]):
    ws.cell(8 + i, 11, t)
corpo(ws, 8, 9, 11, 11)
for r in range(8, 8 + NF):
    ws.cell(r, 5).font = Font(name=F, size=10, color="0000FF")
dv_lista(ws, "=$I$8:$I$10", f"B8:B{7 + NC}", "Escolha Receita, Despesa ou Investimento")
nota(ws, f"A{9 + NC}", "Texto azul = pode editar. Renomeie ou acrescente categorias e formas de pagamento nas linhas em branco; as outras abas acompanham.")
larguras(ws, {"A": 40, "B": 16, "C": 20, "D": 3, "E": 26, "F": 3, "G": 14, "H": 3, "I": 14, "J": 3, "K": 12})
CAT_RNG = f"{CFG}!$A$8:$A${7 + NC}"
TIPO_RNG = f"{CFG}!$B$8:$B${7 + NC}"
FORMA_RNG = f"{CFG}!$E$8:$E${7 + NF}"
MES_RNG = f"{CFG}!$G$8:$G$19"

# ---------------- Lançamentos ----------------
ws = S["Lançamentos"]
faixa(ws, "Lançamentos do dia a dia", 10)
cab(ws, 5, ["Data", "Descrição", "Categoria", "Tipo", "Forma de pagamento", "Valor (R$)",
            "Fixo ou variável", "Observação", "Mês", "Ano"])
nota(ws, "A4", "Preencha as colunas A, B, C, E, F e G. Tipo, Mês e Ano se calculam sozinhos. Compras parceladas vão na aba Parcelamentos.")
corpo(ws, L0, LF, 1, 10)
for r in range(L0, LF + 1):
    ws.cell(r, 1).number_format = DATA
    ws.cell(r, 6).number_format = MOEDA
    ws.cell(r, 4, f'=IF(C{r}="","",IFERROR(INDEX({TIPO_RNG},MATCH(C{r},{CAT_RNG},0)),"Categoria?"))')
    ws.cell(r, 9, f'=IF(A{r}="","",MONTH(A{r}))')
    ws.cell(r, 10, f'=IF(A{r}="","",YEAR(A{r}))')
    for c in (4, 9, 10):
        ws.cell(r, c).fill = fill("F2F2F2")
        ws.cell(r, c).font = Font(name=F, size=10, color="595959")
    for c in (1, 2, 3, 5, 6, 7, 8):
        ws.cell(r, c).font = Font(name=F, size=10, color="0000FF")
dv_lista(ws, f"={CAT_RNG}", f"C{L0}:C{LF}", "Use uma categoria da aba Configurações")
dv_lista(ws, f"={FORMA_RNG}", f"E{L0}:E{LF}", "Use uma forma de pagamento da aba Configurações")
dv_lista(ws, f"={CFG}!$K$8:$K$9", f"G{L0}:G{LF}")
dvd = DataValidation(type="date", operator="greaterThan", formula1="36526", allow_blank=True,
                     error="Digite uma data (dd/mm/aaaa)", errorTitle="Data inválida")
ws.add_data_validation(dvd); dvd.add(f"A{L0}:A{LF}")
dvv = DataValidation(type="decimal", operator="greaterThanOrEqual", formula1="0", allow_blank=True,
                     error="Digite o valor positivo; o tipo (receita/despesa) vem da categoria", errorTitle="Valor")
ws.add_data_validation(dvv); dvv.add(f"F{L0}:F{LF}")
larguras(ws, {"A": 13, "B": 36, "C": 34, "D": 14, "E": 22, "F": 15, "G": 14, "H": 30, "I": 7, "J": 8})
ws.freeze_panes = f"A{L0}"
ws.auto_filter.ref = f"A5:J{LF}"

if EXEMPLO:
    d = dt.date
    lanc = []
    for m in (1, 2, 3):
        lanc += [
            (d(ANO, m, 5), "Salário", "Salário", "Transferência", 11500, "Fixo"),
            (d(ANO, m, 5), "Aluguel", "Moradia (aluguel, condomínio, IPTU)", "Boleto", 2200, "Fixo"),
            (d(ANO, m, 8), "Condomínio", "Moradia (aluguel, condomínio, IPTU)", "Boleto", 420, "Fixo"),
            (d(ANO, m, 10), "Luz + internet", "Contas da casa (luz, água, gás, internet)", "Débito automático", 360 + 15 * m, "Fixo"),
            (d(ANO, m, 12), "Água e gás", "Contas da casa (luz, água, gás, internet)", "Débito automático", 140, "Fixo"),
            (d(ANO, m, 6), "Mercado do mês", "Supermercado", "Cartão XP Visa", 980 + 40 * m, "Variável"),
            (d(ANO, m, 20), "Feira e reposição", "Supermercado", "Pix", 310, "Variável"),
            (d(ANO, m, 14), "Restaurantes", "Alimentação fora", "Cartão XP Visa", 480 + 60 * (m % 2), "Variável"),
            (d(ANO, m, 9), "Combustível", "Transporte e combustível", "Cartão Nubank", 520, "Variável"),
            (d(ANO, m, 9), "Uber", "Transporte e combustível", "Cartão Nubank", 140, "Variável"),
            (d(ANO, m, 3), "Plano de saúde", "Saúde (plano, farmácia)", "Boleto", 560, "Fixo"),
            (d(ANO, m, 17), "Farmácia", "Saúde (plano, farmácia)", "Débito", 85, "Variável"),
            (d(ANO, m, 2), "Streaming e apps", "Assinaturas e streaming", "Cartão XP Visa", 119.9, "Fixo"),
            (d(ANO, m, 25), "Cinema e saídas", "Lazer", "Pix", 260 + 80 * (m == 2), "Variável"),
            (d(ANO, m, 7), "Aporte mensal", "Aportes em investimentos", "Transferência", 1500, "Fixo"),
            (d(ANO, m, 7), "PGBL", "Previdência privada", "Débito automático", 500, "Fixo"),
            (d(ANO, m, 28), "Dividendos/juros", "Rendimentos de investimentos", "Transferência", 280 + 10 * m, "Variável"),
        ]
    lanc += [(d(ANO, 2, 15), "Freela", "Renda extra", "Pix", 1800, "Variável"),
             (d(ANO, 1, 30), "IPVA (cota única)", "Impostos e taxas", "Boleto", 1450, "Variável"),
             (d(ANO, 3, 11), "Material escolar", "Educação", "Cartão Itaú", 640, "Variável"),
             (d(ANO, 2, 22), "Ração e veterinário", "Pets", "Débito", 230, "Variável")]
    lanc.sort(key=lambda x: x[0])
    for i, (a, b, c, e, f, g) in enumerate(lanc):
        r = L0 + i
        ws.cell(r, 1, a); ws.cell(r, 2, b); ws.cell(r, 3, c); ws.cell(r, 5, e); ws.cell(r, 6, f); ws.cell(r, 7, g)
else:
    r = L0
    for c, v in [(1, dt.date(ANO, 1, 5)), (2, "Exemplo  aluguel (apague esta linha)"),
                 (3, "Moradia (aluguel, condomínio, IPTU)"), (5, "Boleto"), (6, 2200), (7, "Fixo")]:
        ws.cell(r, c, v)
    for c in range(1, 9):
        ws.cell(r, c).font = Font(name=F, size=10, color="0000FF", italic=True)

# ---------------- Parcelamentos ----------------
ws = S["Parcelamentos"]
faixa(ws, "Compras parceladas", 24)
cab(ws, 5, ["Descrição", "Forma de pagamento", "Categoria", "Data da compra", "Valor total (R$)", "Nº de parcelas",
            "Mês da 1ª parcela", "Valor da parcela", "Parcelas já vencidas", "Parcelas restantes",
            "Saldo a pagar", "Última parcela"])
for i in range(12):
    c = ws.cell(5, 13 + i, f"=DATE({ANO_REF},{i + 1},1)")
    c.number_format = "mmm/yy"
nota(ws, "A4", "Preencha A até G (na 1ª parcela, qualquer dia do mês da fatura). O resto se calcula, inclusive quanto cai em cada mês do ano.")
ws["J4"] = "Totais"; ws["J4"].font = Font(name=F, bold=True, size=10)
ws["J4"].alignment = Alignment(horizontal="right")
ws["K4"] = f"=SUM(K{P0}:K{PF})"
for i in range(12):
    col = CL(13 + i)
    ws[f"{col}4"] = f"=SUM({col}{P0}:{col}{PF})"
for col in ["K"] + [CL(13 + i) for i in range(12)]:
    ws[f"{col}4"].number_format = MOEDA
    ws[f"{col}4"].font = Font(name=F, bold=True, size=10, color=PRETO)
    ws[f"{col}4"].fill = fill(CLARO)
corpo(ws, P0, PF, 1, 24)
for r in range(P0, PF + 1):
    ws.cell(r, 4).number_format = DATA
    ws.cell(r, 5).number_format = MOEDA
    ws.cell(r, 6).number_format = "0"
    ws.cell(r, 7).number_format = "mmm/yyyy"
    ws.cell(r, 8, f'=IF(OR(E{r}="",N(F{r})=0),"",E{r}/F{r})').number_format = MOEDA
    k_hoje = f"(YEAR(TODAY())-YEAR(G{r}))*12+MONTH(TODAY())-MONTH(G{r})+1"
    ws.cell(r, 9, f'=IF(OR(G{r}="",N(F{r})=0),"",MAX(0,MIN(F{r},{k_hoje})))').number_format = "0"
    ws.cell(r, 10, f'=IF(I{r}="","",F{r}-I{r})').number_format = "0"
    ws.cell(r, 11, f'=IF(OR(J{r}="",H{r}=""),"",J{r}*H{r})').number_format = MOEDA
    ws.cell(r, 12, f'=IF(OR(G{r}="",N(F{r})=0),"",EDATE(G{r},F{r}-1))').number_format = "mmm/yyyy"
    for i in range(12):
        col = CL(13 + i)
        k = f"((YEAR({col}$5)-YEAR($G{r}))*12+MONTH({col}$5)-MONTH($G{r}))"
        ws.cell(r, 13 + i, f'=IF(OR($G{r}="",$H{r}=""),0,IF(AND({k}>=0,{k}<$F{r}),$H{r},0))').number_format = MOEDA
    for c in range(1, 8):
        ws.cell(r, c).font = Font(name=F, size=10, color="0000FF")
    for c in range(8, 25):
        ws.cell(r, c).fill = fill("F2F2F2")
dv_lista(ws, f"={CAT_RNG}", f"C{P0}:C{PF}")
dv_lista(ws, f"={FORMA_RNG}", f"B{P0}:B{PF}")
larguras(ws, {"A": 30, "B": 22, "C": 30, "D": 13, "E": 15, "F": 10, "G": 13, "H": 14, "I": 11, "J": 11,
              "K": 15, "L": 12, **{CL(13 + i): 12 for i in range(12)}})
ws.freeze_panes = f"B{P0}"
if EXEMPLO:
    d = dt.date
    parc = [("Geladeira", "Cartão XP Visa", "Eletrônicos e casa", d(2026, 11, 20), 4800, 10, d(2026, 12, 1)),
            ("Passagens de férias", "Cartão Nubank", "Viagens", d(ANO, 1, 10), 3600, 6, d(ANO, 2, 1)),
            ("Celular", "Cartão Itaú", "Eletrônicos e casa", d(ANO, 2, 3), 4200, 12, d(ANO, 3, 1)),
            ("Curso de inglês", "Cartão XP Visa", "Educação", d(ANO, 1, 15), 2400, 8, d(ANO, 2, 1)),
            ("Roupas", "Cartão Nubank", "Vestuário", d(ANO, 3, 5), 900, 3, d(ANO, 4, 1))]
    for i, row in enumerate(parc):
        for c, v in enumerate(row, start=1):
            ws.cell(P0 + i, c, v)
else:
    for c, v in enumerate(["Exemplo  celular (apague esta linha)", "Cartão de crédito 1", "Eletrônicos e casa",
                           dt.date(ANO, 1, 10), 3600, 10, dt.date(ANO, 2, 1)], start=1):
        ws.cell(P0, c, v).font = Font(name=F, size=10, color="0000FF", italic=True)

# ---------------- Orçamento ----------------
ws = S["Orçamento"]
faixa(ws, "Orçamento por categoria  previsto x realizado", 20)
cab(ws, 5, ["Categoria", "Tipo", "Previsto mensal"] + [None] * 12 +
    ["Realizado no ano", "Média mensal", "Previsto no ano", "Diferença (previsto − realizado)", "% do previsto"])
for i in range(12):
    ws.cell(5, 4 + i, f"=DATE({ANO_REF},{i + 1},1)").number_format = "mmm/yy"
nota(ws, "A4", "O previsto vem da aba Configurações. Os meses somam lançamentos + parcelas de cada categoria. Vermelho = despesa acima do previsto.")
O0, OF = 6, 6 + NC - 1
corpo(ws, O0, OF, 1, 20)
for i in range(NC):
    r, cr = O0 + i, 8 + i
    ws.cell(r, 1, f'=IF({CFG}!A{cr}="","",{CFG}!A{cr})')
    ws.cell(r, 2, f'=IF(A{r}="","",{CFG}!B{cr})')
    ws.cell(r, 3, f'=IF(A{r}="","",N({CFG}!C{cr}))').number_format = MOEDA
    for j in range(12):
        col, pcol = CL(4 + j), CL(13 + j)
        ws.cell(r, 4 + j,
                f'=IF($A{r}="",0,SUMIFS({LAN}!$F${L0}:$F${LF},{LAN}!$C${L0}:$C${LF},$A{r},'
                f'{LAN}!$I${L0}:$I${LF},MONTH({col}$5),{LAN}!$J${L0}:$J${LF},{ANO_REF})'
                f'+SUMIF({PAR}!$C${P0}:$C${PF},$A{r},{PAR}!{pcol}${P0}:{pcol}${PF}))').number_format = MOEDA
    ws.cell(r, 16, f"=SUM(D{r}:O{r})").number_format = MOEDA
    ws.cell(r, 17, f'=IFERROR(AVERAGEIF(D{r}:O{r},">0"),0)').number_format = MOEDA
    ws.cell(r, 18, f'=IF(A{r}="","",C{r}*12)').number_format = MOEDA
    ws.cell(r, 19, f'=IF(A{r}="","",R{r}-P{r})').number_format = MOEDA
    ws.cell(r, 20, f'=IF(OR(A{r}="",N(R{r})=0),"",P{r}/R{r})').number_format = PCT
for j, (lab, t) in enumerate([("Total receitas", "Receita"), ("Total despesas", "Despesa"), ("Total investido", "Investimento")]):
    r = OF + 2 + j
    ws.cell(r, 1, lab).font = Font(name=F, bold=True, size=10)
    for c in [3] + list(range(4, 20)):
        col = CL(c)
        ws.cell(r, c, f'=SUMIF($B${O0}:$B${OF},"{t}",{col}{O0}:{col}{OF})')
    ws.cell(r, 20, f'=IF(N(R{r})=0,"",P{r}/R{r})')
    for c in range(1, 21):
        cell = ws.cell(r, c)
        cell.fill = fill(CLARO); cell.border = borda
        cell.number_format = PCT if c == 20 else MOEDA
        if c > 1: cell.font = Font(name=F, bold=True, size=10)
ws.conditional_formatting.add(f"D{O0}:O{OF}", FormulaRule(
    formula=[f'AND($B{O0}="Despesa",$C{O0}>0,D{O0}>$C{O0})'], font=Font(color="C00000", bold=True), fill=fill("FDE2E2")))
ws.conditional_formatting.add(f"T{O0}:T{OF}", DataBarRule(start_type="num", start_value=0, end_type="num", end_value=1, color=AMAR))
larguras(ws, {"A": 38, "B": 13, "C": 14, **{CL(4 + j): 12 for j in range(12)}, "P": 15, "Q": 14, "R": 15, "S": 17, "T": 11})
ws.freeze_panes = "D6"

# ---------------- Resumo Anual ----------------
ws = S["Resumo Anual"]
faixa(ws, "Resumo do ano", 9)
cab(ws, 5, ["Mês", "Receitas", "Despesas do dia a dia", "Parcelas", "Total de despesas", "Investido",
            "Sobra do mês", "% da renda investida", "Sobra acumulada"])
for m in range(1, 13):
    r = 5 + m
    pcol = CL(12 + m)
    sumifs = lambda t: (f'=SUMIFS({LAN}!$F${L0}:$F${LF},{LAN}!$D${L0}:$D${LF},"{t}",'
                        f'{LAN}!$I${L0}:$I${LF},{m},{LAN}!$J${L0}:$J${LF},{ANO_REF})')
    ws.cell(r, 1, f"={CFG}!G{7 + m}")
    ws.cell(r, 2, sumifs("Receita"))
    ws.cell(r, 3, sumifs("Despesa"))
    ws.cell(r, 4, f"={PAR}!{pcol}4")
    ws.cell(r, 5, f"=C{r}+D{r}")
    ws.cell(r, 6, sumifs("Investimento"))
    mov = f"(B{r}+C{r}+F{r})=0"
    ws.cell(r, 7, f'=IF({mov},"",B{r}-E{r}-F{r})')
    ws.cell(r, 8, f"=IF(B{r}>0,F{r}/B{r},0)")
    ws.cell(r, 9, f'=IF({mov},"",N(G{r}))' if m == 1 else f'=IF({mov},"",SUM($G$6:G{r}))')
corpo(ws, 6, 17, 1, 9, MOEDA)
for r in range(6, 18):
    ws.cell(r, 1).number_format = "@"
    ws.cell(r, 8).number_format = PCT
ws["A18"] = "Total do ano"
for c in range(2, 8):
    ws.cell(18, c, f"=SUM({CL(c)}6:{CL(c)}17)")
ws["H18"] = "=IF(B18>0,F18/B18,0)"
for c in range(1, 10):
    cell = ws.cell(18, c)
    cell.fill = fill(PRETO); cell.font = Font(name=F, bold=True, color=AMAR, size=10)
    cell.number_format = PCT if c == 8 else MOEDA
    cell.border = borda
ws.conditional_formatting.add("G6:G17", CellIsRule(operator="lessThan", formula=["0"], font=Font(color="C00000", bold=True)))
for r, (lab, f, fmt) in enumerate([
        ("Média mensal de despesas (meses já lançados)", '=IFERROR(AVERAGEIF(C6:C17,">0",E6:E17),0)', MOEDA),
        ("Reserva de emergência ideal", f"=B20*{CFG}!$B$5", MOEDA),
        ("Saldo que ainda falta pagar em parcelas", f"={PAR}!K4", MOEDA)], start=20):
    ws.cell(r, 1, lab).font = Font(name=F, bold=True, size=10)
    c = ws.cell(r, 2, f); c.number_format = fmt
    c.font = Font(name=F, bold=True, size=11); c.fill = fill(CLARO); c.border = borda
ws["C21"] = f'="= média de despesas x "&{CFG}!$B$5&" meses (aba Configurações)"'
ws["C21"].font = Font(name=F, size=9, italic=True, color=CINZA)
larguras(ws, {"A": 16, "B": 15, "C": 16, "D": 14, "E": 16, "F": 14, "G": 15, "H": 13, "I": 16})
ws.freeze_panes = "B6"


def grafico_mensal(ws_dest, ancora):
    ch = BarChart(); ch.type = "col"; ch.grouping = "clustered"
    ch.title = "Receitas x despesas x investido por mês"
    rs = S["Resumo Anual"]
    for col in (2, 5, 6):
        ch.add_data(Reference(rs, min_col=col, min_row=5, max_row=17), titles_from_data=True)
    ch.set_categories(Reference(rs, min_col=1, min_row=6, max_row=17))
    for s, cor in zip(ch.series, ["2E7D32", PRETO, AMAR]):
        s.graphicalProperties.solidFill = cor
        s.graphicalProperties.line.solidFill = cor
    ch.y_axis.numFmt = 'R$ #,##0'
    ch.y_axis.majorGridlines = None
    ch.roundedCorners = False
    ch.legend.position = "b"; ch.legend.overlay = False
    ch.title.overlay = False
    ch.x_axis.delete = False; ch.y_axis.delete = False
    ch.width, ch.height = 22, 9
    ws_dest.add_chart(ch, ancora)


grafico_mensal(ws, "A24")

# ---------------- Pagamentos ----------------
ws = S["Pagamentos"]
faixa(ws, "Gastos por forma de pagamento (faturas de cartão)", 14)
cab(ws, 5, ["Forma de pagamento"] + [None] * 12 + ["Total no ano"])
for i in range(12):
    ws.cell(5, 2 + i, f"=DATE({ANO_REF},{i + 1},1)").number_format = "mmm/yy"
nota(ws, "A4", "Soma tudo que saiu por cada forma de pagamento no mês. Nos cartões, inclui compras à vista + parcelas que caem no mês.")
G0, GF = 6, 6 + NF - 1
corpo(ws, G0, GF, 1, 14, MOEDA)
for i in range(NF):
    r, cr = G0 + i, 8 + i
    ws.cell(r, 1, f'=IF({CFG}!E{cr}="","",{CFG}!E{cr})').number_format = "@"
    for j in range(12):
        col, pcol = CL(2 + j), CL(13 + j)
        ws.cell(r, 2 + j,
                f'=IF($A{r}="",0,SUMIFS({LAN}!$F${L0}:$F${LF},{LAN}!$E${L0}:$E${LF},$A{r},{LAN}!$D${L0}:$D${LF},"<>Receita",'
                f'{LAN}!$I${L0}:$I${LF},MONTH({col}$5),{LAN}!$J${L0}:$J${LF},{ANO_REF})'
                f'+SUMIF({PAR}!$B${P0}:$B${PF},$A{r},{PAR}!{pcol}${P0}:{pcol}${PF}))')
    ws.cell(r, 14, f"=SUM(B{r}:M{r})")
r = GF + 1
ws.cell(r, 1, "Total")
for c in range(2, 15):
    ws.cell(r, c, f"=SUM({CL(c)}{G0}:{CL(c)}{GF})")
for c in range(1, 15):
    cell = ws.cell(r, c)
    cell.fill = fill(PRETO); cell.font = Font(name=F, bold=True, color=AMAR, size=10); cell.number_format = MOEDA
larguras(ws, {"A": 26, **{CL(2 + j): 12 for j in range(12)}, "N": 15})
ws.freeze_panes = "B6"

# ---------------- Metas ----------------
ws = S["Metas"]
faixa(ws, "Metas e objetivos", 8)
cab(ws, 5, ["Meta", "Valor alvo (R$)", "Já guardado (R$)", "Data alvo", "Falta (R$)", "Meses até a data",
            "Guardar por mês (R$)", "% concluído"])
nota(ws, "A4", "Preencha A até D. A planilha mostra quanto guardar por mês para chegar lá.")
corpo(ws, 6, 20, 1, 8)
metas = [("Reserva de emergência", f"={RES}!B21", 9000 if EXEMPLO else None, dt.date(ANO, 12, 31))]
if EXEMPLO:
    metas += [("Viagem de fim de ano", 12000, 3500, dt.date(ANO, 11, 30)),
              ("Entrada do apartamento", 80000, 22000, dt.date(2029, 12, 31))]
for i, (a, b, c, d_) in enumerate(metas):
    r = 6 + i
    ws.cell(r, 1, a); ws.cell(r, 2, b); ws.cell(r, 3, c); ws.cell(r, 4, d_)
for r in range(6, 21):
    ws.cell(r, 2).number_format = MOEDA; ws.cell(r, 3).number_format = MOEDA
    ws.cell(r, 4).number_format = DATA
    ws.cell(r, 5, f'=IF(B{r}="","",MAX(0,B{r}-N(C{r})))').number_format = MOEDA
    ws.cell(r, 6, f'=IF(D{r}="","",MAX(1,(YEAR(D{r})-YEAR(TODAY()))*12+MONTH(D{r})-MONTH(TODAY())))').number_format = "0"
    ws.cell(r, 7, f'=IF(OR(E{r}="",F{r}=""),"",E{r}/F{r})').number_format = MOEDA
    ws.cell(r, 8, f'=IF(N(B{r})=0,"",MIN(1,N(C{r})/B{r}))').number_format = "0%"
    for c in range(1, 5):
        ws.cell(r, c).font = Font(name=F, size=10, color="0000FF")
    for c in range(5, 9):
        ws.cell(r, c).fill = fill("F2F2F2")
ws["B6"].font = Font(name=F, size=10, color="008000")
ws["B6"].comment = Comment("Vem da aba Resumo Anual (média de despesas x meses de reserva). Pode digitar outro valor por cima.", "Assessoria")
ws.conditional_formatting.add("H6:H20", DataBarRule(start_type="num", start_value=0, end_type="num", end_value=1, color=AMAR))
larguras(ws, {"A": 32, "B": 16, "C": 16, "D": 13, "E": 15, "F": 12, "G": 18, "H": 14})

# ---------------- Painel ----------------
ws = S["Painel"]
faixa(ws, "Painel financeiro", 16)
larguras(ws, {"A": 36, **{CL(c): 15 for c in range(2, 11)}, "K": 4, **{CL(c): 11 for c in range(12, 17)}})
ws["A5"] = "Mês de referência  ▸"
ws["A5"].font = Font(name=F, bold=True, size=11)
ws["A5"].alignment = Alignment(horizontal="right")
ws["B5"] = "Março" if EXEMPLO else "Janeiro"
ws.merge_cells("B5:C5")
ws["B5"].font = Font(name=F, bold=True, size=12, color=PRETO)
ws["B5"].fill = fill(AMAR)
ws["B5"].alignment = Alignment(horizontal="center")
ws["B5"].comment = Comment("Escolha o mês na lista. Todo o painel muda junto.", "Assessoria")
dv_lista(ws, f"={MES_RNG}", "B5")
ws["E5"] = f"=IFERROR(MATCH(B5,{MES_RNG},0),1)"
ws["E5"].font = Font(name=F, color="FFFFFF", size=8)
MREF = "$E$5"
ws.row_dimensions[5].height = 22


def kpi(row, col, rotulo, formula, fmt=MOEDA):
    c1, c2 = CL(col), CL(col + 1)
    ws.merge_cells(f"{c1}{row}:{c2}{row}")
    ws.merge_cells(f"{c1}{row + 1}:{c2}{row + 1}")
    for r in (row, row + 1):
        for c in (col, col + 1):
            ws.cell(r, c).fill = fill(PRETO)
    ws.cell(row, col, rotulo).font = Font(name=F, size=9, bold=True, color=AMAR)
    ws.cell(row, col).alignment = Alignment(horizontal="center", vertical="bottom")
    v = ws.cell(row + 1, col, formula)
    v.font = Font(name=F, size=16, bold=True, color="FFFFFF")
    v.number_format = fmt
    v.alignment = Alignment(horizontal="center", vertical="center")
    ws.row_dimensions[row].height = 20
    ws.row_dimensions[row + 1].height = 34


ix = lambda col: f"INDEX({RES}!${col}$6:${col}$17,{MREF})"
# A coluna A é larga; cards começam em B
kpi(7, 2, "RECEITAS DO MÊS", f"={ix('B')}")
kpi(7, 4, "DESPESAS DO MÊS", f"={ix('E')}")
kpi(7, 6, "INVESTIDO NO MÊS", f"={ix('F')}")
kpi(7, 8, "SOBRA DO MÊS", f"={ix('G')}")
kpi(10, 2, "% DA RENDA INVESTIDA", f"={ix('H')}", PCT)
kpi(10, 4, "PARCELAS NO MÊS", f"={ix('D')}")
kpi(10, 6, "AINDA FALTA PAGAR EM PARCELAS", f"={PAR}!$K$4")
kpi(10, 8, "RESERVA DE EMERGÊNCIA IDEAL", f"={RES}!$B$21")
for r, (lab, f) in enumerate([("Receitas no ano", f"={RES}!B18"), ("Despesas no ano", f"={RES}!E18"),
                              ("Investido no ano", f"={RES}!F18"), ("Sobra acumulada até o mês", f"={ix('I')}")], start=7):
    pass
ws["A7"] = "Visão do mês"; ws["A7"].font = Font(name=F, bold=True, size=12)
ws["A8"] = '="Fechamento de "&B5&" de "&' + ANO_REF
ws["A8"].font = Font(name=F, size=10, color=CINZA)
ws["A10"] = "Compromissos"; ws["A10"].font = Font(name=F, bold=True, size=12)
ws["A11"] = "Sobra acumulada até o mês"
ws["A11"].font = Font(name=F, size=10, color=CINZA)
ws["A12"] = f'=IF({ix("I")}="","",{ix("I")})'
ws["A12"].font = Font(name=F, size=14, bold=True)
ws["A12"].number_format = MOEDA
ws["A12"].alignment = Alignment(horizontal="left")
# tabela categorias
ws["A13"] = "Categorias no mês"
ws["A13"].font = Font(name=F, bold=True, size=12)
cab(ws, 14, ["Categoria", "Tipo", "Previsto", "Realizado", "Diferença", "% do previsto"])
T0, TF = 15, 15 + NC - 1
corpo(ws, T0, TF, 1, 6)
for i in range(NC):
    r, orr = T0 + i, O0 + i
    ws.cell(r, 1, f"={ORC}!A{orr}")
    ws.cell(r, 2, f"={ORC}!B{orr}")
    ws.cell(r, 3, f'=IF(A{r}="","",{ORC}!C{orr})').number_format = MOEDA
    ws.cell(r, 4, f'=IF(A{r}="","",INDEX({ORC}!$D{orr}:$O{orr},{MREF}))').number_format = MOEDA
    ws.cell(r, 5, f'=IF(A{r}="","",C{r}-D{r})').number_format = MOEDA
    ws.cell(r, 6, f'=IF(OR(A{r}="",N(C{r})=0),"",D{r}/C{r})').number_format = PCT
ws.conditional_formatting.add(f"F{T0}:F{TF}", DataBarRule(start_type="num", start_value=0, end_type="num", end_value=1, color=AMAR))
ws.conditional_formatting.add(f"D{T0}:D{TF}", FormulaRule(
    formula=[f'AND($B{T0}="Despesa",N($C{T0})>0,$D{T0}>$C{T0})'], font=Font(color="C00000", bold=True), fill=fill("FDE2E2")))
nota(ws, f"A{TF + 1}", "Vermelho = despesa acima do previsto. Previstos se ajustam na aba Configurações.")

ch = BarChart(); ch.type = "bar"; ch.grouping = "clustered"
ch.title = "Despesas por categoria no mês  previsto x realizado"
ch.add_data(Reference(ws, min_col=3, max_col=4, min_row=14, max_row=TF), titles_from_data=True)
ch.set_categories(Reference(ws, min_col=1, min_row=T0, max_row=TF))
for s, cor in zip(ch.series, ["BFBFBF", AMAR]):
    s.graphicalProperties.solidFill = cor; s.graphicalProperties.line.solidFill = cor
ch.x_axis.scaling.orientation = "maxMin"
ch.y_axis.numFmt = 'R$ #,##0'; ch.y_axis.majorGridlines = None
ch.roundedCorners = False; ch.legend.position = "b"; ch.legend.overlay = False; ch.title.overlay = False
ch.x_axis.delete = False; ch.y_axis.delete = False
ch.width, ch.height = 20, 16
ws.add_chart(ch, "H13")
grafico_mensal(ws, "H47")
ws.freeze_panes = "A6"

# ---------------- Como usar ----------------
ws = S["Como usar"]
faixa(ws, "Controle Financeiro Pessoal", 8, sub=False)
ws["A3"] = "Planilha de controle de gastos, parcelamentos, orçamento e metas"
ws["A3"].font = Font(name=F, size=10, color="D0D0D0")
ws["A3"].alignment = Alignment(vertical="top", indent=1)
passos = [
    ("COMEÇANDO", None),
    ("1. Configurações", "Coloque seu nome, o ano e, se quiser, ajuste as categorias, as formas de pagamento (nomes dos seus cartões) e quanto pretende gastar por mês em cada categoria."),
    ("2. Lançamentos", "Anote cada entrada e saída do dia a dia com data, descrição, categoria, forma de pagamento e valor. O valor é sempre positivo; se é receita, despesa ou investimento vem da categoria."),
    ("3. Parcelamentos", "Compras parceladas entram aqui, uma linha por compra. Informe o total, o número de parcelas e o mês da 1ª fatura. A planilha distribui as parcelas nos meses e mostra quanto ainda falta pagar."),
    ("4. Metas", "Cadastre seus objetivos (reserva, viagem, imóvel) com valor e data. A planilha calcula quanto guardar por mês."),
    ("ACOMPANHANDO", None),
    ("Painel", "Escolha o mês no campo amarelo e veja receitas, despesas, quanto investiu, a sobra e como cada categoria ficou em relação ao previsto."),
    ("Orçamento", "Previsto x realizado de cada categoria em todos os meses. Despesa acima do previsto aparece em vermelho."),
    ("Resumo Anual", "Mês a mês, quanto entrou, quanto saiu, quanto foi investido e a sobra acumulada. Também calcula a reserva de emergência ideal."),
    ("Pagamentos", "Quanto saiu por cada forma de pagamento no mês. Bom para conferir a fatura de cada cartão."),
    ("CORES", None),
    ("Texto azul", "Campos para você preencher."),
    ("Fundo cinza", "Cálculos automáticos. Não precisa mexer."),
    ("Fundo amarelo claro", "Parâmetros e totais importantes."),
    ("DICAS", None),
    ("", "Use sempre a lista (setinha) para escolher categoria e forma de pagamento, assim os totais batem."),
    ("", "Aportes e previdência são lançados com categoria de Investimento. Eles não contam como gasto, mas saem da sobra do mês."),
    ("", "Compras à vista no cartão entram em Lançamentos no mês da compra. Parceladas, sempre em Parcelamentos."),
    ("", "Para começar um ano novo, salve uma cópia, apague os lançamentos e troque o ano em Configurações."),
]
r = 5
ROWS = {}
for titulo, txt in passos:
    ROWS[titulo] = r
    if txt is None:
        r += 1
        c = ws.cell(r, 1, titulo); c.font = Font(name=F, bold=True, size=11, color=PRETO)
        for cc in (1, 2):
            ws.cell(r, cc).fill = fill(AMAR)
    else:
        ws.cell(r, 1, titulo).font = Font(name=F, bold=True, size=10)
        c = ws.cell(r, 2, txt); c.font = Font(name=F, size=10)
        c.alignment = Alignment(wrap_text=True, vertical="top")
        ws.cell(r, 1).alignment = Alignment(vertical="top")
        ws.row_dimensions[r].height = 30 if len(txt) > 95 else 16
    r += 1
ws.cell(ROWS["Texto azul"], 1).font = Font(name=F, bold=True, size=10, color="0000FF")
ws.cell(ROWS["Fundo cinza"], 1).fill = fill("F2F2F2"); ws.cell(ROWS["Fundo amarelo claro"], 1).fill = fill(CLARO)
larguras(ws, {"A": 24, "B": 110})

# impressão
for w in wb.worksheets:
    w.page_setup.orientation = "landscape"
    w.page_setup.fitToWidth = 1
    w.page_setup.fitToHeight = 0
    w.sheet_properties.pageSetUpPr.fitToPage = True
    w.sheet_properties.tabColor = AMAR if w.title in ("Painel", "Lançamentos", "Parcelamentos") else PRETO
wb.active = 1
wb.save(OUT)
print("ok", OUT)
