---
topic: 10
title: Chemical Equilibrium
paper: "Paper 1 · Part II (Topics IX–XII)"
textbook: "Book 4A · Ch 39–41"
tags:
  - revision
  - compulsory
  - topic/10
  - equilibrium
---

# 10 · Chemical Equilibrium

> [!abstract] 30-second recap
> - **Dynamic equilibrium**: closed system; **rate forward = rate reverse**; concentrations stay **constant** (not necessarily equal); both reactions keep going.
> - **Kc** = [products] / [reactants] with coefficients as powers; **only temperature changes Kc**.
> - **Le Chatelier**: a change makes the equilibrium shift to **oppose/reduce** the change.
> - Concentration → shifts to use up/add; Pressure → shifts to the side with **fewer gas molecules**; Temperature → shifts in the **endothermic** direction; Catalyst → **no shift**.
> - Industry is a **compromise** between yield (equilibrium) and speed (rate): Haber 400–500°C, 200 atm, Fe; Contact 450°C, 1–2 atm, V₂O₅.

---

## 1. Reversible reactions and dynamic equilibrium

### 1.1 Reversible reactions

- A **reversible reaction** can go in **both directions**: forward (reactants → products) and reverse (products → reactants), written with **⇌**.
- Examples:

| Equilibrium | Equation |
|---|---|
| Haber process | N₂(g) + 3H₂(g) ⇌ 2NH₃(g) |
| Contact process | 2SO₂(g) + O₂(g) ⇌ 2SO₃(g) |
| Hydrogen + iodine | H₂(g) + I₂(g) ⇌ 2HI(g) |
| Dinitrogen tetroxide | N₂O₄(g) ⇌ 2NO₂(g) (colourless ⇌ brown) |
| Esterification | CH₃COOH(l) + C₂H₅OH(l) ⇌ CH₃COOC₂H₅(l) + H₂O(l) |
| Thermal decomposition of NH₄Cl | NH₄Cl(s) ⇌ NH₃(g) + HCl(g) |
| Fe³⁺ + SCN⁻ | Fe³⁺(aq) + SCN⁻(aq) ⇌ FeSCN²⁺(aq) (blood-red) |

- **Physical equilibrium** examples: Br₂(l) ⇌ Br₂(g) in a sealed flask; saturated solution ⇌ undissolved solid; water at 100°C in a closed container (liquid ⇌ vapour).

### 1.2 Dynamic equilibrium — definition and features

> [!tip] Definition to write in exams
> **Dynamic equilibrium** is the state of a reversible reaction in a **closed system** in which the **rates of the forward and reverse reactions are equal**, so the **concentrations of all reactants and products remain constant**.

| Feature | Meaning |
|---|---|
| Closed system | no matter enters or leaves |
| Rate forward = rate reverse | **not zero** — both reactions continue (dynamic!) |
| Concentrations | **constant**, but **not necessarily equal** |
| Macroscopic properties | colour, pressure, density stay constant |
| Equilibrium position | tells whether products or reactants dominate |

**Typical graph:** concentration vs time — the curves level off (plateau); rate vs time — forward rate falls, reverse rate rises, and they **meet** at the same value.

---

## 2. The equilibrium constant Kc

### 2.1 Writing the expression

For **aA + bB ⇌ cC + dD** (all species gases or in solution):

**Kc = [C]ᶜ [D]ᵈ / ([A]ᵃ [B]ᵇ)** — equilibrium concentrations in mol dm⁻³.

| Rule | Example |
|---|---|
| Products on top, reactants on the bottom | N₂ + 3H₂ ⇌ 2NH₃: Kc = [NH₃]² / ([N₂][H₂]³) |
| Powers = stoichiometric coefficients | 2SO₂ + O₂ ⇌ 2SO₃: Kc = [SO₃]² / ([SO₂]²[O₂]) |
| **Pure solids and pure liquids are left out** | Fe³⁺ + SCN⁻ ⇌ FeSCN²⁺: Kc = [FeSCN²⁺] / ([Fe³⁺][SCN⁻]) |
| Only **homogeneous** equilibria (all in one phase) are required | — |

### 2.2 What Kc tells you

| Kc value | Position of equilibrium |
|---|---|
| Kc **very large** (≫ 1) | lies to the **right** — mostly products at equilibrium |
| Kc **very small** (≪ 1) | lies to the **left** — mostly reactants |
| Kc ≈ 1 | appreciable amounts of both |

- **Kc depends only on temperature.** Changing concentration, pressure, volume or adding a catalyst does **NOT** change Kc.
- Kc has units that depend on the equation (often omitted in DSE answers — give the numerical value).

### 2.3 ICE table calculations

**Example 1 — H₂ + I₂ ⇌ 2HI** (1.00 dm³ vessel; start with 1.00 mol H₂ and 1.00 mol I₂; at equilibrium 1.56 mol HI)

| | H₂ | I₂ | HI |
|---|---|---|---|
| Initial (mol) | 1.00 | 1.00 | 0 |
| Change (mol) | −0.78 | −0.78 | +1.56 |
| Equilibrium (mol) | **0.22** | **0.22** | **1.56** |

Kc = (1.56)² / (0.22 × 0.22) = 2.43 / 0.0484 = **50.3**

**Example 2 — esterification** CH₃COOH + C₂H₅OH ⇌ CH₃COOC₂H₅ + H₂O (Kc = 4.00 at 100°C; start with 1.00 mol of each; V = 1.00 dm³)

| | acid | alcohol | ester | water |
|---|---|---|---|---|
| Initial | 1.00 | 1.00 | 0 | 0 |
| Change | −x | −x | +x | +x |
| Equilibrium | 1.00 − x | 1.00 − x | x | x |

Kc = x² / (1.00 − x)² = 4.00 → x/(1 − x) = 2 → x = **0.667 mol** → yield of ester = **66.7%**

> [!tip] ICE tips
> - Convert everything to **mol dm⁻³** (divide mol by volume) before putting into Kc — or work in mol and divide at the end if V is constant.
> - Use the **stoichiometric ratio** for the change row.
> - Take the positive square root when the algebra allows (e.g. perfect squares).

---

## 3. Le Chatelier's principle

> [!tip] Statement
> If a system at equilibrium is disturbed by a change in conditions, the **position of equilibrium shifts** in the direction that **tends to reduce (oppose) the change**.

### 3.1 Concentration

| Change | Shift | Why |
|---|---|---|
| Add a reactant | **to the right** (forward) | to use up the added reactant |
| Remove a product | **to the right** (forward) | to replace the removed product |
| Add a product | **to the left** (reverse) | to remove the added product |
| Remove a reactant | **to the left** (reverse) | to replace the removed reactant |

- Kc is **unchanged** (temperature constant).

### 3.2 Pressure / volume (gaseous equilibria only!)

| Change | Shift |
|---|---|
| **Increase pressure** (decrease volume) | to the side with **fewer gas molecules** |
| **Decrease pressure** (increase volume) | to the side with **more gas molecules** |
| **Same number of gas molecules on both sides** | **no shift** |

| Equilibrium | Gas mol left → right | Increase pressure |
|---|---|---|
| N₂ + 3H₂ ⇌ 2NH₃ | 4 → 2 | shifts **right** (more NH₃) |
| 2SO₂ + O₂ ⇌ 2SO₃ | 3 → 2 | shifts **right** (more SO₃) |
| N₂O₄ ⇌ 2NO₂ | 1 → 2 | shifts **left** (paler: less NO₂) |
| H₂ + I₂ ⇌ 2HI | 2 → 2 | **no change** |

### 3.3 Temperature

| Change | Shift | Kc |
|---|---|---|
| **Increase T** | towards the **endothermic** direction | for an **exothermic** forward reaction: Kc **decreases**; for endothermic forward: Kc increases |
| **Decrease T** | towards the **exothermic** direction | opposite changes |

- **Temperature is the only factor that changes Kc.**
- Example: N₂ + 3H₂ ⇌ 2NH₃, ΔH = −92 kJ mol⁻¹ (forward exothermic):
  - raise T → shifts **left** → less NH₃, Kc **decreases**;
  - lower T → shifts **right** → more NH₃, Kc increases.

### 3.4 Catalyst

- Lowers Eₐ for **both** forward and reverse reactions by the **same amount**.
- Rate forward and rate reverse both increase → equilibrium is reached **sooner**.
- **No shift**, **no change in yield**, **no change in Kc**.

### 3.5 Summary table

| Change | Position of equilibrium | Kc | Rate (both directions) |
|---|---|---|---|
| Add reactant | right | unchanged | ↑ |
| Remove product | right | unchanged | ↓ initially, then forward rate > reverse until new equilibrium |
| Add product | left | unchanged | ↑ |
| Increase pressure (gas) | to fewer gas moles (if unequal) | unchanged | ↑ |
| Increase T | to the endothermic side | **changes** | ↑ |
| Catalyst | **unchanged** | unchanged | ↑↑ |
| Inert gas at constant volume | unchanged | unchanged | unchanged |

> [!example] Model answer (2 marks)
> "The equilibrium shifts to the right in order to **reduce/oppose the increase in the concentration of X**; the forward reaction is favoured and **more products are formed**."

---

## 4. Industrial equilibria — the compromise

### 4.1 Haber process — ammonia

**N₂(g) + 3H₂(g) ⇌ 2NH₃(g) ΔH = −92 kJ mol⁻¹**

| Condition | Choice | Why |
|---|---|---|
| Pressure | **200 atm** | forward makes **fewer gas moles** (4 → 2) → high pressure favours NH₃ **and** speeds up the reaction; 200 atm is an economic/engineering compromise (cost, safety of equipment) |
| Temperature | **400–500°C** | forward is **exothermic** → low T favours NH₃, but rate is too slow; compromise gives a **reasonable rate and acceptable yield**; the Fe catalyst is active here |
| Catalyst | **iron** | speeds up attainment of equilibrium; does **not** change yield |
| Recycling | unreacted N₂ + H₂ are recycled | saves raw materials, improves overall conversion |
| Removal of NH₃ | NH₃ is liquefied and removed as it forms | keeps product concentration low → equilibrium shifts **right** |

- N₂ from **fractional distillation of liquid air**; H₂ from natural gas (CH₄ + H₂O → CO + 3H₂) or cracking.

### 4.2 Contact process — sulphuric acid

1. S(s) + O₂(g) → SO₂(g)
2. **2SO₂(g) + O₂(g) ⇌ 2SO₃(g) ΔH = −197 kJ mol⁻¹**
3. SO₃ + H₂SO₄ → H₂S₂O₇ (oleum)
4. H₂S₂O₇ + H₂O → 2H₂SO₄

| Condition | Choice | Why |
|---|---|---|
| Temperature | **450°C** | forward is exothermic → lower T gives higher yield but rate too slow; V₂O₅ is most effective around this temperature |
| Pressure | **1–2 atm** | high pressure favours SO₃ (3 → 2 mol), but the equilibrium yield is already very high at ordinary pressure, so higher pressure is not worth the cost |
| Catalyst | **V₂O₅** | speeds up the reaction |
| SO₃ absorption | dissolved in **98% H₂SO₄**, not water | SO₃ + water forms a dangerous acid mist; dissolving in concentrated acid gives oleum, then H₂SO₄ |

- Unreacted SO₂ and O₂ are recycled; SO₂ emissions must be controlled (acid rain).

---

## 5. Must-memorise

> [!tip] The non-negotiables
> - Dynamic equilibrium definition: **closed system · rates equal · concentrations constant**.
> - Kc expression: products over reactants, powers = coefficients, **omit solids/liquids**.
> - **Only temperature changes Kc.**
> - Le Chatelier: increase pressure → **fewer gas moles**; increase T → **endothermic** side; catalyst → **no shift**.
> - Haber: 400–500°C, 200 atm, Fe. Contact: 450°C, 1–2 atm, V₂O₅.
> - Haber: N₂ + 3H₂ ⇌ 2NH₃, ΔH = −92 kJ mol⁻¹; Contact: 2SO₂ + O₂ ⇌ 2SO₃, ΔH = −197 kJ mol⁻¹.

---

## 6. Worked example

> [!example] Kc calculation with a different stoichiometry
> N₂(g) + 3H₂(g) ⇌ 2NH₃(g) in a 1.00 dm³ vessel. At equilibrium: [N₂] = 0.200 M, [H₂] = 0.400 M, [NH₃] = 0.800 M. Find Kc.
> Kc = [NH₃]² / ([N₂][H₂]³) = (0.800)² / (0.200 × 0.400³)
> = 0.640 / (0.200 × 0.0640) = 0.640 / 0.0128 = **50.0**
> If the volume is halved: concentrations double; Q becomes [2]²/([2][2]³) = 4/(2×8) = 0.25 × previous → Q < Kc → the equilibrium shifts **right** until Q = Kc.

---

## 7. Traps

> [!warning] Where marks are lost
> - "At equilibrium the reaction stops" — **no**, it is dynamic; both reactions continue at equal rates.
> - "At equilibrium [reactants] = [products]" — **no**, they are constant but usually unequal.
> - "A catalyst shifts the equilibrium to the right / increases yield" — **no**.
> - "Increasing pressure shifts H₂ + I₂ ⇌ 2HI to the right" — **no**, 2 mol gas → 2 mol gas, no shift.
> - "Adding more reactant increases Kc" — **no**; Kc only changes with temperature.
> - Forgetting to **omit** solids and pure liquids from Kc (e.g. CaCO₃(s)).
> - Using **initial** instead of **equilibrium** concentrations in Kc.
> - Writing the Kc powers wrong (e.g. forgetting to cube [H₂] for 3H₂).
> - In Le Chatelier answers, saying "the equilibrium moves right" without "**to reduce the change** in concentration of X".

---

## 8. Self-check

> [!question] Can you answer these without looking?
> - [ ] Define dynamic equilibrium and state three features.
> - [ ] Write Kc for: N₂O₄(g) ⇌ 2NO₂(g); 2SO₂ + O₂ ⇌ 2SO₃; CH₃COOH(l) + C₂H₅OH(l) ⇌ CH₃COOC₂H₅(l) + H₂O(l).
> - [ ] 2 mol of N₂O₄ are placed in a 1.0 dm³ vessel. At equilibrium 0.60 mol N₂O₄ remains. Find [NO₂] and Kc. *(N₂O₄: 0.60, NO₂: 2.80; Kc = 2.80²/0.60 = 13.1)*
> - [ ] How does increasing pressure affect: N₂ + 3H₂ ⇌ 2NH₃; N₂O₄ ⇌ 2NO₂; H₂ + I₂ ⇌ 2HI?
> - [ ] Explain why raising the temperature of an exothermic equilibrium decreases the yield, yet the reaction reaches equilibrium faster.
> - [ ] Why is a catalyst used in the Haber process if it does not increase the yield?
> - [ ] Explain the choice of 200 atm and 400–500°C in the Haber process.

---

**Related:** [[09 Rate of Reaction]] · [[04 Acids and Bases]] · [[11 Chemistry of Carbon Compounds]] · [[A1 Formula Sheet]]
