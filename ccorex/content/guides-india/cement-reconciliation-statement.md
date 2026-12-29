---
title: "Cement Reconciliation Statement: Format, Coefficients and Recovery"
seo_title: "Cement Reconciliation Format (Free Excel Template)"
description: "How to prepare a cement and steel reconciliation statement for client-issued material: theoretical vs actual use, permissible variation and recovery."
slug: cement-reconciliation-statement
date: 2026-12-09
author: "CCorex team"
author_role: "Construction finance and project controls specialists"
keywords: [cement reconciliation statement, cement consumption statement, material reconciliation in construction, steel reconciliation statement, cement consumption per cum, theoretical consumption of cement, free issue material reconciliation, cement recovery penal rate]
related: /in/products/deeppms
tool: material-reconciliation-calculator
download:
  file: /downloads/ra-bill-retention-material-reconciliation-india.xlsx
  title: "Full billing workbook: RA bill, retention register and cement/steel reconciliation (Excel)"
faq:
  - q: "What is a cement reconciliation statement?"
    a: "It is a statement comparing the cement the client issued to the contractor with the cement that should have been used for the work done. Theoretical consumption comes from the work quantities and standard coefficients, and actual consumption is cement issued less cement returned and cement still at site."
  - q: "How many bags of cement are needed per cum of concrete?"
    a: "For nominal mixes, using a dry volume factor of 1.54, cement at 1,440 kg per cum and 50 kg bags, the figures are about 3.41 bags for 1:4:8, 4.44 for 1:3:6, 6.34 for 1:2:4 and 8.06 for 1:1.5:3 (M20). Design mixes use the cement content in the approved mix design. Your contract may specify its own coefficients."
  - q: "What is the permissible variation in cement consumption?"
    a: "It is set by your contract. Some contracts allow a small percentage, for example 3%, above or below theoretical consumption. Read the material issue clause in your contract."
  - q: "What happens if the contractor uses more cement than allowed?"
    a: "Cement consumed above the upper limit is usually recovered from the contractor at a penal rate, for example twice the issue rate in some contracts. Check the rate in your own contract."
  - q: "Why is using less cement than theoretical a problem?"
    a: "Under-consumption beyond the permissible limit suggests the concrete or mortar may not have the specified cement content. Clients may question it, investigate quality, test the work or withhold payment, so it needs an explanation."
draft: false
---

A cement reconciliation statement compares the cement a client has issued to a contractor with the cement the work should have used. Many Indian contracts, especially government and PSU work, issue cement and steel to the contractor as "free issue" or at a fixed issue rate. The contractor must then account for every bag and every tonne. Too much consumption is recovered at a penal rate. Too little raises questions about the quality of the work.

This guide explains how to work out theoretical and actual consumption, how permissible variation and recovery work, and why the statement belongs with every RA bill. To run your own numbers, use our free [cement and steel reconciliation calculator](/in/tools/material-reconciliation-calculator).

## Why clients issue cement and steel

Cement and steel are the two materials whose price and quality matter most to a building. By buying them centrally and issuing them, a client controls the brand and grade, and protects itself against price swings. The cost of that control is paperwork: the client needs proof that the material went into the work, and the contractor needs proof that it was not wasted.

The contract usually sets out:

- **Issue rate.** The rate at which the material is charged to the contractor, if it is not free.
- **Coefficients.** How much material each unit of work should consume, either in a schedule or by reference to standard data.
- **Permissible variation.** How far actual consumption may differ from theoretical before action is taken.
- **Recovery rate.** The rate charged for material consumed beyond the limit, often a multiple of the issue rate.
- **Return of surplus.** What happens to material left over at the end.

Read these clauses before work starts, not when the final bill is due.

## Theoretical consumption

Theoretical consumption is worked out item by item:

**Theoretical consumption = quantity of work × coefficient**

For cement in nominal concrete mixes, a common method uses a dry volume factor of 1.54, cement at 1,440 kg per cum and 50 kg bags. That gives:

| Nominal mix | Cement (bags per cum) |
|---|---|
| 1:4:8 | 3.41 |
| 1:3:6 | 4.44 |
| 1:2:4 | 6.34 |
| 1:1.5:3 (M20) | 8.06 |

Design mix concrete uses the cement content in the approved mix design, not these figures. Mortar for masonry and plaster has its own coefficients by mix and thickness. Where your contract gives coefficients, use them, even if they differ from the table above.

For steel, theoretical consumption is the weight from the bar bending schedule for the work done, plus any allowance for wastage, laps and chairs that the contract permits.

## Actual consumption

**Actual consumption = quantity issued − quantity returned − stock at site**

All three figures need records:

- **Issued.** Issue slips or the client's material register, signed at each issue.
- **Returned.** Return notes for material sent back.
- **Stock at site.** A physical count on the reconciliation date, signed by both sides. Do not use a book figure.

Damaged material, set cement or theft must be recorded when they happen, with the client's engineer informed. A loss discovered months later is hard to explain.

## Permissible variation and recovery

Once you have both figures, compare them with the permissible band. For example, with a 3% variation:

- **Upper limit** = theoretical × 1.03
- **Lower limit** = theoretical × 0.97

| Result | What usually happens |
|---|---|
| Within the band | No action |
| Above the upper limit | Excess above the limit recovered, often at a penal rate |
| Below the lower limit | Questioned as possible under-use of cement in the work |

Some contracts use other percentages, and some apply different rules to cement and steel. Check your contract.

## Worked example

A contractor receives cement at an issue rate of ₹380 per bag. The contract allows a 3% variation and recovers excess at twice the issue rate. Figures are illustrative.

| Item | Work done (cum) | Coefficient (bags/cum) | Theoretical (bags) |
|---|---|---|---|
| PCC 1:4:8 | 120 | 3.41 | 409.20 |
| RCC 1:1.5:3 (M20) | 300 | 8.06 | 2,418.00 |
| PCC 1:2:4 | 50 | 6.34 | 317.00 |
| **Total** | | | **3,144.20** |

Cement issued is 3,400 bags, none returned, and 120 bags are counted at site. Actual consumption is 3,400 − 0 − 120 = 3,280 bags.

| Line | Bags |
|---|---|
| Theoretical consumption | 3,144.20 |
| Upper limit (+3%) | 3,238.53 |
| Lower limit (−3%) | 3,049.87 |
| Actual consumption | 3,280.00 |
| Variation | +4.32% |
| Excess above the upper limit | 41.47 |

Recovery = 41.47 bags × ₹380 × 2 = **₹31,517.20**.

Note that only the excess above the limit is recovered, not the whole difference from theoretical.

Now suppose instead that 3,200 bags were issued and 200 are at site. Actual consumption is 3,000 bags, 4.59% below theoretical and 49.87 bags under the lower limit. There is no recovery, but expect the client's engineer to ask why, and possibly to order cores or other tests. Common honest explanations are measurement errors (work billed that was not yet done), a wrong site stock count, or cement issued being recorded against the wrong project.

You can enter the same figures in the [reconciliation calculator](/in/tools/material-reconciliation-calculator) to check them.

## Why under-consumption is questioned

Concrete and mortar with less cement than specified are weaker and less durable. If the records say less cement was used than the work needs, the client has two possibilities to consider: the records are wrong, or the work is short of cement. Neither is good for the contractor. Clear records protect you either way.

## Do it on every RA bill, not at the final bill

Many contractors leave reconciliation to the end of the job. That is when it hurts most:

1. **Errors compound.** A small excess each month becomes a large recovery at the end, deducted from the final bill or the retention.
2. **Explanations fade.** Wastage from a slab that had to be recast is easy to document in the week it happens, hard to prove a year later.
3. **Site stock is lost track of.** Counts done monthly are far more reliable than one count at demobilisation.
4. **The client finds it first.** If the client's engineer reconciles before you do, you are defending their numbers, not presenting yours.

Prepare the statement with each [RA bill](/in/resources/ra-bill-in-construction), using the certified cumulative quantities of that bill as the work done. Keep it cumulative from the start of the job, so each month's figure replaces the previous one rather than adding to it.

## Simple statement format

| Column | Source |
|---|---|
| Item and mix | BOQ |
| Cumulative work done | Certified RA bill |
| Coefficient | Contract or standard data |
| Theoretical consumption | Work × coefficient |
| Issued to date | Issue register |
| Returned to date | Return notes |
| Stock at site | Joint physical count |
| Actual consumption | Issued − returned − stock |
| Variation % | (Actual − theoretical) ÷ theoretical |
| Recovery (if any) | Excess × issue rate × penal multiple |

Use the same layout for steel, by diameter if the contract requires it.

## How CCorex helps

[DeepPMS](/in/products/deeppms) reconciles client-issued cement and steel against theoretical consumption from the certified quantities on every RA bill. Issues, returns and site stock are recorded per project, and the permissible variation and penal recovery are shown before the final bill, so excess or short consumption is visible while there is still time to explain it.

This guide is general information. Coefficients, variation limits and recovery rates differ between contracts: always follow your own.
