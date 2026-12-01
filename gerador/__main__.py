"""Gera mensagens prontas no seu tom.

  python3 -m gerador                          lista os modelos
  python3 -m gerador volta-ferias             todas as variantes, sem nome (lista de transmissão)
  python3 -m gerador volta-ferias --nome Ana --variante media
  python3 -m gerador volta-ferias --canal email
"""
from __future__ import annotations

import argparse
import datetime as dt
import random
from pathlib import Path

import yaml

PASTA = Path(__file__).resolve().parent


def _periodo(agora: dt.datetime) -> str:
    h = agora.hour
    return "Bom dia" if 5 <= h < 12 else "Boa tarde" if h < 18 else "Boa noite"


def gerar(modelo: str, variante: str, nome: str | None = None, canal: str = "whatsapp",
          agora: dt.datetime | None = None, seed: int | None = None) -> str:
    tom = yaml.safe_load((PASTA / "tom.yaml").read_text(encoding="utf-8"))
    mod = yaml.safe_load((PASTA / "modelos" / f"{modelo}.yaml").read_text(encoding="utf-8"))
    periodo = _periodo(agora or dt.datetime.now())
    saud = (tom["saudacao_com_nome"] if nome else tom["saudacao_sem_nome"]).format(periodo=periodo, nome=nome)
    corpo = mod["variantes"][variante].format(saudacao=saud, nome=nome or "", periodo=periodo).strip()
    fecho = random.Random(seed).choice(tom["fechamentos"])
    if canal == "whatsapp" and tom.get("emoji"):
        fecho += " 🙂"
    if canal == "email":
        corpo = corpo.replace("Tudo bem?\n", "Tudo bem?\n\n", 1)
        fecho = fecho.replace("me chamar por aqui", "me responder por aqui")
    texto = f"{corpo}\n\n{fecho}"
    if canal == "email":
        if tom.get("assinatura"):
            texto += f"\n\nAbraço,\n{tom['assinatura']}"
        else:
            texto += "\n\nAbraço,"
    return texto


def main():
    ap = argparse.ArgumentParser(prog="gerador", description="Mensagens prontas no seu tom")
    ap.add_argument("modelo", nargs="?")
    ap.add_argument("--nome", help="nome do cliente (sem nome = lista de transmissão)")
    ap.add_argument("--variante", help="curta, media ou completa (padrão: todas)")
    ap.add_argument("--canal", choices=["whatsapp", "email"], default="whatsapp")
    a = ap.parse_args()

    if not a.modelo:
        for f in sorted((PASTA / "modelos").glob("*.yaml")):
            m = yaml.safe_load(f.read_text(encoding="utf-8"))
            print(f"{f.stem:20} {m['titulo']}: {m['descricao']}")
        return
    mod = yaml.safe_load((PASTA / "modelos" / f"{a.modelo}.yaml").read_text(encoding="utf-8"))
    for v in [a.variante] if a.variante else list(mod["variantes"]):
        print(f"── {v.upper()} " + "─" * 40)
        print(gerar(a.modelo, v, a.nome, a.canal))
        print()


if __name__ == "__main__":
    main()
