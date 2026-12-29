---
title: "Price Escalation Clause in Construction: 10CC Formula and Example"
seo_title: "Price Escalation Bill in Construction: 10CC Formula"
description: "How price variation (escalation) clauses work in Indian construction contracts: the CPWD 10CC formula, indices, exclusions, recovery, and a worked example."
slug: price-escalation-clause-construction
date: 2026-12-09
author: "CCorex team"
author_role: "Construction finance and project controls specialists"
keywords: [price escalation clause in construction, clause 10cc cpwd, 10cc escalation formula, price variation clause, escalation calculation construction, price adjustment formula construction india, escalation bill construction, wpi cpi escalation construction]
related: /in/products/deeppms
tool: price-escalation-calculator
download:
  file: /downloads/price-escalation-bill-format.xlsx
  title: "Price escalation bill format with index log (Excel)"
faq:
  - q: "What is a price escalation clause in construction?"
    a: "It is a contract clause that adjusts the amount paid to the contractor when the prices of materials, labour or fuel change after the base date. It uses published indices and a formula in the contract, and works both ways: the contractor is paid more when prices rise and the client recovers when they fall."
  - q: "What is clause 10CC in CPWD contracts?"
    a: "Clause 10CC is the price variation clause in CPWD contracts. It works out the variation for each component from the value of work done, the share of that component and the change in its index. CPWD revised the formula in 2023 through Technical Instruction No. 138, so use the version in your own contract."
  - q: "What is the 10CC formula?"
    a: "For each component, V = W × X% × (Li − Lo) ÷ Lo, where W is the value of work done in the period (after exclusions and taking the variable share, such as 85%), X% is the component's share, Lo is the base index and Li is the average index for the period."
  - q: "Why is only 85% of the work value used?"
    a: "Where a contract keeps 15% of the value for the contractor's profit and overheads, that part is treated as not varying with prices, so only the remaining 85% is used in the formula. Your contract sets the actual share."
  - q: "Can escalation be negative?"
    a: "Yes. If an index falls below its base value, the formula gives a negative amount and the client recovers it from the contractor. Track falling indices as carefully as rising ones."
draft: false
---

A price escalation clause, also called a price variation or price adjustment clause, changes the amount a contractor is paid when the cost of materials, labour or fuel moves after the contract's base date. On long Indian contracts, escalation can be worth lakhs or crores. Yet many contractors claim it late, claim it wrongly, or do not claim it at all.

This guide explains how a 10CC-type clause works, what goes into the formula, which work is excluded, how negative escalation is recovered, and why you should claim every quarter. To calculate your own figures, use our free [price escalation calculator](/in/tools/price-escalation-calculator).

## What a price variation clause does

A fixed-rate contract puts the risk of price rises on the contractor. On a short job that is manageable. On a two- or three-year job, a rise in fuel, labour or material prices can wipe out the margin. A price variation clause shares that risk by linking part of the payment to published price indices.

It works both ways. When indices rise above the base, the contractor is paid more. When they fall below the base, the client recovers the difference.

## CPWD clause 10CC

In CPWD contracts, the price variation clause is clause 10CC. Many state PWDs, PSUs and private clients use similar clauses. CPWD revised its 10CC formula in 2023 (Technical Instruction No. 138, dated 25 October 2023). The component percentages are given in Schedule F for item-rate contracts and Schedule Z for EPC contracts.

Because the wording, components and percentages differ between contracts and between versions, **always use the formula, indices and percentages in your own contract.** This guide explains the logic, not any one contract's figures.

## The formula

For each component, such as materials, labour or fuel:

**V = W × X% × (Li − Lo) ÷ Lo**

| Symbol | Meaning |
|---|---|
| V | Price variation for that component in the period |
| W | Value of work done in the period, after exclusions, multiplied by the variable share |
| X% | That component's share, from the contract schedule |
| Lo | Base index, usually for the base month |
| Li | Average index for the period, usually the quarter |

The total escalation for the period is the sum of V for all components.

### The variable share: why 85%

Not all of the contract value moves with prices. Where the contract keeps 15% of the value for profit and overheads, only 85% of the work done is treated as variable. So:

**W = (value of work done − exclusions) × 85%**

Your contract may use a different share.

### Base month and indices

- **Base month.** Usually linked to the last date for receiving tenders. The index for that month is Lo. Check the exact definition in your contract.
- **Materials.** Usually the Wholesale Price Index (WPI), all commodities or a specified group.
- **Labour.** Usually a Consumer Price Index, typically the series for industrial workers for the relevant centre.
- **Fuel (POL).** Usually a WPI fuel series or a specified fuel price.

Li is normally the average of the monthly indices for the quarter in which the work was done. Use the final published index, not a provisional figure that may be revised.

### What is usually excluded

The value of work done is reduced before the formula is applied. Typical exclusions include:

- Material issued by the client, such as free-issue cement or steel
- Materials or items covered by a separate price adjustment clause
- Extra items and substituted items paid at rates fixed when they were ordered
- Deviation quantities paid at rates derived from current market prices
- Advances, recoveries and amounts that are not the value of work

Many contracts also limit escalation on work done after the stipulated completion date where the delay is the contractor's fault, for example by freezing the indices at the stipulated date. Check how your contract treats delay.

## Worked example

A contractor did work worth ₹1.5 crore (₹1,50,00,000) in a quarter. ₹20,00,000 of that is excluded (client-issued material and extra items). The contract keeps 15% for profit and overheads. The component shares and indices below are illustrative, not taken from any real schedule or index.

**W** = (₹1,50,00,000 − ₹20,00,000) × 85% = **₹1,10,50,000**

| Component | Share (X%) | Base index (Lo) | Quarter average (Li) | Change | Variation (₹) |
|---|---|---|---|---|---|
| Materials | 50% | 150.0 | 156.0 | +4% | 2,21,000 |
| Labour | 35% | 140.0 | 144.2 | +3% | 1,16,025 |
| Fuel (POL) | 15% | 160.0 | 152.0 | −5% | −82,875 |
| **Total** | | | | | **2,54,150** |

For materials: ₹1,10,50,000 × 50% × (156.0 − 150.0) ÷ 150.0 = ₹2,21,000.

The fuel index fell, so that component is negative and reduces the claim. The net escalation for the quarter is ₹2,54,150 payable to the contractor. Enter these figures in the [price escalation calculator](/in/tools/price-escalation-calculator) to check them, then try your own contract's shares.

### When escalation goes negative

Suppose in the next quarter the materials index averages 147.0 (−2%), labour stays at 140.0, and fuel stays at 152.0. On the same W, the variation is −₹1,10,500 for materials, nil for labour and −₹82,875 for fuel: a total of **−₹1,93,375**. That amount is recovered from the contractor, usually from the next RA bill.

Contractors who only track escalation when prices rise are often surprised by recoveries at the final bill. Work it out every quarter in both directions.

## Claim every quarter

Escalation is easiest to prove and to get paid when it is claimed regularly:

1. **The data is fresh.** Work done in the quarter comes straight from the [RA bills](/in/resources/ra-bill-in-construction) certified in it.
2. **Indices are settled.** Once final indices are published, the figure does not change.
3. **Cash flow improves.** Escalation paid quarterly funds the higher prices you are already paying.
4. **Disputes stay small.** A disagreement over one quarter is easier to settle than one over three years.

### Escalation claim checklist

- [ ] Clause and version confirmed from the contract
- [ ] Base month and base indices recorded
- [ ] Component shares taken from the contract schedule
- [ ] Work done in the quarter taken from certified bills
- [ ] Exclusions listed and deducted
- [ ] Variable share applied
- [ ] Final published indices used and averaged for the quarter
- [ ] Negative components included
- [ ] Delay periods treated as the contract says

## Escalation in your own subcontracts

If your client pays you escalation, decide whether your subcontracts pass any of it on. Many subcontracts are fixed-rate while the main contract carries a price variation clause, which can work for or against you depending on which way prices move. Read both together. Where your subcontractors are small suppliers, also watch the [MSME 45-day payment rule](/in/resources/msme-45-day-payment-rule-contractors).

## How CCorex helps

[DeepPMS](/in/products/deeppms) works out price variation under 10CC-type clauses each quarter from the bills certified in it. You set the contract's component shares and base indices once, and each quarter's figure is worked out from the certified work, so the claim is ready when the indices are published.

This guide is general information, not legal advice. Follow the price variation clause in your own contract.
