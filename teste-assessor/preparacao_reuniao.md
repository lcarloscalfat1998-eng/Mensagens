# Preparação de reunião · Cliente moderado, 55 anos

Base: `carteira.csv` (R$ 10,0 mi na XP). Data-base 09/12/2026.
Planilha com os números e a proposta: `proposta_antes_depois.xlsx`.

> **Premissas preenchidas em 09/12/2026:** CDI 13,65% a.a. e IPCA 5,32% (Focus 2027). **Ainda faltam:** a taxa de mercado e a duration da debênture Eletrobras 2032, e as taxas do dia para LCA/LCI e NTN-B longa. Esses campos estão marcados como [PREENCHER] na aba Premissas. A planilha recalcula sozinha quando forem preenchidos. Não usei nenhuma taxa de memória.

---

## 1. Perfil e patrimônio

- Moderado, 55 anos. Quer preservar o patrimônio e ter renda daqui a uns 10 anos (por volta de 2036).
- R$ 10,0 mi na XP. **Não sabemos** se há patrimônio fora da XP, imóveis, empresa ou previdência. Isso muda a leitura de concentração e de liquidez.
- O horizonte longo e o objetivo de renda pedem proteção contra a inflação (IPCA+) e risco de crédito baixo e pulverizado.

## 2. Diagnóstico da carteira atual

| Ativo | Emissor | Valor | % | Leitura |
|---|---|---:|---:|---|
| CDB 120% CDI 03/2027 | Banco Master | 1,80 mi | 18% | **Emissor em liquidação extrajudicial** |
| LCA 92% CDI 12/2026 | Banco do Brasil | 2,50 mi | 25% | Vence este mês |
| Debênture incentivada IPCA+ 6,8% 2032 | Eletrobras | 3,00 mi | 30% | Concentração em um só emissor |
| Tesouro IPCA+ 6,5% 2035 | Tesouro | 1,50 mi | 15% | Prazo bom para o objetivo |
| Fundo Multimercado | Gestora X | 1,20 mi | 12% | Sem dados |

Por bloco: crédito (bancário e corporativo) 73%, soberano 15%, multimercado 12%. Indexado ao IPCA 45%, ao CDI 43%. **Liquidez imediata sem risco de marcação, zero.**

## 3. Pontos de atenção (em ordem de gravidade)

**1. Banco Master. Não é uma troca, é uma recuperação.**
- *Fato:* o Banco Central decretou a liquidação extrajudicial do Banco Master em 18/11/2025. O FGC começou a pagar os credores em jan/2026. A cobertura é de R$ 250 mil por CPF por conglomerado.
- Dos R$ 1,8 mi, R$ 250 mil voltam pelo FGC. **R$ 1,55 mi (15,5% da carteira) viram crédito na massa liquidanda**, com recuperação incerta, lenta e sem garantia.
- O que checar antes da reunião: o cliente já se cadastrou no app do FGC e recebeu? Em que conta caiu? O crédito excedente foi habilitado na liquidação?
- *Efeito colateral:* o pagamento do FGC consome o **teto global de R$ 1 mi a cada 4 anos**. Se ele recebeu R$ 250 mil em 2026, sobram R$ 750 mil de cobertura até ~2030. Isso pesa na escolha dos próximos CDBs e LCAs.
- *Opinião:* a posição não deveria estar com 120% do CDI marcado na curva. Para o planejamento, o certo é tratar R$ 1,55 mi como valor a recuperar, não como patrimônio. Esse é o assunto mais sensível da reunião. Vale também entender como essa posição chegou a 18% da carteira de um moderado.

**2. Concentração em crédito, 73% da carteira.**
- Eletrobras sozinha tem 30%. É grande demais em um único emissor privado para um perfil moderado, ainda mais depois do episódio do Master.
- A debênture paga IPCA+ 6,8% contra IPCA+ 6,5% do Tesouro 2035. O spread nominal é de só 0,3 p.p. A isenção de IR ajuda (*confirmar vigência*), mas o prêmio pelo risco de um emissor único parece estreito. *Opinião, a validar com a curva atual de NTN-B e o spread de mercado da emissão.*

**3. LCA BB de R$ 2,5 mi vencendo agora.** É a melhor janela para reorganizar sem custo nenhum (ver item 4).
- Está R$ 2,25 mi acima do FGC, mas o risco do BB é baixo. O ponto aqui é o reinvestimento, não o emissor.

**4. Liquidez.** Não há reserva imediata. Os R$ 1,55 mi do Master estão travados, a debênture e o Tesouro têm marcação e o multimercado tem cotização [PREENCHER].

**5. Multimercado sem informação.** Pedir lâmina, histórico contra o CDI, taxa de administração e performance, cotização e ganho acumulado (para saber o IR na saída).

## 4. Oportunidades e proposta

A lógica é reorganizar **usando o dinheiro que já está saindo** (LCA vencendo + FGC), sem forçar vendas.

| Sai | Entra | Por quê |
|---|---|---|
| LCA BB 2,5 mi (vencimento) + FGC 0,25 mi | NTN-B longa 1,0 mi · LCA/LCI de 2 bancos grandes 1,25 mi · Reserva D+0 0,5 mi | Soberano de 15% para 30%, liquidez de 0 para 5%, isenção mantida |
| Debênture Eletrobras 1,0 mi (**só se a taxa de mercado ≤ 6,8%**) | Fundo de infraestrutura incentivado 1,0 mi | Mantém a isenção e o IPCA, mas troca 1 emissor por dezenas |
| Tesouro IPCA+ 2035 | Fica | Vence perto da fase de renda |
| Multimercado | Fica por ora | Decidir depois de analisar |

**Antes x depois:** soberano 15% → 30% · maior emissor privado 30% → 20% · liquidez imediata 0% → 5% · IPCA 45% → 55%. O crédito corporativo continua em 30%, mas pulverizado.

**Custo da troca**
- LCA e FGC: zero.
- Debênture: sem IR para PF (*confirmar Lei 12.431*). O custo é a marcação mais o spread da mesa. Aproximação: −valor × duration × (taxa de mercado − 6,8%). Exemplo **ilustrativo**, não um dado: com duration de 4,5 e mercado a 7,0%, a venda de R$ 1 mi custa cerca de R$ 9 mil, mais o spread. **Se a taxa de mercado estiver acima de 6,8%, não vender.** Nesse caso, manter os 3 mi e só não aportar mais. A proposta ainda melhora bastante sem essa perna.
- O que o cliente abre mão: um pouco de taxa na troca de 1 emissor por um fundo (taxa de adm) e o ganho de marcação se os juros caírem com a posição concentrada.

**Contrapontos**
- Aumentar NTN-B longa aumenta a volatilidade de marcação. Para quem leva até o vencimento, isso importa pouco, mas o cliente precisa saber que o saldo vai oscilar.
- A isenção de LCA/LCI e o prazo mínimo mudaram em 2024, e houve propostas de tributação em 2025. *Confirmar a regra vigente antes de apresentar.*
- Se houver muito patrimônio fora (imóveis, empresa), a leitura de risco pode ser outra.

## 5. Perguntas estratégicas

1. Você já recebeu o valor do FGC do Master? Chegou a habilitar o restante na liquidação?
2. Tem investimentos ou aplicações em outros bancos? (concentração real e uso do teto do FGC)
3. Quando pensa em começar a viver de renda, quanto por mês faria sentido? (define o tamanho e o formato da carteira de renda)
4. Existe algum gasto grande previsto nos próximos 2 ou 3 anos? (liquidez)
5. Tem empresa, imóveis para vender, herança ou previdência? (eventos de liquidez)
6. Já pensou em como organizar a sucessão para cônjuge e filhos?

## 6. Oportunidades comerciais

- **Previdência (VGBL/PGBL)** para a fase de renda e para a sucessão (fora do inventário, *confirmar regras de ITCMD do estado*).
- **Patrimônio fora da XP**: depois do Master, é natural que ele queira consolidar com quem olhou o risco de perto. Fazer isso sem soar como oportunismo.
- **Família**: cônjuge e filhos, que costumam ter a mesma exposição ao Master.
- **Seguro de vida / sucessório**, se houver dependentes.

## 7. Roteiro da reunião

**Abertura.** Começar pelo Master, antes de qualquer proposta. Mostrar que você acompanhou, explicar onde está o FGC e o que é o crédito restante, com transparência e sem prometer recuperação.

**Mensagens-chave**
1. "Seu objetivo é preservar e ter renda daqui a 10 anos. Hoje a carteira depende demais de crédito privado para isso."
2. "A LCA que vence agora dá a chance de reorganizar sem vender nada com perda."
3. "A proposta dobra a parte em Tesouro, cria uma reserva e tira o peso de um único emissor."

**Pedido.** Aprovação para alocar o vencimento da LCA e o recurso do FGC conforme a proposta, e uma segunda conversa em 30 dias para o multimercado e o planejamento de renda.

---

## Mensagem para marcar a reunião (WhatsApp)

> Bom dia! Tudo bem?
>
> Sua LCA do Banco do Brasil vence agora em dezembro e quero aproveitar para olharmos a carteira com calma, inclusive a parte do Master.
>
> Preparei uma proposta para deixar tudo mais alinhado com o seu objetivo de renda lá na frente.
>
> Consegue uma conversa de 40 minutos por vídeo essa semana? Me diz o melhor horário 🙂

---

**Fontes:** situação do Banco Master e FGC em [B3 Bora Investir](https://borainvestir.b3.com.br/tipos-de-investimentos/renda-fixa/o-que-acontece-com-quem-tem-cdb-do-banco-master-apos-liquidacao-como-entrar-na-fila-do-fgc/), [Agência Brasil](https://agenciabrasil.ebc.com.br/economia/noticia/2025-11/saiba-como-resgatar-dinheiro-investido-no-banco-master) e [Jovem Pan](https://jovempan.com.br/noticias/economia/fgc-inicia-processo-de-pagamentos-de-cdbs-do-master.html). Limites do FGC em [FGC](https://fgc.org.br/en/sobre-garantia-fgc) e [BCB](https://bcb.gov.br/en/financialstability/FGC_and_FGCoop). As notícias encontradas sobre o Master vão até jan/2026. O status atual do processo precisa ser confirmado no app do FGC.
