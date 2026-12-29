---
title: "Bar Bending Schedule (BBS): Format, Cutting Length and Steel Weight"
seo_title: "Bar Bending Schedule (BBS): Format & Cutting Length"
description: "How to prepare a bar bending schedule: the BBS format, cutting length with bend deductions and hooks, steel weight with D²/162, and a worked example for a beam."
slug: bar-bending-schedule
date: 2026-12-29
author: "CCorex team"
author_role: "Construction estimating and project controls specialists"
keywords: [bar bending schedule, bbs, bbs format, bbs in construction, cutting length of stirrup, bend deduction in bbs, steel weight formula d2/162, bar bending schedule for beam, bbs excel]
related: /in/products/deeppms
tool: steel-weight-calculator
download:
  file: /downloads/bar-bending-schedule-format.xlsx
  title: "Bar bending schedule format with cutting length and weight (Excel)"
faq:
  - q: "What is a bar bending schedule?"
    a: "A bar bending schedule (BBS) lists every reinforcement bar in a member with its bar mark, diameter, shape, number, cutting length and weight. It is used to cut and bend steel on site or in a yard, to order steel, and to check steel quantities in bills."
  - q: "What is the formula for steel weight per metre?"
    a: "Weight in kg per metre = D² ÷ 162, where D is the bar diameter in mm. For example, a 12 mm bar weighs 144 ÷ 162 = 0.889 kg per metre."
  - q: "What are bend deductions in BBS?"
    a: "When a bar is bent it stretches slightly, so the cutting length is reduced for each bend. Common site practice deducts 1d for a 45° bend, 2d for a 90° bend and 3d for a 135° bend, where d is the bar diameter. Follow your drawings and specification where they set other values."
  - q: "How do you calculate the cutting length of a stirrup?"
    a: "For a rectangular stirrup, cutting length = 2 × (a + b) + hook allowances − bend deductions, where a and b are the stirrup dimensions. With two 135° hooks of 10d each and three 90° bends plus two 135° bends, it is 2(a + b) + 20d − 6d − 6d."
  - q: "Why is a BBS important for a contractor?"
    a: "It controls the steel you buy and the steel you bill. Steel is one of the most expensive materials on a site, and a BBS checked against drawings catches wastage, over-ordering and billing errors before they cost money."
  - q: "Is steel billed on BBS weight or actual weight?"
    a: "Contracts differ. Many bill reinforcement on the calculated weight from the BBS (using standard weight per metre), not on weighbridge weight. Check your contract's mode of measurement."
draft: false
---

A **bar bending schedule (BBS)** lists every reinforcement bar in a structural member: bar mark, diameter, shape, number of bars, cutting length and weight. The site uses it to cut and bend steel, the office uses it to order steel, and the billing engineer uses it to measure steel in RA bills. A good BBS is the single best control a contractor has over steel, usually one of the largest material costs on a job.

To get the weight of any bar quickly, use our free [steel weight calculator](/in/tools/steel-weight-calculator).

## The BBS format

| Column | What it holds |
|---|---|
| Member | Beam B1, column C3, slab S2 and so on |
| Bar mark | The mark on the drawing |
| Diameter (mm) | 8, 10, 12, 16, 20, 25, 32 |
| Shape | A sketch with dimensions |
| Number of members × bars per member | For example 4 × 3 |
| Cutting length (m) | Length of straight bar before bending |
| Total length (m) | Number × cutting length |
| Weight per metre (kg) | D² ÷ 162 |
| Total weight (kg) | Total length × weight per metre |

At the end, total the weight by diameter. That summary is what you order and what you compare with steel issued and steel billed.

## Steel weight: the D²/162 formula

Weight of a bar in kg per metre = **D² ÷ 162**, where D is the diameter in mm. It comes from the density of steel (7,850 kg/m³) and the area of a circle.

| Diameter (mm) | kg per metre | kg per 12 m bar |
|---|---|---|
| 8 | 0.395 | 4.74 |
| 10 | 0.617 | 7.41 |
| 12 | 0.889 | 10.67 |
| 16 | 1.580 | 18.96 |
| 20 | 2.469 | 29.63 |
| 25 | 3.858 | 46.30 |
| 32 | 6.321 | 75.85 |

## Cutting length: bends and hooks

A bar's cutting length is its total length along the centreline, adjusted for bends and hooks.

- **Bend deductions.** A bent bar elongates slightly at the bend, so common site practice deducts **1d for 45°, 2d for 90° and 3d for 135°** bends, where d is the bar diameter.
- **Hooks.** A hook adds length. For stirrups with 135° hooks, an allowance of about **10d per hook** is widely used; check the hook length your drawings and specification require (IS 2502 and the detailing provisions of IS 456 are the usual references).
- **Cover.** Bar lengths are worked out from member dimensions less concrete cover on each side.
- **Laps.** Bars longer than the stock length (usually 12 m) need laps; add the lap length shown on the drawing.

## Worked example: a 4 m beam

Beam B1: clear length 4,000 mm, 300 × 450 mm, cover 25 mm. Reinforcement: 3 bars of 16 mm at the bottom with 300 mm bends at each end, 2 bars of 12 mm at the top, straight, and 8 mm stirrups at 150 mm centres.

**Bottom bars, 16 mm**

- Straight length: 4,000 − 2 × 25 = 3,950 mm
- Add two 300 mm legs: 3,950 + 600 = 4,550 mm
- Deduct two 90° bends at 2d: 2 × 2 × 16 = 64 mm
- Cutting length: **4,486 mm**
- Total: 3 × 4.486 = 13.458 m × 1.580 = **21.26 kg**

**Top bars, 12 mm**

- Cutting length: 3,950 mm
- Total: 2 × 3.95 = 7.90 m × 0.889 = **7.02 kg**

**Stirrups, 8 mm**

- Stirrup size: (300 − 2 × 25) × (450 − 2 × 25) = 250 × 400 mm
- 2 × (250 + 400) = 1,300 mm
- Add two 135° hooks at 10d: 2 × 80 = 160 mm
- Deduct three 90° bends at 2d (48 mm) and two 135° bends at 3d (48 mm): 96 mm
- Cutting length: 1,300 + 160 − 96 = **1,364 mm**
- Number: 4,000 ÷ 150 + 1 = 27.7, say **28**
- Total: 28 × 1.364 = 38.19 m × 0.395 = **15.09 kg**

| Bar mark | Dia (mm) | No. | Cutting length (m) | Total length (m) | kg/m | Weight (kg) |
|---|---|---|---|---|---|---|
| B1-1 bottom | 16 | 3 | 4.486 | 13.458 | 1.580 | 21.26 |
| B1-2 top | 12 | 2 | 3.950 | 7.900 | 0.889 | 7.02 |
| B1-3 stirrup | 8 | 28 | 1.364 | 38.192 | 0.395 | 15.09 |
| **Total** | | | | | | **43.37** |

Practice varies between firms and specifications on hook allowances, whether stirrup dimensions are taken to the outside or centreline of the bar, and how bend deductions are applied. Use the convention your contract and drawings set, and use it consistently.

## Slabs: number of bars

For a slab, the number of bars in each direction = (span − 2 × cover) ÷ spacing + 1. Main bars and distribution bars are worked out separately, and cranked bars carry an extra length for the crank (often taken as 0.42 × the crank height for a 45° crank).

## Mistakes to avoid

1. **No bend deductions.** Over-states cutting length; bars come out too long and steel is wasted.
2. **Ignoring laps.** Under-orders steel on long members and columns.
3. **Rounding the number of stirrups down.** Always round up and add one.
4. **Not reconciling.** Compare BBS weight with steel issued to the bar bender and steel billed. Where the client issues steel, the contract often sets a permissible variation and recovers excess consumption at a penal rate.

## Keeping steel under control

[DeepPMS](/in/products/deeppms) reconciles client-issued cement and steel against theoretical consumption from the certified quantities on every RA bill, with the permissible variation and penal recovery shown before the final bill.

This guide is general information. Follow your drawings, specification and the relevant IS codes.
