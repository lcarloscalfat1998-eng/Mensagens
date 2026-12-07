"""Gera mensagens prontas no seu tom.

  python3 -m gerador                          lista os modelos
  python3 -m gerador volta-ferias             todas as variantes, sem nome (lista de transmissão)
  python3 -m gerador volta-ferias --nome Ana --variante media
  python3 -m gerador resgate-reserva --dia 3 --fundo "XP Referenciado"
  python3 -m gerador resgate-saldo-negativo --periodo "Boa noite"   (força a saudação)
"""
from __future__ import annotations

import argparse
import datetime as dt
import random
from pathlib import Path

import yaml
from zoneinfo import ZoneInfo

PASTA = Path(__file__).resolve().parent


def _periodo(agora: dt.datetime) -> str:
    h = agora.hour
    return "Bom dia" if 5 <= h < 12 else "Boa tarde" if h < 18 else "Boa noite"


def gerar(modelo: str, variante: str, nome: str | None = None,
          agora: dt.datetime | None = None, seed: int | None = None, campos: dict | None = None) -> str:
    tom = yaml.safe_load((PASTA / "tom.yaml").read_text(encoding="utf-8"))
    mod = yaml.safe_load((PASTA / "modelos" / f"{modelo}.yaml").read_text(encoding="utf-8"))
    periodo = (campos or {}).get("periodo") or _periodo(agora or dt.datetime.now(ZoneInfo("America/Sao_Paulo")))
    if (campos or {}).get("periodo"):
        saud = f"{periodo}, {nome}! Tudo bem?" if nome else f"{periodo}! Tudo bem?"
    else:
        saud = (tom["saudacao_com_nome"] if nome else tom["saudacao_sem_nome"]).format(periodo=periodo, nome=nome)
    valores = {**(mod.get("campos") or {}), **{k: v for k, v in (campos or {}).items() if v is not None and k != "periodo"}}
    if valores.get("fundo") and not valores["fundo"].startswith(" "):
        valores["fundo"] = " " + valores["fundo"]   # "do fundo" ou "do fundo XP Referenciado"
    corpo = mod["variantes"][variante].format(saudacao=saud, nome=nome or "", periodo=periodo, **valores).strip()
    fecho = random.Random(seed).choice(tom["fechamentos"])
    if tom.get("emoji"):
        fecho += " 🙂"
    # WhatsApp: uma linha em branco entre cada parágrafo.
    paragrafos = [l.strip() for l in corpo.splitlines() if l.strip()] + [fecho]
    if tom.get("assinatura"):
        paragrafos.append(tom["assinatura"])
    texto = "\n\n".join(paragrafos)
    if ":" in texto or "—" in texto:   # estilo do assessor: sem dois-pontos nem travessão
        print(f"ATENÇÃO: o modelo {modelo}/{variante} tem dois-pontos ou travessão no texto.")
    return texto


def main():
    ap = argparse.ArgumentParser(prog="gerador", description="Mensagens prontas no seu tom")
    ap.add_argument("modelo", nargs="?")
    ap.add_argument("--nome", help="nome do cliente (sem nome = lista de transmissão)")
    ap.add_argument("--variante", help="curta, media ou completa (padrão: todas)")
    a, extras = ap.parse_known_args()
    campos = {}
    for i, tok in enumerate(extras):   # campos do modelo: --dia 3 --fundo "XP Referenciado"
        if tok.startswith("--"):
            campos[tok[2:]] = extras[i + 1] if i + 1 < len(extras) else ""

    if not a.modelo:
        for f in sorted((PASTA / "modelos").glob("*.yaml")):
            m = yaml.safe_load(f.read_text(encoding="utf-8"))
            print(f"{f.stem:20} {m['titulo']}: {m['descricao']}")
        return
    mod = yaml.safe_load((PASTA / "modelos" / f"{a.modelo}.yaml").read_text(encoding="utf-8"))
    for v in [a.variante] if a.variante else list(mod["variantes"]):
        print(f"── {v.upper()} " + "─" * 40)
        print(gerar(a.modelo, v, a.nome, campos=campos))
        print()


if __name__ == "__main__":
    main()
