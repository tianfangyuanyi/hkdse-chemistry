---
title: "A3 · Organic Reaction Map"
tags:
  - revision
  - toolkit
  - organic
---

# A3 · Organic Reaction Map

> [!abstract] How to use this page
> Every organic "suggest a reagent / suggest the product / design a synthesis" question is built from these arrows. Learn **reagent + condition + type** together, then practise drawing the route backwards.

---

## 1. The map

```mermaid
flowchart LR
    alkane["Alkane"] -->|"X2, UV light"| haloalkane["Haloalkane"]
    alkene["Alkene"] -->|"H2, Ni, heat"| alkane
    alkene -->|"HX, room temp"| haloalkane
    alkene -->|"H2O(g), H3PO4, heat, pressure"| alcohol["Alcohol"]
    haloalkane -->|"NaOH(aq), heat under reflux"| alcohol
    haloalkane -->|"NaOH in ethanol, heat"| alkene
    alcohol -->|"conc. H2SO4, 170 C"| alkene
    alcohol -->|"HX, heat"| haloalkane
    alcohol -->|"acidified K2Cr2O7, distil"| aldehyde["Aldehyde"]
    aldehyde -->|"excess acidified K2Cr2O7, reflux"| acid["Carboxylic acid"]
    alcohol -->|"excess acidified K2Cr2O7, reflux"| acid
    aldehyde -->|"H2, Ni, heat"| alcohol
    alcohol -->|"acidified K2Cr2O7, reflux (2ndary)"| ketone["Ketone"]
    ketone -->|"H2, Ni, heat"| alcohol
    alcohol -->|"conc. H2SO4, heat"| ester["Ester"]
    acid -->|"conc. H2SO4, heat"| ester
    ester -->|"dilute H2SO4, heat"| acid
    ester -->|"NaOH(aq), heat"| alcohol
```

---

## 2. Every arrow in a table (learn this version)

| From | To | Reagent | Condition | Type |
|---|---|---|---|---|
| alkane | haloalkane | X₂ (Cl₂/Br₂) | **UV light** | substitution |
| alkene | alkane | H₂ | Ni catalyst, heat | addition |
| alkene | haloalkane | HX (HBr) | room temp | addition |
| alkene | 1,2-dihaloalkane | X₂ | dark | addition |
| alkene | alcohol | H₂O(g) | H₃PO₄ catalyst, heat, high pressure | addition (hydration) |
| alkene | polymer | — | catalyst, heat, pressure | addition polymerisation |
| haloalkane | alcohol | NaOH(aq) | heat under reflux | substitution (hydrolysis) |
| haloalkane | alkene | NaOH **in ethanol** | heat | elimination |
| alcohol | alkene | conc. H₂SO₄ | **170°C** | elimination (dehydration) |
| alcohol | haloalkane | HX | heat | substitution |
| alcohol (1°) | aldehyde | acidified K₂Cr₂O₇ | heat, **distil** product off | oxidation |
| aldehyde | carboxylic acid | excess acidified K₂Cr₂O₇ / KMnO₄ | heat under reflux | oxidation |
| alcohol (1°) | carboxylic acid | excess acidified K₂Cr₂O₇ | heat under reflux | oxidation |
| alcohol (2°) | ketone | acidified K₂Cr₂O₇ | heat under reflux | oxidation |
| alcohol (3°) | — | acidified K₂Cr₂O₇ | — | **no reaction** |
| aldehyde | alcohol (1°) | H₂ | Ni catalyst, heat | reduction |
| ketone | alcohol (2°) | H₂ | Ni catalyst, heat | reduction |
| alcohol + carboxylic acid | ester | conc. H₂SO₄ | heat | esterification (reversible) |
| ester | carboxylic acid + alcohol | dilute H₂SO₄ | heat | acidic hydrolysis (reversible) |
| ester | carboxylate salt + alcohol | NaOH(aq) | heat | alkaline hydrolysis (irreversible) |

---

## 3. Reagent → effect (reverse lookup)

| Reagent | What it does |
|---|---|
| Br₂ / bromine water (dark) | adds across **C=C** → decolorised (test for alkene) |
| Br₂, **UV light** | **substitutes** an H on an alkane |
| H₂ / Ni, heat | reduces C=C, C=O, –CHO to saturated/alcohol |
| HBr | converts C=C → bromoalkane; or R–OH → bromoalkane |
| conc. H₂SO₄, 170°C | dehydrates alcohol → alkene |
| conc. H₂SO₄, heat + acid + alcohol | esterification |
| NaOH(aq), heat | hydrolysis of haloalkane → alcohol; hydrolysis of ester → salt + alcohol |
| NaOH in ethanol, heat | elimination: haloalkane → alkene |
| acidified K₂Cr₂O₇ / KMnO₄ (distil) | primary alcohol → aldehyde |
| excess acidified K₂Cr₂O₇ (reflux) | primary alcohol/aldehyde → carboxylic acid |
| acidified K₂Cr₂O₇ (reflux) | secondary alcohol → ketone |
| Tollens' / Fehling's (warm) | aldehyde → carboxylic acid (positive test) |
| NaHCO₃ | carboxylic acid → CO₂ (test) |
| I₂ / NaOH (warm) | CH₃CO– or CH₃CH(OH)– → CHI₃ yellow ppt |

---

## 4. Functional group → reactions summary

| Class | Test | Key reactions |
|---|---|---|
| Alkane | no reaction with Br₂ (dark) | combustion; substitution (UV) |
| Alkene | Br₂ decolorised; KMnO₄ decolorised | addition (H₂, X₂, HX, H₂O); oxidation; polymerisation |
| Haloalkane | — | substitution (NaOH aq); elimination (NaOH/ethanol) |
| Alcohol | Na → H₂; K₂Cr₂O₇ orange → green | Na; dehydration; HX; oxidation; esterification |
| Aldehyde | Tollens' silver mirror; Fehling's red ppt | oxidation → acid; reduction → 1° alcohol |
| Ketone | no Tollens'/Fehling's; 2,4-DNPH ppt | reduction → 2° alcohol; no oxidation |
| Carboxylic acid | NaHCO₃ → CO₂; litmus red | neutralisation; esterification |
| Ester | sweet smell | acidic hydrolysis (⇌); alkaline hydrolysis (→) |

---

## 5. Planning a synthesis — worked route

> [!example] Ethene → ethyl ethanoate (3 steps)
> 1. **CH₂=CH₂ + H₂O(g) → CH₃CH₂OH** (H₃PO₄, heat, high pressure)
> 2. **CH₃CH₂OH → CH₃COOH** (excess acidified K₂Cr₂O₇, heat under reflux)
> 3. **CH₃COOH + C₂H₅OH ⇌ CH₃COOC₂H₅ + H₂O** (conc. H₂SO₄, heat)

> [!example] Propene → propanone (2 steps)
> 1. CH₃CH=CH₂ + H₂O(g) → CH₃CH(OH)CH₃ (H₃PO₄, heat, high pressure)
> 2. CH₃CH(OH)CH₃ → CH₃COCH₃ (acidified K₂Cr₂O₇, heat under reflux)

> [!example] Ethanol → 1,2-dibromoethane (2 steps)
> 1. C₂H₅OH → CH₂=CH₂ (conc. H₂SO₄, 170°C)
> 2. CH₂=CH₂ + Br₂ → CH₂BrCH₂Br (dark, room temp)

---

## 6. Synthesis pitfalls

> [!warning] 
> - **Check the carbon count** before choosing the reagent — you may need to add or lose carbons (e.g., alkene + H₂O keeps the same number; esterification joins two chains).
> - **Aqueous vs ethanol NaOH** — the classic switch (substitution vs elimination).
> - **Distil vs reflux** — distil to stop at the aldehyde; reflux for the acid/ketone.
> - For **secondary alcohols**, do not write "aldehyde" — the product is a **ketone**.
> - Esters form **reversibly** — you need conc. H₂SO₄ and heat; the yield is never 100%.
> - Name products correctly (e.g. ethyl ethanoate; propan-2-one is usually called propanone).

---

## 7. The class-note map — reagents [O], [R1], [R2] and amide arrows

![[organic-reaction-map.png]]

| Label | Reagent |
|---|---|
| **[O]** | acidified Cr₂O₇²⁻(aq)/H⁺(aq) (or acidified KMnO₄) |
| **[R1]** | 1. LiAlH₄, dry ether → 2. H⁺(aq) — reduces acid, ester, aldehyde, ketone |
| **[R2]** | NaBH₄, water — reduces aldehyde / ketone only |

**Arrows that are easy to forget (extension):**

| From | To | Reagent & condition | Type |
|---|---|---|---|
| carboxylic acid | amide | NH₃, then heat (Δ) | substitution |
| amide | carboxylic acid + amine | H⁺(aq), Δ (or OH⁻(aq), Δ then H⁺(aq)) | hydrolysis |
| amide | carboxylate + amine | OH⁻(aq), Δ | alkaline hydrolysis |
| amine (R′NH₂) | N-substituted amide | R′NH₂ + RCOOH, Δ | amide formation |
| carboxylic acid | ester | R′OH, conc. H₂SO₄, Δ | esterification (reversible) |
| ester | acid + alcohol | H⁺(aq), Δ | acidic hydrolysis |
| ester | carboxylate + alcohol | 1. OH⁻(aq), Δ → 2. H⁺(aq) | alkaline hydrolysis |
| alkene | alcohol | cold dilute MnO₄⁻(aq)/H⁺ | oxidation (to diol) |
| alcohol (1°) | aldehyde then acid | acidified Cr₂O₇²⁻/H⁺, Δ | oxidation |

---

**Related:** [[11 Chemistry of Carbon Compounds]] · [[05 Fossil Fuels and Carbon Compounds]] · [[A2 Chemical Tests Cheat Sheet]]
