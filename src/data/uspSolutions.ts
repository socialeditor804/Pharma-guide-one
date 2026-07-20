export interface UspSolution {
  id: string;
  name: string;
  category: "Volumetric solutions" | "Test Solutions" | "Reagents" | "Buffers" | "Indicators";
  purpose: string;
  preparation: string;
  standardization: string;
  formula: string;
  additionalInfo: string;
}

export const solutionsData: UspSolution[] = [
  // Volumetric solutions (Complete database from USP)
  {
    id: "vs-1",
    name: "0.1 N Sodium Hydroxide VS (NaOH)",
    category: "Volumetric solutions",
    purpose: "Acid-Base Volumetric Titrant",
    preparation: "Dissolve 162 mL of carbonate-free Sodium Hydroxide solution in CO2-free water to make 1000 mL.",
    standardization: "Accurately weigh 0.6 g of Potassium Hydrogen Phthalate (KHP) previously dried at 120°C for 2 hours. Dissolve in 50 mL of water, add 3 drops of Phenolphthalein TS indicator, and titrate with NaOH until a permanent light pink endpoint is achieved.",
    formula: "Normality = (g of KHP) / (0.20423 × mL of NaOH consumed)",
    additionalInfo: "Protect from atmospheric carbon dioxide. Store in high-density polyethylene bottles with a soda-lime tube protection."
  },
  {
    id: "vs-2",
    name: "0.1 N Hydrochloric Acid VS (HCl)",
    category: "Volumetric solutions",
    purpose: "Acid-Base Volumetric Titrant (Alkalimetry)",
    preparation: "Dilute 8.5 mL of high-purity concentrated hydrochloric acid (37%) with distilled water to make 1000 mL.",
    standardization: "Weigh approx. 0.15 g of anhydrous Sodium Carbonate (Na2CO3) previously dried at 270°C for 1 hour. Dissolve in 50 mL of water, add 3 drops of Methyl Red TS, and titrate with HCl to a faint red color. Boil for 2 minutes, cool, and continue titration.",
    formula: "Normality = (g of Na2CO3) / (0.05299 × mL of HCl consumed)",
    additionalInfo: "Frequently used for assaying basic compounds, active pharmaceutical ingredients, and alkaline solutions."
  },
  {
    id: "vs-3",
    name: "0.05 M Disodium EDTA VS",
    category: "Volumetric solutions",
    purpose: "Complexometric Titrant",
    preparation: "Dissolve 18.6 g of disodium ethylenediaminetetraacetate in water to make 1000 mL.",
    standardization: "Accurately weigh about 200 mg of chelometric standard calcium carbonate, previously dried at 110°C for 2 hours and cooled in a desiccator, transfer to a 400-mL beaker, add 10 mL of water, and swirl to form a slurry. Cover with watch glass, add 2 mL diluted HCl, dissolve, wash down, dilute to 100 mL. While stirring, add 30 mL edetate disodium from a buret, add 15 mL NaOH TS and 300 mg hydroxynaphthol blue, titrate to blue endpoint.",
    formula: "C10H14N2Na2O8·2H2O, 372.24 | 18.61 g in 1000 mL",
    additionalInfo: "Excellent chelating agent used for hardness testing and heavy metal assay procedures."
  },
  {
    id: "vs-4",
    name: "0.1 N Potassium Permanganate VS (KMnO4)",
    category: "Volumetric solutions",
    purpose: "Redox Titrant",
    preparation: "Dissolve 3.3 g of KMnO4 in 1000 mL of water, boil for 15 mins, stand for 2 days, filter through glass filter.",
    standardization: "Weigh approx. 200 mg of Sodium Oxalate (Na2C2O4) previously dried at 110°C, dissolve in water and Sulfuric Acid at 70°C, titrate with KMnO4 to persistent pink endpoint.",
    formula: "Normality = (g of Na2C2O4) / (0.06700 × mL of KMnO4 consumed)",
    additionalInfo: "Keep in a completely dark glass bottle. Do not allow contact with organic matter or reducing substances."
  },
  {
    id: "vs-5",
    name: "Acetic Acid, Double-Normal (2 N)",
    category: "Volumetric solutions",
    purpose: "Acid-Base Volumetric Reagent / Weak Acid",
    preparation: "Add 116 mL of glacial acetic acid to sufficient water to make 1000 mL after cooling to room temperature.",
    standardization: "Acetic acid may be standardized against a sodium hydroxide solution that recently has been standardized against a certified primary standard.",
    formula: "C2H4O2, 60.05 | 120.10 g in 1000 mL",
    additionalInfo: "All volumetric solutions, if practicable, are to be prepared, standardized, and used at the standard temperature of 25°C."
  },
  {
    id: "vs-6",
    name: "Ammonium Thiocyanate, Tenth-Normal (0.1 N)",
    category: "Volumetric solutions",
    purpose: "Precipitation Volumetric Titrant (Argentometry)",
    preparation: "Dissolve about 8 g of ammonium thiocyanate in 1000 mL of water, and standardize the solution as follows.",
    standardization: "Accurately measure about 30 mL of 0.1 N silver nitrate VS into a glass-stoppered flask. Dilute with 50 mL of water, then add 2 mL of nitric acid and 2 mL of ferric ammonium sulfate TS, and titrate with the ammonium thiocyanate solution to the first appearance of a red-brown color.",
    formula: "NH4SCN, 76.12 | 7.612 g in 1000 mL",
    additionalInfo: "If desirable, 0.1 N ammonium thiocyanate may be replaced by 0.1 N potassium thiocyanate where the former is directed in various tests and assays."
  },
  {
    id: "vs-7",
    name: "Bromine, Tenth-Normal (0.1 N)",
    category: "Volumetric solutions",
    purpose: "Halogen Volumetric Titrant",
    preparation: "Dissolve 3 g of potassium bromate and 15 g of potassium bromide in water to make 1000 mL, and standardize the solution as follows.",
    standardization: "Accurately measure about 25 mL of the solution into a 500-mL iodine flask, and dilute with 120 mL of water. Add 5 mL of hydrochloric acid, insert the stopper, and shake it gently. Add 5 mL of potassium iodide TS, again insert the stopper, shake, stand for 5 minutes, and titrate the liberated iodine with 0.1 N sodium thiosulfate VS, adding 3 mL of starch TS as endpoint is approached.",
    formula: "Br, 79.90 | 7.990 g in 1000 mL",
    additionalInfo: "Preserve in dark amber-colored, glass-stoppered bottles."
  },
  {
    id: "vs-8",
    name: "Ceric Ammonium Nitrate, Twentieth-Normal (0.05 N)",
    category: "Volumetric solutions",
    purpose: "Redox Volumetric Titrant (Cerimetry)",
    preparation: "Dissolve 2.75 g of ceric ammonium nitrate in 1 N nitric acid to obtain 100 mL of solution, and filter. Standardize as follows.",
    standardization: "Accurately measure 10 mL of freshly standardized 0.1 N ferrous ammonium sulfate VS into a flask, dilute with water to 100 mL, add 1 drop of nitrophenanthroline TS, and titrate with the ceric ammonium nitrate solution to a colorless endpoint.",
    formula: "Ce(NO3)4·2NH4NO3, 548.22 | 2.741 g in 100 mL",
    additionalInfo: "Store in tightly closed glass containers, protected from light."
  },
  {
    id: "vs-9",
    name: "Ceric Sulfate, Tenth-Normal (0.1 N)",
    category: "Volumetric solutions",
    purpose: "Redox Volumetric Titrant (Cerimetry)",
    preparation: "Use commercially available volumetric standard solution. Standardize as follows.",
    standardization: "Accurately weigh about 0.2 g of sodium oxalate, primary standard, dried for 2 hours at 105°C, and dissolve in 75 mL of water. Add, with stirring, 2 mL of sulfuric acid (previously mixed with 5 mL of water), mix well, add 10 mL of hydrochloric acid, heat to 70-75°C. Titrate with 0.1 N ceric sulfate to permanent slight yellow color.",
    formula: "Ce(SO4)2, 332.24 | 33.22 g in 1000 mL",
    additionalInfo: "Each 6.700 mg of sodium oxalate is equivalent to 1 mL of 0.1 N ceric sulfate."
  },
  {
    id: "vs-10",
    name: "Cupric Nitrate, Tenth-Normal (0.1 N)",
    category: "Volumetric solutions",
    purpose: "Metal Ion Complexation Titrant",
    preparation: "Dissolve 23.3 g of cupric nitrate 2.5 hydrate, or 24.2 g of the trihydrate, in water to make 1000 mL. Standardize as follows.",
    standardization: "Transfer 20.0 mL of the solution to a 250-mL beaker. Add 2 mL of 5 M sodium nitrate, 20 mL of ammonium acetate TS, and water to make 100 mL. Titrate with 0.05 M edetate disodium VS. Determine the endpoint potentiometrically using a cupric ion-double junction reference electrode system. Perform a blank.",
    formula: "Cu(NO3)2·2.5H2O, 232.59 | 23.26 g/L or Cu(NO3)2·3H2O, 241.60 | 24.16 g/L",
    additionalInfo: "Endpoint determined potentiometrically."
  },
  {
    id: "vs-11",
    name: "Standard Dichlorophenol-Indophenol Solution",
    category: "Volumetric solutions",
    purpose: "Vitamin C (Ascorbic Acid) Redox Titrant",
    preparation: "To 50 mg of 2,6-dichlorophenol–indophenol sodium (stored in desiccator over soda lime) add 50 mL of water containing 42 mg of sodium bicarbonate, shake, dilute to 200 mL. Filter into amber glass-stoppered bottle. Use within 3 days.",
    standardization: "Accurately weigh 50 mg of USP Ascorbic Acid RS, dissolve in metaphosphoric–acetic acids TS to make 50 mL. Transfer 2 mL of this to conical flask containing 5 mL of metaphosphoric–acetic acids TS, titrate rapidly with the indophenol solution to distinct rose-pink persisting for 5 seconds. Run blank on 7 mL TS + water.",
    formula: "2,6-dichlorophenol-indophenol sodium | Use within 3 days",
    additionalInfo: "Express the concentration of the standard solution in terms of its equivalent in mg of ascorbic acid."
  },
  {
    id: "vs-12",
    name: "Ferric Ammonium Sulfate, Tenth-Normal (0.1 N)",
    category: "Volumetric solutions",
    purpose: "Redox Volumetric Titrant",
    preparation: "Dissolve 50 g of ferric ammonium sulfate in a mixture of 300 mL of water and 6 mL of sulfuric acid, dilute with water to 1000 mL, and mix.",
    standardization: "Measure 40 mL into glass-stoppered flask, add 5 mL of hydrochloric acid, mix, and add a solution of 3 g of potassium iodide in 10 mL of water. Stopper, stand for 10 minutes, titrate liberated iodine with 0.1 N sodium thiosulfate VS, adding 3 mL of starch TS near endpoint. Correct with a blank.",
    formula: "FeNH4(SO4)2·12H2O, 482.19 | 48.22 g in 1000 mL",
    additionalInfo: "Store in tight containers, protected from light."
  },
  {
    id: "vs-13",
    name: "Ferrous Ammonium Sulfate, Tenth-Normal (0.1 N)",
    category: "Volumetric solutions",
    purpose: "Redox Volumetric Titrant (Reducing Agent)",
    preparation: "Dissolve 40 g of ferrous ammonium sulfate in cooled mixture of 40 mL sulfuric acid and 200 mL water, dilute to 1000 mL, and mix.",
    standardization: "On the day of use, measure 25 to 30 mL into a flask, add 2 drops of orthophenanthroline TS, and titrate with 0.1 N ceric sulfate VS until red color changes to pale blue.",
    formula: "Fe(NH4)2(SO4)2·6H2O, 392.14 | 39.21 g in 1000 mL",
    additionalInfo: "Must be standardized on the day of use due to gradual oxidation by air."
  },
  {
    id: "vs-14",
    name: "Hydrochloric Acid, Normal (1 N)",
    category: "Volumetric solutions",
    purpose: "Strong Acidic Titrant (Alkalimetry)",
    preparation: "Dilute 85 mL of hydrochloric acid with water to 1000 mL.",
    standardization: "Accurately weigh about 5.0 g of tromethamine dried at 105°C for 3 hours. Dissolve in 50 mL of water, add 2 drops of bromocresol green TS, titrate with 1 N HCl to pale yellow endpoint. Each 121.14 mg of tromethamine equivalent to 1 mL of 1 N HCl.",
    formula: "HCl, 36.46 | 36.46 g in 1000 mL",
    additionalInfo: "Acetic, hydrochloric, and sulfuric acids may be standardized against a sodium hydroxide solution that recently has been standardized against a certified primary standard."
  },
  {
    id: "vs-15",
    name: "Hydrochloric Acid, Half-Normal (0.5 N)",
    category: "Volumetric solutions",
    purpose: "Acidic Titrant (Alkalimetry)",
    preparation: "To a 1000-mL volumetric flask containing 40 mL of water slowly add 43 mL of hydrochloric acid. Cool, and add water to volume.",
    standardization: "Accurately weigh about 2.5 g of tromethamine dried at 105°C for 3 hours. Proceed as directed under Hydrochloric Acid, Normal (1 N), beginning with 'Dissolve in 50 mL of water.'",
    formula: "HCl, 36.46 | 18.23 g in 1000 mL",
    additionalInfo: "Standardized against primary standard tromethamine."
  },
  {
    id: "vs-16",
    name: "Hydrochloric Acid, Half-Normal (0.5 N) in Methanol",
    category: "Volumetric solutions",
    purpose: "Non-Aqueous Acidic Titrant",
    preparation: "To a 1000-mL volumetric flask containing 40 mL of water slowly add 43 mL of hydrochloric acid. Cool, and add methanol to volume.",
    standardization: "Accurately weigh about 2.5 g of tromethamine dried at 105°C for 3 hours. Proceed as directed under Hydrochloric Acid, Normal (1 N), beginning with 'Dissolve in 50 mL of water.'",
    formula: "HCl, 36.46 | 18.23 g in 1000 mL in Methanol",
    additionalInfo: "Frequently used for titrations of water-insoluble weak bases."
  },
  {
    id: "vs-17",
    name: "Hydrochloric Acid, Alcoholic, Tenth-Molar (0.1 M)",
    category: "Volumetric solutions",
    purpose: "Non-Aqueous Acidic Titrant",
    preparation: "Dilute 9.0 mL of hydrochloric acid to 1000 mL with aldehyde–free alcohol.",
    standardization: "Standardize against standard sodium hydroxide solution or standard basic compound.",
    formula: "HCl, 36.46 | Diluted with aldehyde-free alcohol",
    additionalInfo: "Aldehyde-free alcohol is used to prevent reaction or deterioration."
  },
  {
    id: "vs-18",
    name: "Iodine, Tenth-Normal (0.1 N)",
    category: "Volumetric solutions",
    purpose: "Redox Titrant (Iodimetry)",
    preparation: "Dissolve about 14 g of iodine in a solution of 36 g of potassium iodide in 100 mL of water, add 3 drops of hydrochloric acid, dilute with water to 1000 mL.",
    standardization: "Transfer 25.0 mL to a 250-mL flask, dilute with water to 100 mL, add 1 mL of 1 N HCl, titrate with 0.1 N sodium thiosulfate VS until pale yellow. Add 2 mL of starch TS, titrate until colorless.",
    formula: "I, 126.90 | 12.69 g in 1000 mL",
    additionalInfo: "Preserve in amber-colored, glass-stoppered bottles."
  },
  {
    id: "vs-19",
    name: "Iodine, Hundredth-Normal (0.01 N)",
    category: "Volumetric solutions",
    purpose: "Redox Titrant (Iodimetry - Dilute)",
    preparation: "Dissolve about 1.4 g of iodine in a solution of 3.6 g of potassium iodide in 100 mL of water, add 3 drops of hydrochloric acid, dilute with water to 1000 mL.",
    standardization: "Transfer 100.0 mL of iodine solution to a 250-mL flask, add 1 mL of 1 N HCl, titrate with 0.1 N sodium thiosulfate VS until pale yellow. Add 2 mL of starch TS, continue titrating until colorless.",
    formula: "I, 126.90 | 1.269 g in 1000 mL",
    additionalInfo: "Preserve in amber-colored, glass-stoppered bottles. Prepared and standardized fresh."
  },
  {
    id: "vs-20",
    name: "Lead Nitrate, Hundredth-Molar (0.01 M)",
    category: "Volumetric solutions",
    purpose: "Complexometric Titrant",
    preparation: "First prepare 0.1 M Lead Nitrate (33 g in 1000 mL). Standardize: To 20 mL of 0.1 M add 300 mL water, 50 mg Xylenol Orange Triturate (1:99 with KNO3), add methenamine until violet-pink, titrate with 0.1 M edetate disodium to yellow. Dilute 50.0 mL of this 0.1 M to 500.0 mL with water.",
    standardization: "Titrate 0.1 M Lead Nitrate with 0.05 M or 0.1 M edetate disodium VS to yellow endpoint, then dilute 1:10 quantitatively.",
    formula: "Pb(NO3)2, 331.21 | 3.312 g in 1000 mL",
    additionalInfo: "Uses Xylenol Orange Triturate consisting of 1 part xylenol orange and 99 parts potassium nitrate."
  },
  {
    id: "vs-21",
    name: "Lead Perchlorate, Tenth-Molar (0.1 M)",
    category: "Volumetric solutions",
    purpose: "Precipitation / Potentiometric Titrant",
    preparation: "Dissolve 46 g of lead perchlorate in water, and dilute with water to 1000.0 mL.",
    standardization: "Accurately weigh about 150 mg of sodium sulfate, previously dried at 105°C for 4 hours, and dissolve in 50 mL of water. Add 50 mL of water-formaldehyde mixture (1:1), stir 1 minute. Determine endpoint potentiometrically using lead ion selective electrode. Carry out a blank. Each 14.204 mg of sodium sulfate is equivalent to 1 mL of 0.1 M Pb(ClO4)2.",
    formula: "Pb(ClO4)2·3H2O, 460.15 | 46.01 g in 1000 mL",
    additionalInfo: "Endpoint is determined electrometrically."
  },
  {
    id: "vs-22",
    name: "Lead Perchlorate, Hundredth Molar (0.01 M)",
    category: "Volumetric solutions",
    purpose: "Precipitation Titrant (Dilute)",
    preparation: "Accurately pipet 100 mL of commercially available 0.1 M lead perchlorate solution into a 1000-mL volumetric flask, dilute with water to volume.",
    standardization: "Pipet 50 mL of prepared 0.01 M lead perchlorate into a 250-mL flask. Add 3 mL of aqueous hexamethylenetetramine (2 g in 100 mL) and 4 drops of 0.5% xylenol orange indicator. Titrate with 0.05 M edetate disodium VS to yellow endpoint.",
    formula: "Pb(ClO4)2, 406.10 | Diluted from 0.1 M standard",
    additionalInfo: "Omit alcohol if the sodium salt of xylenol orange is used for indicator."
  },
  {
    id: "vs-23",
    name: "Lithium Methoxide, Fiftieth-Normal (0.02 N) in Methanol",
    category: "Volumetric solutions",
    purpose: "Non-Aqueous Alkalimetry Volumetric Titrant",
    preparation: "Dissolve 0.12 g of freshly cut lithium metal in 150 mL of methanol, cooling the flask. When reaction is complete, add 850 mL of methanol, and mix. Store in reservoir of automatic buret protected from CO2 and moisture.",
    standardization: "Titrate against benzoic acid as described under Sodium Methoxide, Tenth-Normal (0.1 N) (in Toluene), but use only 100 mg of benzoic acid. Each 2.442 mg of benzoic acid is equivalent to 1 mL of 0.02 N lithium methoxide.",
    formula: "CH3LiO, 37.97 | 759.6 mg in 1000 mL",
    additionalInfo: "Restandardize the solution frequently."
  },
  {
    id: "vs-24",
    name: "Lithium Methoxide, Tenth-Normal (0.1 N) in Chlorobenzene",
    category: "Volumetric solutions",
    purpose: "Non-Aqueous Alkalimetry Volumetric Titrant",
    preparation: "Dissolve 500 mg of freshly cut lithium metal in 150 mL of methanol, cooling the flask. When reaction is complete, add 850 mL of chlorobenzene. If cloudy, add methanol to clarify.",
    standardization: "Titrate against benzoic acid as described under Sodium Methoxide, Tenth-Normal (0.1 N) (in Toluene).",
    formula: "CH3OLi, 37.97 | 3.798 g in 1000 mL in Chlorobenzene",
    additionalInfo: "Restandardize the solution frequently."
  },
  {
    id: "vs-25",
    name: "Lithium Methoxide, Tenth-Normal (0.1 N) in Methanol",
    category: "Volumetric solutions",
    purpose: "Non-Aqueous Alkalimetry Volumetric Titrant",
    preparation: "Dissolve 500 mg of freshly cut lithium metal in 150 mL of methanol, cooling the flask. When reaction is complete, add 850 mL of methanol. If cloudy, add methanol to clarify.",
    standardization: "Titrate against benzoic acid as described under Sodium Methoxide, Tenth-Normal (0.1 N) (in Toluene).",
    formula: "CH3OLi, 37.97 | 3.798 g in 1000 mL in Methanol",
    additionalInfo: "Restandardize the solution frequently."
  },
  {
    id: "vs-26",
    name: "Lithium Methoxide, Tenth-Normal (0.1 N) in Toluene",
    category: "Volumetric solutions",
    purpose: "Non-Aqueous Alkalimetry Volumetric Titrant",
    preparation: "Dissolve 500 mg of freshly cut lithium metal in 150 mL of methanol, cooling the flask. When reaction is complete, add 850 mL of toluene. If cloudy, add methanol to clarify.",
    standardization: "Titrate against benzoic acid as described under Sodium Methoxide, Tenth-Normal (0.1 N) (in Toluene).",
    formula: "CH3OLi, 37.97 | 3.798 g in 1000 mL in Toluene",
    additionalInfo: "Restandardize the solution frequently."
  },
  {
    id: "vs-27",
    name: "Mercuric Nitrate, Tenth-Molar (0.1 M)",
    category: "Volumetric solutions",
    purpose: "Complexometric Titrant (Mercurimetry)",
    preparation: "Dissolve about 35 g of mercuric nitrate in a mixture of 5 mL of nitric acid and 500 mL of water, and dilute with water to 1000 mL.",
    standardization: "Transfer about 20 mL of the solution to a conical flask, add 2 mL of nitric acid and 2 mL of ferric ammonium sulfate TS. Cool to below 20°C, and titrate with 0.1 N ammonium thiocyanate VS to the first appearance of a permanent brownish color.",
    formula: "Hg(NO3)2, 324.60 | 32.46 g in 1000 mL",
    additionalInfo: "Crucial to cool below 20°C to achieve accurate end point."
  },
  {
    id: "vs-28",
    name: "Oxalic Acid, Tenth-Normal (0.1 N)",
    category: "Volumetric solutions",
    purpose: "Redox / Acid-Base Volumetric Titrant",
    preparation: "Dissolve 6.45 g of oxalic acid in water to make 1000 mL.",
    standardization: "Standardize by titration against freshly standardized 0.1 N potassium permanganate VS as directed under Potassium Permanganate, Tenth-Normal (0.1 N).",
    formula: "H2C2O4·2H2O, 126.07 | 6.303 g in 1000 mL",
    additionalInfo: "Preserve in glass-stoppered bottles, protected from light."
  },
  {
    id: "vs-29",
    name: "Perchloric Acid, Tenth-Normal (0.1 N) (in Glacial Acetic Acid)",
    category: "Volumetric solutions",
    purpose: "Non-Aqueous Strong Acidic Titrant",
    preparation: "Mix 8.5 mL of perchloric acid with 500 mL of glacial acetic acid and 21 mL of acetic anhydride, cool, and dilute with glacial acetic acid to 1000 mL. Or mix 11 mL of 60% perchloric acid with 500 mL of glacial acetic acid and 30 mL of acetic anhydride, cool, dilute to 1000 mL. Stand 1 day, verify water content (0.02% to 0.5% water, if >0.5% add acetic anhydride, if 0% add water).",
    standardization: "Accurately weigh about 700 mg of potassium biphthalate (KHP), dried at 120°C for 2 hours, and dissolve in 50 mL of glacial acetic acid. Add 2 drops of crystal violet TS, titrate with perchloric acid until violet changes to blue-green. Deduct blank volume of glacial acetic acid. Each 20.42 mg of KHP is equivalent to 1 mL of 0.1 N perchloric acid.",
    formula: "HClO4, 100.46 | 10.05 g in 1000 mL",
    additionalInfo: "Ensure water content resides between 0.02% and 0.5% to ensure freedom from acetic anhydride."
  },
  {
    id: "vs-30",
    name: "Perchloric Acid, Tenth-Normal (0.1 N) in Dioxane",
    category: "Volumetric solutions",
    purpose: "Non-Aqueous Acidic Titrant",
    preparation: "Mix 8.5 mL of perchloric acid with sufficient dioxane to make 1000 mL.",
    standardization: "Accurately weigh about 700 mg of potassium biphthalate, previously crushed lightly and dried at 120°C for 2 hours, and dissolve in 50 mL of glacial acetic acid. Add 2 drops of crystal violet TS, and titrate with the perchloric acid solution until the violet color changes to bluish green. Carry out a blank determination.",
    formula: "HClO4, 100.46 | Diluted in Dioxane",
    additionalInfo: "Alternate perchloric acid titrant prepared in dioxane solvent instead of acetic acid."
  },
  {
    id: "vs-31",
    name: "Potassium Arsenite, Tenth-Normal (0.1 N)",
    category: "Volumetric solutions",
    purpose: "Redox Reducing Titrant",
    preparation: "Dissolve 4.9455 g of arsenic trioxide primary standard, previously dried at 105°C for 1 hour, in 75 mL of 1 N potassium hydroxide. Add 40 g of potassium bicarbonate, dissolved in about 200 mL of water, and dilute with water to 1000.0 mL.",
    standardization: "Primary standard preparation (calculated directly from the mass of primary standard arsenic trioxide).",
    formula: "KAsO2, 146.02 | 7.301 g in 1000 mL",
    additionalInfo: "Normality is determined directly by the weight of primary standard arsenic trioxide dissolved."
  },
  {
    id: "vs-32",
    name: "Potassium Bromate, Tenth-Normal (0.1 N)",
    category: "Volumetric solutions",
    purpose: "Oxidizing / Bromination Titrant",
    preparation: "Dissolve 2.784 g of potassium bromate in water to make 1000 mL, and standardize the solution as follows.",
    standardization: "Transfer about 40 mL of the solution to a glass-stoppered flask, add 3 g of potassium iodide, and 3 mL of hydrochloric acid. Stand for 5 minutes, titrate liberated iodine with 0.1 N sodium thiosulfate VS, adding 3 mL of starch TS near endpoint. Correct with blank.",
    formula: "KBrO3, 167.00 | 2.784 g in 1000 mL",
    additionalInfo: "Highly stable standard oxidizer solution."
  },
  {
    id: "vs-33",
    name: "Potassium Bromide-Bromate, Tenth-Normal (0.1 N)",
    category: "Volumetric solutions",
    purpose: "In Situ Brominating Titrant",
    preparation: "Dissolve 2.78 g of potassium bromate (KBrO3) and 12.0 g of potassium bromide (KBr) in water, and dilute with water to 1000 mL.",
    standardization: "Standardize by the procedure set forth for Potassium Bromate, Tenth-Normal (0.1 N).",
    formula: "KBr/KBrO3 mixture",
    additionalInfo: "In acidic solution, bromide and bromate react to release free bromine quantitatively."
  },
  {
    id: "vs-34",
    name: "Potassium Dichromate, Tenth-Normal (0.1 N)",
    category: "Volumetric solutions",
    purpose: "Redox Volumetric Titrant (Dichromate)",
    preparation: "Dissolve about 5 g of potassium dichromate in 1000 mL of water. Standardize as follows.",
    standardization: "Transfer 25.0 mL to a glass-stoppered 500-mL flask, add 2 g of potassium iodide (free from iodate), dilute with 200 mL of water, add 5 mL of hydrochloric acid, stand for 10 minutes in the dark, and titrate liberated iodine with 0.1 N sodium thiosulfate VS, adding 3 mL of starch TS near endpoint. Perform blank.",
    formula: "K2Cr2O7, 294.18 | 4.903 g in 1000 mL",
    additionalInfo: "Provides extremely stable titer factor."
  },
  {
    id: "vs-35",
    name: "Potassium Ferricyanide, Twentieth-Molar (0.05 M)",
    category: "Volumetric solutions",
    purpose: "Oxidizing Volumetric Titrant",
    preparation: "Dissolve about 17 g of potassium ferricyanide in water to make 1000 mL. Standardize as follows.",
    standardization: "Transfer 50.0 mL of this solution to a glass-stoppered, 500-mL flask, dilute with 50 mL of water, add 10 mL of potassium iodide TS and 10 mL of dilute hydrochloric acid, and stand for 1 minute. Add 15 mL of zinc sulfate solution (1 in 10), and titrate the liberated iodine with 0.1 N sodium thiosulfate VS, adding 3 mL of starch TS near endpoint.",
    formula: "K3Fe(CN)6, 329.24 | 16.46 g in 1000 mL",
    additionalInfo: "Protect from light, and restandardize before use."
  },
  {
    id: "vs-36",
    name: "Potassium Hydroxide, Normal (1 N)",
    category: "Volumetric solutions",
    purpose: "Alkaline Volumetric Titrant (Alkalimetry)",
    preparation: "Dissolve 68 g of potassium hydroxide in about 950 mL of water. Add a freshly prepared saturated solution of barium hydroxide until no more precipitate forms. Shake thoroughly, stand overnight in stoppered bottle. Decant clear supernatant or filter in tight polyolefin bottle.",
    standardization: "Standardize by the procedure set forth for Sodium Hydroxide, Normal (1 N).",
    formula: "KOH, 56.11 | 56.11 g in 1000 mL",
    additionalInfo: "Barium hydroxide precipitates carbonate impurities to yield a highly pure, carbonate-free base."
  },
  {
    id: "vs-37",
    name: "Potassium Hydroxide, Alcoholic, Half-Normal (0.5 N)",
    category: "Volumetric solutions",
    purpose: "Non-Aqueous Alkalimetry Volumetric Titrant",
    preparation: "Dissolve about 34 g of potassium hydroxide in 20 mL of water, and add aldehyde-free alcohol to make 1000 mL. Stand in tightly stoppered bottle for 24 hours. Decant clear supernatant.",
    standardization: "Accurately measure about 25 mL of 0.5 N hydrochloric acid VS. Dilute with 50 mL of water, add 2 drops of phenolphthalein TS, and titrate with the alcoholic potassium hydroxide solution until a permanent, pale pink color is produced.",
    formula: "KOH, 56.11 | 28.06 g in 1000 mL in Alcohol",
    additionalInfo: "Store in tightly stoppered bottles, protected from light."
  },
  {
    id: "vs-38",
    name: "Potassium Hydroxide, Alcoholic, Tenth-Molar (0.1 M)",
    category: "Volumetric solutions",
    purpose: "Non-Aqueous Alkalimetry Volumetric Titrant",
    preparation: "Dilute 20 mL of 0.5 M alcoholic potassium hydroxide to 100.0 mL with aldehyde-free alcohol.",
    standardization: "Standardized by dilution factor or titrating against standardized acid.",
    formula: "KOH, 56.11 | Diluted with aldehyde-free alcohol",
    additionalInfo: "Restandardize frequently. Protect from air CO2."
  },
  {
    id: "vs-39",
    name: "Potassium Hydroxide, Methanolic, Tenth-Normal (0.1 N)",
    category: "Volumetric solutions",
    purpose: "Non-Aqueous Alkalimetry Volumetric Titrant",
    preparation: "Dissolve about 6.8 g of potassium hydroxide in 4 mL of water, and add methanol to make 1000 mL. Stand in tightly stoppered bottle for 24 hours. Decant clear supernatant.",
    standardization: "Accurately measure about 25 mL of 0.1 N hydrochloric acid VS. Dilute with 50 mL of water, add 2 drops of phenolphthalein TS, and titrate with the methanolic potassium hydroxide solution until a permanent, pale pink color is produced.",
    formula: "KOH, 56.11 | 5.612 g in 1000 mL in Methanol",
    additionalInfo: "Store in tightly stoppered bottles, protected from light."
  },
  {
    id: "vs-40",
    name: "Potassium Iodate, Twentieth-Molar (0.05 M)",
    category: "Volumetric solutions",
    purpose: "Oxidizing Volumetric Titrant (Iodometry)",
    preparation: "Dissolve 10.700 g of potassium iodate, previously dried at 110°C to constant weight, in water to make 1000.0 mL.",
    standardization: "Primary standard preparation (calculated directly from the mass of primary standard potassium iodate).",
    formula: "KIO3, 214.00 | 10.70 g in 1000 mL",
    additionalInfo: "Highly stable primary standard reagent."
  },
  {
    id: "vs-41",
    name: "Silver Nitrate, Tenth-Normal (0.1 N)",
    category: "Volumetric solutions",
    purpose: "Argentometric Precipitation Titrant",
    preparation: "Dissolve about 17.5 g of silver nitrate in 1000 mL of water, and standardize the solution as follows.",
    standardization: "Transfer about 100 mg, accurately weighed, of reagent-grade sodium chloride, dried at 110°C for 2 hours, to a 150-mL beaker, dissolve in 5 mL of water, and add 5 mL of acetic acid, 50 mL of methanol, and about 0.5 mL of eosin Y TS. Stir, preferably with a magnetic stirrer, and titrate with silver nitrate.",
    formula: "AgNO3, 169.87 | 16.99 g in 1000 mL",
    additionalInfo: "Uses eosin Y adsorption indicator. Keep protected from light in amber glass bottles."
  },
  {
    id: "vs-42",
    name: "Sodium Arsenite, Twentieth-Molar (0.05 M)",
    category: "Volumetric solutions",
    purpose: "Redox Reducing Volumetric Titrant",
    preparation: "Transfer 4.9455 g of arsenic trioxide, pulverized and dried at 100°C to constant weight, to a 1000-mL volumetric flask, dissolve in 40 mL of 1 N sodium hydroxide, and add 1 N sulfuric acid or 1 N hydrochloric acid until neutral or only slightly acid to litmus. Add 30 g of sodium bicarbonate, dilute with water to volume, and mix.",
    standardization: "Primary standard preparation from pure arsenic trioxide.",
    formula: "NaAsO2, 129.91 | 6.496 g in 1000 mL",
    additionalInfo: "Highly toxic substance. Handle with precautions."
  },
  {
    id: "vs-43",
    name: "Sodium Hydroxide, Normal (1 N)",
    category: "Volumetric solutions",
    purpose: "Alkaline Volumetric Titrant (Alkalimetry)",
    preparation: "Dissolve 162 g of sodium hydroxide in 150 mL of carbon dioxide-free water, cool to room temperature, and filter. Transfer 54.5 mL of clear filtrate to a tight, polyolefin container, dilute with carbon dioxide-free water to 1000 mL.",
    standardization: "Accurately weigh about 5 g of potassium biphthalate, crushed lightly and dried at 120°C for 2 hours, and dissolve in 75 mL of carbon dioxide-free water. Add 2 drops of phenolphthalein TS, titrate with the sodium hydroxide solution to the production of a permanent pink color. Each 204.2 mg is equivalent to 1 mL of 1 N NaOH.",
    formula: "NaOH, 40.00 | 40.00 g in 1000 mL",
    additionalInfo: "Prepare solutions of lower concentration (e.g., 0.1 N, 0.01 N) by quantitatively diluting accurately measured volumes of 1 N with carbon dioxide-free water. Restandardize frequently."
  },
  {
    id: "vs-44",
    name: "Sodium Hydroxide, Alcoholic, Tenth-Normal (0.1 N)",
    category: "Volumetric solutions",
    purpose: "Non-Aqueous Alkalimetry Volumetric Titrant",
    preparation: "To 250 mL of alcohol add 2 mL of a 50% (w/w) solution of sodium hydroxide.",
    standardization: "Dissolve about 200 mg of benzoic acid, accurately weighed, in 10 mL of alcohol and 2 mL of water. Add 2 drops of phenolphthalein TS, and titrate with the alcoholic sodium hydroxide solution until a permanent pale pink color is produced.",
    formula: "NaOH, 40.00 | Diluted in Ethanol",
    additionalInfo: "Prepare freshly and store in tight container."
  },
  {
    id: "vs-45",
    name: "Sodium Methoxide, Tenth-Normal (0.1 N) (in Toluene)",
    category: "Volumetric solutions",
    purpose: "Non-Aqueous Alkalimetry Volumetric Titrant",
    preparation: "Cool in ice-water 150 mL of methanol in a 1000-mL volumetric flask, add in small portions about 2.5 g of freshly cut sodium metal. When metal dissolved, add toluene to make 1000 mL, and mix. To eliminate turbidity, add methanol (25 to 30 mL) until clear.",
    standardization: "Accurately weigh about 400 mg of primary standard benzoic acid, dissolve in 80 mL of DMF. Add 3 drops of a 1 in 100 solution of thymol blue in DMF, titrate with sodium methoxide to blue endpoint. Correct for blank of DMF. Each 12.21 mg of benzoic acid is equivalent to 1 mL of 0.1 N sodium methoxide.",
    formula: "CH3ONa, 54.02 | 5.402 g in 1000 mL",
    additionalInfo: "Restandardize the solution frequently. Store in buret reservoir protected from CO2 and moisture."
  },
  {
    id: "vs-46",
    name: "Sodium Methoxide, Half-Normal (0.5 N) in Methanol",
    category: "Volumetric solutions",
    purpose: "Non-Aqueous Alkalimetry Volumetric Titrant",
    preparation: "Weigh 11.5 g of freshly cut sodium metal, cut into small cubes. Place 0.5 mL of anhydrous methanol in round-bottom 250-mL flask, add 1 sodium cube. Connect water condenser, slowly add 250 mL of anhydrous methanol in portions. Connect drying tube, cool. Transfer to 1-L volumetric flask, dilute with anhydrous methanol to volume, mix.",
    standardization: "Accurately measure about 20 mL of freshly standardized 1 N hydrochloric acid VS into a 250-mL conical flask, add 0.25 mL of phenolphthalein TS, and titrate with the sodium methoxide solution to the first appearance of a permanent pink color.",
    formula: "CH3ONa, 54.02 | 27.01 g in 1000 mL",
    additionalInfo: "Handle metallic sodium with extreme care. Keep under anhydrous conditions."
  },
  {
    id: "vs-47",
    name: "Sodium Nitrite, Tenth-Molar (0.1 M)",
    category: "Volumetric solutions",
    purpose: "Diazotization / Volumetric Titrant",
    preparation: "Dissolve 7.5 g of sodium nitrite in water to make 1000 mL, and standardize the solution as follows.",
    standardization: "Accurately weigh about 500 mg of USP Sulfanilamide RS, dried at 105°C for 3 hours. Add 20 mL HCl and 50 mL water, stir to dissolve, cool to 15°C. Titrate slowly with sodium nitrite keeping buret tip below surface, stir gently. Use electrometric endpoint (platinum-calomel or platinum-platinum) or specified indicator. Each 17.22 mg of sulfanilamide is equivalent to 1 mL of 0.1000 M sodium nitrite.",
    formula: "NaNO2, 69.00 | 6.900 g in 1000 mL",
    additionalInfo: "Maintain temperature around 15°C. Below endpoint, add in 0.1-mL portions and wait 1 minute."
  },
  {
    id: "vs-48",
    name: "Sodium Tetraphenylboron, Fiftieth-Molar (0.02 M)",
    category: "Volumetric solutions",
    purpose: "Precipitation Titrant",
    preparation: "Dissolve an amount of sodium tetraphenylboron, equivalent to 6.845 g of NaB(C6H5)4, in water to make 1000 mL. Standardize the solution as follows.",
    standardization: "Pipet two 75-mL portions into separate beakers, add 1 mL acetic acid and 25 mL water. Add slowly 25 mL of potassium biphthalate solution (1 in 20), stand for 2 hours. Filter one mixture, wash with cold water, shake with 50 mL water for 30 mins, filter to use as saturated wash. Filter second mixture through tared crucible, wash with saturated wash solution, dry at 105°C. Each g of precipitate equivalent to 955.1 mg of sodium tetraphenylboron.",
    formula: "NaB(C6H5)4, 342.22 | 6.845 g in 1000 mL",
    additionalInfo: "Prepare this solution just before use as it deteriorates."
  },
  {
    id: "vs-49",
    name: "Sodium Thiosulfate, Tenth-Normal (0.1 N)",
    category: "Volumetric solutions",
    purpose: "Redox Volumetric Titrant (Iodometry)",
    preparation: "Dissolve about 26 g of sodium thiosulfate and 200 mg of sodium carbonate in 1000 mL of recently boiled and cooled water. Standardize as follows.",
    standardization: "Accurately weigh about 210 mg of primary standard potassium dichromate, pulverized and dried at 120°C for 4 hours, dissolve in 100 mL of water in glass-stoppered 500-mL flask. Add 3 g KI, 2 g NaHCO3, and 5 mL HCl. Stopper gently, stand in dark for exactly 10 minutes. Rinse, titrate liberated iodine with sodium thiosulfate until yellowish green, add 3 mL starch TS, continue titration until blue is discharged. Perform blank.",
    formula: "Na2S2O3·5H2O, 248.19 | 24.82 g in 1000 mL",
    additionalInfo: "Sodium carbonate acts as a preservative to prevent acid-catalyzed decomposition and bacterial growth. Restandardize weekly if stability data is absent."
  },
  {
    id: "vs-50",
    name: "Sulfuric Acid, Half-Normal (0.5 N) in Alcohol",
    category: "Volumetric solutions",
    purpose: "Non-Aqueous Acidic Titrant",
    preparation: "Add slowly, with stirring, 13.9 mL of sulfuric acid to a sufficient quantity of dehydrated alcohol to make 1000 mL. Cool, and standardize.",
    standardization: "Standardize against tromethamine as described under Hydrochloric Acid, Half-Normal (0.5 N) in Methanol.",
    formula: "H2SO4, 98.08 | 24.52 g in 1000 mL",
    additionalInfo: "Non-aqueous acid-base titrations of organic bases."
  },
  {
    id: "vs-51",
    name: "Sulfuric Acid, Normal (1 N)",
    category: "Volumetric solutions",
    purpose: "Acid-Base Volumetric Titrant (Acidimetry)",
    preparation: "Add slowly, with stirring, 30 mL of sulfuric acid to about 1020 mL of water, allow to cool to 25°C.",
    standardization: "Determine the normality by titration against tromethamine as described under Hydrochloric Acid, Normal (1 N).",
    formula: "H2SO4, 98.08 | 49.04 g in 1000 mL",
    additionalInfo: "Highly stable mineral acid titrant."
  },
  {
    id: "vs-52",
    name: "Tetrabutylammonium Hydroxide, Tenth-Normal (0.1 N)",
    category: "Volumetric solutions",
    purpose: "Non-Aqueous Alkalimetry Volumetric Titrant (Very Strong Base)",
    preparation: "Dissolve 40 g of tetra-n-butylammonium iodide in 90 mL of anhydrous methanol. Ice bath, add 20 g of powdered silver oxide, agitate vigorously for 60 mins. Centrifuge to test for iodide. If positive, add 2 g silver oxide, stand 30 mins. Filter. Rinse with toluene. Dilute with 3 vol toluene / 1 vol methanol to 1000 mL. Flush with dry, CO2-free nitrogen. Alternatively, dilute commercial solution in methanol with 4 vol toluene / 1 vol methanol.",
    standardization: "Dissolve about 400 mg of primary standard benzoic acid in 80 mL of DMF, add 3 drops of 1 in 100 thymol blue in DMF, titrate to blue endpoint with tetrabutylammonium hydroxide using carbon dioxide absorption trap. Perform blank. Each mL equivalent to 12.21 mg of benzoic acid.",
    formula: "(C4H9)4NOH, 259.47 | 25.95 g in 1000 mL",
    additionalInfo: "Discard after 60 days. Protect from carbon dioxide and moisture."
  },
  {
    id: "vs-53",
    name: "Tetrabutylammonium Hydroxide in Methanol/Isopropyl Alcohol, 0.1 N",
    category: "Volumetric solutions",
    purpose: "Non-Aqueous Alkalimetry Volumetric Titrant",
    preparation: "Prepare as described for Tetrabutylammonium Hydroxide, Tenth-Normal (0.1 N) using isopropyl alcohol instead of toluene, and standardize as described. Alternatively, dilute commercial solution in methanol with 4 volumes of anhydrous isopropyl alcohol.",
    standardization: "Standardize against primary standard benzoic acid in DMF as described.",
    formula: "(C4H9)4NOH in Methanol/Isopropanol",
    additionalInfo: "Useful alternative for compounds where toluene is not a suitable solvent."
  },
  {
    id: "vs-54",
    name: "Tetramethylammonium Bromide, Tenth-Molar (0.1 M)",
    category: "Volumetric solutions",
    purpose: "Argentometric Precipitation Titrant",
    preparation: "Dissolve 15.41 g of tetramethylammonium bromide in water to make 1000 mL, and standardize the solution as follows.",
    standardization: "Transfer about 40 mL of the solution to a beaker, add 10 mL of diluted nitric acid and 50.0 mL of 0.1 N silver nitrate VS, and mix. Add 2 mL of ferric ammonium sulfate TS, and titrate the excess silver nitrate with 0.1 N ammonium thiocyanate VS.",
    formula: "(CH3)4NBr, 154.05 | 15.41 g in 1000 mL",
    additionalInfo: "Employs back-titration of silver nitrate with thiocyanate."
  },
  {
    id: "vs-55",
    name: "Tetramethylammonium Chloride, Tenth-Molar (0.1 M)",
    category: "Volumetric solutions",
    purpose: "Argentometric Precipitation Titrant",
    preparation: "Dissolve 10.96 g of tetramethylammonium chloride in water to make 1000 mL, and standardize the solution as follows.",
    standardization: "Transfer about 40 mL of the solution to a flask, add 10 mL of diluted nitric acid and 50.0 mL of 0.1 N silver nitrate VS, and mix. Add 5 mL of nitrobenzene and 2 mL of ferric ammonium sulfate TS, shake, and titrate the excess silver nitrate with 0.1 N ammonium thiocyanate VS.",
    formula: "(CH3)4NCl, 109.60 | 10.96 g in 1000 mL",
    additionalInfo: "Nitrobenzene is added to coat the silver chloride precipitate to prevent reaction during back-titration."
  },
  {
    id: "vs-56",
    name: "Titanium Trichloride, Tenth-Normal (0.1 N)",
    category: "Volumetric solutions",
    purpose: "Strong Reducing Volumetric Titrant",
    preparation: "Add 75 mL of titanium trichloride solution (1 in 5) to 75 mL of hydrochloric acid, dilute to 1000 mL, and mix.",
    standardization: "Place about 40 mL of 0.1 N ferric ammonium sulfate VS in titration flask, pass in rapid stream of CO2 to remove air. Add TiCl3 from buret until near endpoint, add 5 mL of ammonium thiocyanate TS, continue titration until colorless.",
    formula: "TiCl3, 154.23 | 15.42 g in 1000 mL",
    additionalInfo: "Apparatus: Store in reservoir of closed-system titration apparatus in hydrogen atmosphere. All joints must be airtight."
  },
  {
    id: "vs-57",
    name: "Zinc Sulfate, Twentieth-Molar (0.05 M)",
    category: "Volumetric solutions",
    purpose: "Complexometric Back-Titration Reagent",
    preparation: "Dissolve 14.4 g of zinc sulfate in water to make 1 L. Standardize the solution as follows.",
    standardization: "Accurately measure about 10 mL of 0.05 M edetate disodium VS into a 125-mL conical flask, and add 10 mL of acetic acid–ammonium acetate buffer TS, 50 mL of alcohol, and 2 mL of dithizone TS. Titrate with the zinc sulfate solution to a clear, rose-pink color.",
    formula: "ZnSO4·7H2O, 287.56 | 14.4 g in 1000 mL",
    additionalInfo: "Uses dithizone indicator to transition from green-blue to rose-pink."
  },
  // Test Solutions (TS) from the provided document
  {
    id: "ts-1",
    name: "Acetaldehyde TS",
    category: "Test Solutions",
    purpose: "Qualitative chemical aldehyde tests and reaction verification",
    preparation: "Mix 4 mL of acetaldehyde, 3 mL of alcohol, and 1 mL of water. Prepare this solution fresh.",
    standardization: "Prepared fresh. Colorimetric test confirms reactivity.",
    formula: "Prepare on day of use. Readily oxidizes.",
    additionalInfo: "Unstable for long storage. Always handle under a well-ventilated fume hood."
  },
  {
    id: "ts-2",
    name: "Acetate Buffer TS",
    category: "Test Solutions",
    purpose: "pH buffering systems for analysis (pH 5.9 - 6.0)",
    preparation: "Dissolve 320 g of ammonium acetate in 500 mL of water, add 5 mL of glacial acetic acid, dilute with water to 1000.0 mL, and mix.",
    standardization: "Verify pH using a calibrated pH meter. Must be between 5.9 and 6.0.",
    formula: "pH range: 5.9 - 6.0",
    additionalInfo: "Excellent buffering capacity for heavy metal testing and enzymatic reaction studies."
  },
  {
    id: "ts-3",
    name: "Acetic Acid, Glacial, TS",
    category: "Test Solutions",
    purpose: "Non-aqueous titrations and highly acidic reaction medium",
    preparation: "Determine water content of glacial acetic acid. If water is > 0.05%, add acetic anhydride, stand overnight. If < 0.02%, add water. Target water content must be between 0.02% and 0.05%.",
    standardization: "Assay target: Water content must reside precisely between 0.02% and 0.05% via Karl Fischer titration.",
    formula: "CH3COOH (anhydrous target)",
    additionalInfo: "Extremely corrosive. Avoid direct contact. Protect from atmospheric moisture ingress."
  },
  {
    id: "ts-4",
    name: "Acetic Acid–Ammonium Acetate Buffer TS",
    category: "Test Solutions",
    purpose: "Sulfate limit tests and lead determination buffer",
    preparation: "Dissolve 77.1 g of ammonium acetate in water, add 57 mL of glacial acetic acid, and dilute with water to 1000 mL.",
    standardization: "Confirm buffering action under compendial specification guidelines.",
    formula: "Ammonium Acetate Buffer Mixture",
    additionalInfo: "Highly stable buffer solution when stored in clean borosilicate glass."
  },
  {
    id: "ts-5",
    name: "Acetone, Buffered, TS",
    category: "Test Solutions",
    purpose: "Specialized metal extraction indicators and chelations",
    preparation: "Dissolve 8.15 g of sodium acetate and 42 g of sodium chloride in 100 mL of water. Add 68 mL of 0.1 N hydrochloric acid and 150 mL of acetone. Dilute with water to 500 mL.",
    standardization: "Buffered acetone reaction medium.",
    formula: "Acetone with sodium acetate/sodium chloride/HCl",
    additionalInfo: "Highly volatile. Keep container tightly sealed and store in a cool, spark-free safety cabinet."
  },
  {
    id: "ts-6",
    name: "Acid Ferric Chloride TS",
    category: "Test Solutions",
    purpose: "Colorimetric phenol reaction reagent and specific glycoside tests",
    preparation: "Mix 60 mL of glacial acetic acid with 5 mL of sulfuric acid, add 1 mL of ferric chloride TS, mix, and cool.",
    standardization: "Oxidative test solution.",
    formula: "Acidified FeCl3 with acetic and sulfuric acid",
    additionalInfo: "Prepare carefully by pouring sulfuric acid slowly into glacial acetic acid under an ice bath."
  },
  {
    id: "ts-7",
    name: "Albumen TS",
    category: "Test Solutions",
    purpose: "Protein precipitation verification and test assay standard",
    preparation: "Carefully separate the white from the yolk of a strictly fresh hen's egg. Shake the white with 100 mL of water until mixed. Filter.",
    standardization: "Prepare fresh. Biological reactivity decreases rapidly.",
    formula: "Aqueous Egg Albumin",
    additionalInfo: "Limited stability. Prepare fresh on the day of use."
  },
  {
    id: "ts-8",
    name: "Alcohol–Phenol TS",
    category: "Test Solutions",
    purpose: "Boric acid and micro-chemical identification tests",
    preparation: "Dissolve 780 mg of phenol in alcohol to make 100 mL.",
    standardization: "Standardized weight measurement.",
    formula: "Ethanolic Phenol Solution",
    additionalInfo: "Avoid skin contact. Store in light-resistant glass container."
  },
  {
    id: "ts-9",
    name: "Amaranth TS",
    category: "Test Solutions",
    purpose: "Indicator for titrations with bromate solutions",
    preparation: "Dissolve 20 mg of amaranth in 10 mL of water.",
    standardization: "Color verification: must produce a deep red color.",
    formula: "Aqueous Amaranth solution",
    additionalInfo: "Store in well-closed containers, protected from high temperatures."
  },
  {
    id: "ts-10",
    name: "Aminonaphtholsulfonic Acid TS",
    category: "Test Solutions",
    purpose: "Reducing agent for phosphorus and phosphate colorimetric determinations",
    preparation: "Mix 5 g of sodium sulfite, 94.3 g of sodium bisulfite, and 700 mg of 1,2,4-aminonaphtholsulfonic acid. Dissolve 1.5 g of mixture in 10 mL of water.",
    standardization: "Prepare fresh on the day of use.",
    formula: "Dry mixture active in aqueous solution",
    additionalInfo: "Unstable in dissolved form. Keep dry mixture tightly sealed in dark container."
  },
  {
    id: "ts-11",
    name: "Ammonia–Ammonium Chloride Buffer TS",
    category: "Test Solutions",
    purpose: "Buffer for EDTA titrations at alkaline pH 10.0",
    preparation: "Dissolve 67.5 g of ammonium chloride in water, add 570 mL of ammonium hydroxide, and dilute with water to 1000 mL.",
    standardization: "Check pH. It should be approximately 10.0.",
    formula: "Ammonia-Ammonium Chloride Buffer",
    additionalInfo: "Essential for maintaining alkaline pH during hardness, zinc, or calcium complexations."
  },
  {
    id: "ts-12",
    name: "Ammonia–Cyanide TS",
    category: "Test Solutions",
    purpose: "Heavy metals (Lead) colorimetric extraction and masking agent",
    preparation: "Dissolve 2 g of potassium cyanide in 15 mL of ammonium hydroxide, and dilute with water to 100 mL.",
    standardization: "Assigned reagent standard.",
    formula: "Potassium Cyanide in Ammoniacal Solution",
    additionalInfo: "POISONOUS! Handle with extreme caution. Do not acidify under any circumstance (prevents HCN gas)."
  },
  {
    id: "ts-13",
    name: "Ammonia TS",
    category: "Test Solutions",
    purpose: "Alkalizing medium for chemical assays and silver-limit tests",
    preparation: "Prepare by diluting 350 mL of stronger Ammonia Water with water to make 1000 mL. Contains between 9.5% and 10.5% NH3.",
    standardization: "Confirm concentration (9.5% to 10.5% NH3) if needed.",
    formula: "Diluted Ammonium Hydroxide",
    additionalInfo: "Store in tightly closed, alkali-resistant containers in a cool place."
  },
  {
    id: "ts-14",
    name: "Ammonia TS, Alcoholic",
    category: "Test Solutions",
    purpose: "Alkaloid assays and non-aqueous base reactions",
    preparation: "Saturate alcohol with ammonia gas. Specific gravity about 0.80. Contains between 9% and 11% NH3.",
    standardization: "Verify NH3 content (9% to 11%).",
    formula: "Ammonia in Ethanol",
    additionalInfo: "Store in alkali-resistant glass in a refrigerator. Toxic and highly volatile."
  },
  {
    id: "ts-15",
    name: "Ammoniacal Potassium Ferricyanide TS",
    category: "Test Solutions",
    purpose: "Cyanide limit and pharmaceutical identification tests",
    preparation: "Dissolve 2 g of potassium ferricyanide in 75 mL of water, add 25 mL of ammonium hydroxide, and mix.",
    standardization: "Potassium Ferricyanide test solution.",
    formula: "K3Fe(CN)6 in diluted ammonia",
    additionalInfo: "Prepare fresh. Keep protected from strong light."
  },
  {
    id: "ts-16",
    name: "Ammonium Acetate TS",
    category: "Test Solutions",
    purpose: "General chemical buffer and HPLC mobile phase additive",
    preparation: "Dissolve 10 g of ammonium acetate in water to make 100 mL.",
    standardization: "Reagent grade assay verification.",
    formula: "CH3COONH4 (10% w/v)",
    additionalInfo: "Store in cool place. Prone to micro-organism growth over long storage."
  },
  {
    id: "ts-17",
    name: "Ammonium Carbonate TS",
    category: "Test Solutions",
    purpose: "Slightly alkaline precipitating agent and buffer",
    preparation: "Dissolve 20 g of ammonium carbonate and 20 mL of ammonia TS in water to make 100 mL.",
    standardization: "Compendial basic salt test.",
    formula: "Ammonium Carbonate in Ammonia TS",
    additionalInfo: "Keep container tightly closed as ammonium carbonate loses carbon dioxide and ammonia."
  },
  {
    id: "ts-18",
    name: "Ammonium Chloride TS",
    category: "Test Solutions",
    purpose: "Reagent for separating groups in qualitative inorganic analysis",
    preparation: "Dissolve 10.5 g of ammonium chloride in water to make 100 mL.",
    standardization: "Reagent grade verification.",
    formula: "NH4Cl (10.5% w/v)",
    additionalInfo: "Highly stable aqueous reagent solution."
  },
  {
    id: "ts-19",
    name: "Ammonium Chloride–Ammonium Hydroxide TS",
    category: "Test Solutions",
    purpose: "High pH precipitation and complexation buffering",
    preparation: "Mix equal volumes of water and ammonium hydroxide, and saturate with ammonium chloride.",
    standardization: "Saturated ammonium chloride system.",
    formula: "Saturated NH4Cl in aqueous ammonia",
    additionalInfo: "Always keep stoppered. Strong ammonia odor."
  },
  {
    id: "ts-20",
    name: "Ammonium Molybdate TS",
    category: "Test Solutions",
    purpose: "Phosphate identification and limits",
    preparation: "Dissolve 6.5 g of molybdic acid in 14 mL of water and 14.5 mL of ammonium hydroxide. Cool, add slowly to 32 mL of nitric acid and 40 mL of water. Stand for 48 hours and filter.",
    standardization: "Verified by reaction with dibasic sodium phosphate TS (must yield immediate yellow precipitate).",
    formula: "Acidic Ammonium Molybdate solution",
    additionalInfo: "Deteriorates upon standing. Use only the clear supernatant if a precipitate forms. Store in dark."
  },
  {
    id: "ts-21",
    name: "Ammonium Oxalate TS",
    category: "Test Solutions",
    purpose: "Calcium identification and precipitation test reagent",
    preparation: "Dissolve 3.5 g of ammonium oxalate in water to make 100 mL.",
    standardization: "Reagent grade verification.",
    formula: "(NH4)2C2O4 (3.5% w/v)",
    additionalInfo: "Produces heavy white calcium oxalate precipitate with soluble calcium."
  },
  {
    id: "ts-22",
    name: "Ammonium Phosphate, Dibasic, TS",
    category: "Test Solutions",
    purpose: "Magnesium identification and buffer systems",
    preparation: "Dissolve 13 g of dibasic ammonium phosphate in water to make 100 mL.",
    standardization: "Reagent standard.",
    formula: "(NH4)2HPO4 (13% w/v)",
    additionalInfo: "Commonly referred to as Ammonium Phosphate TS."
  },
  {
    id: "ts-23",
    name: "Ammonium Polysulfide TS",
    category: "Test Solutions",
    purpose: "Inorganic qualitative analysis separating sulfide precipitate groups",
    preparation: "Saturate ammonium sulfide TS with sulfur.",
    standardization: "Yellow liquid reagent.",
    formula: "(NH4)2Sx (polysulfide solution)",
    additionalInfo: "Extremely strong sulfur odor. Keep in tightly closed glass. Use in fume hood."
  },
  {
    id: "ts-24",
    name: "Ammonium Reineckate TS",
    category: "Test Solutions",
    purpose: "Precipitant for primary/secondary amines and alkaloids",
    preparation: "Shake 500 mg of ammonium reineckate with 20 mL of water frequently during 1 hour, and filter.",
    standardization: "Use within 2 days.",
    formula: "NH4[Cr(NCS)4(NH3)2] in water",
    additionalInfo: "Unstable in solution. Must be prepared fresh and stored cold."
  },
  {
    id: "ts-25",
    name: "Ammonium Sulfide TS",
    category: "Test Solutions",
    purpose: "Heavy metal limit test and sulfide precipitation",
    preparation: "Saturate ammonia TS with hydrogen sulfide by bubbling H2S gas for 1 minute. Prepare fresh.",
    standardization: "Unstable for use if abundant precipitate of sulfur is present.",
    formula: "(NH4)2S",
    additionalInfo: "Highly unstable. Clean, clear solution is required. Must be freshly prepared."
  },
  {
    id: "ts-26",
    name: "Ammonium Thiocyanate TS",
    category: "Test Solutions",
    purpose: "Iron identification test (red complex marker)",
    preparation: "Dissolve 8 g of ammonium thiocyanate in water to make 100 mL.",
    standardization: "Standardized concentration.",
    formula: "NH4SCN (8% w/v)",
    additionalInfo: "Highly sensitive to iron. Gives blood-red thiocyanogen complex."
  },
  {
    id: "ts-27",
    name: "Ammonium Vanadate TS",
    category: "Test Solutions",
    purpose: "Identification tests for alkaloids and organic compounds",
    preparation: "Dissolve 2.5 g of ammonium vanadate in 500 mL of boiling water, cool, and add 20 mL of nitric acid. Dilute with water to 1 L.",
    standardization: "Reagent grade.",
    formula: "NH4VO3 in nitric acid",
    additionalInfo: "Store in polyethylene containers to avoid silicon contamination from glass."
  },
  {
    id: "ts-28",
    name: "Anthrone TS",
    category: "Test Solutions",
    purpose: "Colorimetric carbohydrate/sugar detection reagent",
    preparation: "Within 12 hours of use, dissolve 35 mg of anthrone in hot mixture of 35 mL water and 65 mL sulfuric acid. Cool to room temperature and filter through glass wool. Stand for 30 minutes before use.",
    standardization: "Highly unstable. Color development test with glucose.",
    formula: "Anthrone in concentrated sulfuric acid",
    additionalInfo: "Must use within 12 hours. Highly corrosive."
  },
  {
    id: "ts-29",
    name: "Antimony Trichloride TS",
    category: "Test Solutions",
    purpose: "Vitamin A and D colorimetric assay marker (Carr-Price test)",
    preparation: "Dissolve 20 g of antimony trichloride in chloroform to make 100 mL. Filter if necessary.",
    standardization: "Visual color confirmation reagent.",
    formula: "SbCl3 in chloroform",
    additionalInfo: "Very corrosive, moisture-sensitive. Handle with dry apparatus under a fume hood."
  },
  {
    id: "ts-30",
    name: "Barium Nitrate TS",
    category: "Test Solutions",
    purpose: "Precipitating agent for sulfate identification assays",
    preparation: "Dissolve 6.5 g of barium nitrate in water to make 100 mL.",
    standardization: "Reagent grade.",
    formula: "Ba(NO3)2 (6.5% w/v)",
    additionalInfo: "Provides nitrate ion counterpart to traditional barium chloride tests."
  },
  {
    id: "ts-31",
    name: "Biuret Reagent TS",
    category: "Test Solutions",
    purpose: "Colorimetric protein determination (Biuret reaction)",
    preparation: "Dissolve 1.5 g of cupric sulfate and 6.0 g of potassium sodium tartrate in 500 mL of water. Add 300 mL of carbonate-free 10% NaOH. Dilute with same NaOH to 1000 mL.",
    standardization: "Standardized protein test complex.",
    formula: "Alkaline Copper Tartrate reagent",
    additionalInfo: "Store in alkali-resistant plastic container."
  },
  {
    id: "ts-32",
    name: "Blue Tetrazolium TS",
    category: "Test Solutions",
    purpose: "Reducing sugar and steroid colorimetric detection",
    preparation: "Dissolve 500 mg of blue tetrazolium in alcohol to make 100 mL.",
    standardization: "Compendial indicator.",
    formula: "Blue Tetrazolium in Ethanol",
    additionalInfo: "Keep protected from light."
  },
  {
    id: "ts-33",
    name: "Brilliant Blue G TS",
    category: "Test Solutions",
    purpose: "Protein assay indicator (Bradford method)",
    preparation: "Transfer 25 mg of brilliant blue G to a 100-mL volumetric flask, add 12.5 mL of alcohol and 25 mL of phosphoric acid, dilute with water to volume.",
    standardization: "Dye binding reagent standard.",
    formula: "Coomassie Brilliant Blue in acidic alcohol",
    additionalInfo: "Store in dark amber bottle. Mix well before using."
  },
  {
    id: "ts-34",
    name: "Bromine TS",
    category: "Test Solutions",
    purpose: "Unsaturation and qualitative oxidation test reagent",
    preparation: "Agitate 2 to 3 mL of bromine with 100 mL of cold water in a glass-stoppered bottle. Lubricate stopper with petrolatum. Store cold.",
    standardization: "Bromine water saturation test.",
    formula: "Saturated Bromine Water (Br2)",
    additionalInfo: "Extremely hazardous fumes. Use only under highly efficient chemical fume hoods. Store cold."
  },
  {
    id: "ts-35",
    name: "Bromine–Sodium Acetate TS",
    category: "Test Solutions",
    purpose: "Specialized bromination of organic compounds",
    preparation: "Dissolve 100 g of sodium acetate in 1000 mL of glacial acetic acid, add 50 mL of bromine, and mix.",
    standardization: "Standard preparation.",
    formula: "Bromine in buffered acetic acid",
    additionalInfo: "Extremely corrosive and fumes. Handle in fume hood."
  },
  {
    id: "ts-36",
    name: "p-Bromoaniline TS",
    category: "Test Solutions",
    purpose: "Deoxypentose sugar detection and specialized assays",
    preparation: "Add 8 g of p-bromoaniline to 380 mL of thiourea-saturated glacial acetic acid, 10 mL of 20% NaCl, 5 mL of 5% oxalic acid, and 5 mL of 10% dibasic sodium phosphate in low-actinic glass.",
    standardization: "Use within 7 days.",
    formula: "p-Bromoaniline mixture",
    additionalInfo: "Protect from light. Stand overnight before first use."
  },
  {
    id: "ts-37",
    name: "Calcium Hydroxide TS",
    category: "Test Solutions",
    purpose: "Carbon dioxide gas detection (milky precipitation)",
    preparation: "Use Calcium Hydroxide Topical Solution (Saturated solution of calcium hydroxide in water).",
    standardization: "Compendial topical solution standard.",
    formula: "Ca(OH)2 (aq)",
    additionalInfo: "Absorbs CO2 from air, forming calcium carbonate film. Keep tightly closed."
  },
  {
    id: "ts-38",
    name: "Calcium Sulfate TS",
    category: "Test Solutions",
    purpose: "Qualitative precipitation for insoluble sulfate groups",
    preparation: "A saturated solution of calcium sulfate in water.",
    standardization: "Saturated solution.",
    formula: "CaSO4 (aq, saturated)",
    additionalInfo: "Stable reagent, low solubility."
  },
  {
    id: "ts-39",
    name: "Ceric Ammonium Nitrate TS",
    category: "Test Solutions",
    purpose: "Alcohol qualitative identification indicator",
    preparation: "Dissolve 6.25 g of ceric ammonium nitrate in 10 mL of 0.25 N nitric acid. Use within 3 days.",
    standardization: "Use within 3 days.",
    formula: "(NH4)2Ce(NO3)6 in dilute HNO3",
    additionalInfo: "Prone to degradation. Keep cold and tightly closed."
  },
  {
    id: "ts-40",
    name: "Chloral Hydrate TS",
    category: "Test Solutions",
    purpose: "Microscopic plant tissue clearing and botanical assaying",
    preparation: "Dissolve 50 g of chloral hydrate in a mixture of 15 mL of water and 10 mL of glycerin.",
    standardization: "Refractive clearing agent.",
    formula: "Chloral Hydrate aqueous glycerin solution",
    additionalInfo: "Controlled substance. Handle with appropriate licensing and locked storage."
  },
  {
    id: "ts-41",
    name: "Chlorine TS",
    category: "Test Solutions",
    purpose: "Halogen exchange and qualitative extraction identification tests",
    preparation: "A saturated solution of chlorine in water. Fill small light-resistant containers completely. Store cold and dark.",
    standardization: "Prepare fresh for full strength.",
    formula: "Chlorine Water (Cl2)",
    additionalInfo: "Deteriorates very rapidly. Highly toxic gas released. Store cold."
  },
  {
    id: "ts-42",
    name: "Chromotropic Acid TS",
    category: "Test Solutions",
    purpose: "Formaldehyde colorimetric trace determination",
    preparation: "Dissolve 50 mg of chromotropic acid or its disodium salt in 100 mL of 75% sulfuric acid.",
    standardization: "Colorimetric validation.",
    formula: "Chromotropic Acid in 75% H2SO4",
    additionalInfo: "Very corrosive. Acid dilution must be performed with extreme caution."
  },
  {
    id: "ts-43",
    name: "Cobalt–Uranyl Acetate TS",
    category: "Test Solutions",
    purpose: "Sodium identification reagent (precipitant)",
    preparation: "Dissolve 40 g of uranyl acetate in acetic acid/water. Dissolve 200 g of cobaltous acetate in acetic acid/water. Mix while warm, stand at 20°C for 2 hours, filter.",
    standardization: "Sodium precipitating capability.",
    formula: "Cobalt Uranyl Acetate mixture",
    additionalInfo: "Uranyl salts are radioactive. Handle and dispose in accordance with nuclear regulatory guidelines."
  },
  {
    id: "ts-44",
    name: "Cobaltous Chloride TS",
    category: "Test Solutions",
    purpose: "USP color matching and comparison solution standard",
    preparation: "Dissolve 2 g of cobaltous chloride in 1 mL of hydrochloric acid and water to make 100 mL.",
    standardization: "Spectrophotometrically verified standard color.",
    formula: "CoCl2 in dilute HCl",
    additionalInfo: "Commonly used in preparation of colorimetric standards."
  },
  {
    id: "ts-45",
    name: "Congo Red TS",
    category: "Test Solutions",
    purpose: "Acid-base and dye indicators (pH 3.0 to 5.0)",
    preparation: "Dissolve 500 mg of congo red in a mixture of 10 mL of alcohol and 90 mL of water.",
    standardization: "Blue-violet (acid) to red (alkaline) transition.",
    formula: "Congo Red aqueous-ethanolic solution",
    additionalInfo: "Dermatotoxic. Avoid skin contact."
  },
  {
    id: "ts-46",
    name: "Crystal Violet TS",
    category: "Test Solutions",
    purpose: "Non-aqueous basic titration indicator",
    preparation: "Dissolve 100 mg of crystal violet in 10 mL of glacial acetic acid.",
    standardization: "Deep purple to emerald green transition in non-aqueous acid titrations.",
    formula: "Crystal violet in anhydrous acetic acid",
    additionalInfo: "Excellent indicator for weak bases titrated with perchloric acid."
  },
  {
    id: "ts-47",
    name: "Cupric Acetate TS",
    category: "Test Solutions",
    purpose: "Specific identification of reducing monosaccharides",
    preparation: "Dissolve 100 mg of cupric acetate in water with a few drops of acetic acid. Dilute to 100 mL.",
    standardization: "Reagent grade verification.",
    formula: "Cu(CH3COO)2 in dilute acetic acid",
    additionalInfo: "Weakly acidic copper salt solution."
  },
  {
    id: "ts-48",
    name: "Cupric Acetate TS, Stronger",
    category: "Test Solutions",
    purpose: "Monosaccharide vs disaccharide reduction differentiator (Barfoed's reagent)",
    preparation: "Dissolve 13.3 g of cupric acetate in a mixture of 195 mL of water and 5 mL of acetic acid.",
    standardization: "Sugar reduction testing.",
    formula: "Concentrated Cupric Acetate solution",
    additionalInfo: "Also known as Barfoed's Reagent."
  },
  {
    id: "ts-49",
    name: "Cupric-Ammonium Sulfate TS",
    category: "Test Solutions",
    purpose: "Specialized qualitative coordination complex tests",
    preparation: "Add ammonia TS dropwise to cupric sulfate TS until precipitate is almost dissolved. Decant clear supernatant. Prepare fresh.",
    standardization: "Prepare fresh.",
    formula: "[Cu(NH3)4]SO4 (aq)",
    additionalInfo: "Must be prepared fresh as ammonia slowly volatilizes."
  },
  {
    id: "ts-50",
    name: "Cupric Citrate TS",
    category: "Test Solutions",
    purpose: "Qualitative reduction sugars reagent",
    preparation: "Dissolve 25 g of cupric sulfate, 50 g of citric acid, and 144 g of anhydrous sodium carbonate in water to 1000 mL.",
    standardization: "Compendial sugar tests.",
    formula: "Copper Citrate complex solution",
    additionalInfo: "Highly stable reagent compared to alkaline tartrates."
  },
  {
    id: "ts-51",
    name: "Cupric Citrate TS, Alkaline",
    category: "Test Solutions",
    purpose: "Reducing sugar determination (Benedict's qualitative reagent)",
    preparation: "Dissolve sodium citrate and anhydrous sodium carbonate in water. Separately dissolve cupric sulfate. Add copper solution slowly to the alkaline citrate solution with constant stirring. Dilute to 1000 mL.",
    standardization: "Verified by reaction with glucose (yields green-yellow-red copper oxide precipitate).",
    formula: "Alkaline Copper Citrate Solution",
    additionalInfo: "Also known as Benedict's Qualitative Reagent."
  },
  {
    id: "ts-52",
    name: "Cupric Iodide TS, Alkaline",
    category: "Test Solutions",
    purpose: "Standard glucose quantitative determination medium",
    preparation: "Dissolve cupric sulfate. Separately dissolve sodium carbonate, sodium bicarbonate, potassium sodium tartrate. Mix slowly, add potassium iodide, anhydrous sodium sulfate, potassium iodate and dilute to 1000 mL.",
    standardization: "Standard reactive sugar buffer.",
    formula: "Alkaline Copper Tartrate with Iodate/Iodide",
    additionalInfo: "Store in well-sealed containers to prevent iodine oxidation."
  },
  {
    id: "ts-53",
    name: "Cupric Oxide, Ammoniated, TS",
    category: "Test Solutions",
    purpose: "Cellulose solvent and copper coordination complexes (Schweitzer's Reagent)",
    preparation: "Precipitate copper hydroxide from cupric sulfate using NaOH. Wash precipitate free of sulfate. Dissolve wet precipitate in minimum amount of ammonia TS.",
    standardization: "Cellulose solubility validation.",
    formula: "Schweitzer's Reagent",
    additionalInfo: "Precipitate must be kept wet throughout. Highly alkaline ammoniacal copper complex."
  },
  {
    id: "ts-54",
    name: "Cupric Sulfate TS",
    category: "Test Solutions",
    purpose: "General cupric ion testing and biuret protein assays",
    preparation: "Dissolve 12.5 g of cupric sulfate in water to make 100 mL.",
    standardization: "Equivalent to approx. 0.5 M CuSO4.",
    formula: "CuSO4 (12.5% w/v)",
    additionalInfo: "Provides characteristic deep blue color upon excess ammonia complexation."
  },
  {
    id: "ts-55",
    name: "Cupric Tartrate TS, Alkaline",
    category: "Test Solutions",
    purpose: "Standard reducing sugar identification (Fehling's Solution)",
    preparation: "Copper Solution A: 34.66 g cupric sulfate crystals in water to 500 mL. Alkaline Solution B: 173 g potassium sodium tartrate and 50 g sodium hydroxide in water to 500 mL. Mix equal volumes immediately prior to use.",
    standardization: "Mix equal volumes of A and B at time of use.",
    formula: "Fehling's Solution (A + B)",
    additionalInfo: "Solutions A and B must be stored in separate, tightly sealed, alkali-resistant containers."
  },
  {
    id: "ts-56",
    name: "Delafield's Hematoxylin TS",
    category: "Test Solutions",
    purpose: "Biological tissue staining and endocrine histological marker",
    preparation: "Mix saturated ammonium alum (A) with hematoxylin in alcohol (B). Stand 4 days. Filter. Add glycerin and methanol (C). Stand in warm place for 6 weeks until dark-colored.",
    standardization: "Histological staining verification.",
    formula: "Complex alum-hematoxylin solution",
    additionalInfo: "Store in tightly stoppered bottles. Keep away from direct light to avoid over-oxidation."
  },
  {
    id: "ts-57",
    name: "Diazobenzenesulfonic Acid TS",
    category: "Test Solutions",
    purpose: "Tyrosine and histidine color development marker (Pauly's reaction)",
    preparation: "Warm 1.57 g of sulfanilic acid in water and HCl. Cool to 15°C, add slowly 6.5 mL of 10% sodium nitrite with constant stirring. Dilute with water to 100 mL.",
    standardization: "Diazo reactive standard.",
    formula: "Diazotized Sulfanilic Acid",
    additionalInfo: "Prepare fresh. Keep ice-cooled to prevent explosion or thermal decay."
  },
  {
    id: "ts-58",
    name: "Dichlorofluorescein TS",
    category: "Test Solutions",
    purpose: "Adsorption indicator in halide argentometric titrations (Fajans method)",
    preparation: "Dissolve 100 mg of dichlorofluorescein in 60 mL of alcohol, add 2.5 mL of 0.1 N sodium hydroxide, mix, and dilute with water to 100 mL.",
    standardization: "Halide titration color change.",
    formula: "Dichlorofluorescein ethanolic sodium salt",
    additionalInfo: "Gives sharp color transition from greenish-yellow suspension to pink precipitate."
  },
  {
    id: "ts-59",
    name: "Dicyclohexylamine Acetate TS",
    category: "Test Solutions",
    purpose: "Steroid and steroid ester identification and isolation",
    preparation: "Mix dicyclohexylamine in acetone. Add acetic acid. Recrystallize precipitate in ice. Dissolve 300 mg of recrystallized salt in 6 volumes of chloroform and 4 volumes of water-saturated ether. Use immediately.",
    standardization: "Use immediately.",
    formula: "Dicyclohexylammonium Acetate in chloroform/ether",
    additionalInfo: "Extremely volatile organic phase. Highly flammable. Handle in fume hood."
  },
  {
    id: "ts-60",
    name: "2,7-Dihydroxynaphthalene TS",
    category: "Test Solutions",
    purpose: "Glycolic acid and formaldehyde colorimetric trace testing",
    preparation: "Dissolve 100 mg of 2,7-dihydroxynaphthalene in 1000 mL of sulfuric acid, and stand until yellow color disappears.",
    standardization: "Discard if solution is excessively dark.",
    formula: "2,7-Dihydroxynaphthalene in H2SO4",
    additionalInfo: "Stable for approximately 1 month if stored in a dark bottle."
  },
  {
    id: "ts-61",
    name: "Diiodofluorescein TS",
    category: "Test Solutions",
    purpose: "Adsorption indicator for iodide argentometric titrations",
    preparation: "Dissolve 500 mg of diiodofluorescein in a mixture of 75 mL of alcohol and 30 mL of water.",
    standardization: "Iodide endpoint color indicator.",
    formula: "Diiodofluorescein in alcohol-water",
    additionalInfo: "Excellent indicator to select iodide in the presence of other halides."
  },
  {
    id: "ts-62",
    name: "p-Dimethylaminobenzaldehyde TS",
    category: "Test Solutions",
    purpose: "Ehrlich's reagent for detecting pyrroles, amines, and alkaloids",
    preparation: "Dissolve 125 mg of p-dimethylaminobenzaldehyde in cooled sulfuric acid (65% v/v), add 0.05 mL ferric chloride TS.",
    standardization: "Use within 7 days.",
    formula: "Ehrlich's acid reagent",
    additionalInfo: "Use within 7 days. Corrosive acid reagent."
  },
  {
    id: "ts-63",
    name: "Dinitrophenylhydrazine TS",
    category: "Test Solutions",
    purpose: "Carbonyl group (aldehydes and ketones) qualitative precipitant",
    preparation: "Mix water and sulfuric acid, cool. Add 2 g of 2,4-dinitrophenylhydrazine, shake until dissolved. Add 35 mL of water, mix, cool, and filter.",
    standardization: "Forms distinct hydrazone orange precipitate.",
    formula: "2,4-DNPH in sulfuric acid",
    additionalInfo: "Corrosive. Always wear gloves. Precipitate is explosive when dry."
  },
  {
    id: "ts-64",
    name: "Diphenylamine TS",
    category: "Test Solutions",
    purpose: "Nitrate and oxidizers trace indicator (intense blue color)",
    preparation: "Dissolve 1.0 g of diphenylamine in 100 mL of sulfuric acid. The solution should be colorless.",
    standardization: "Nitrate trace verification.",
    formula: "(C6H5)2NH in sulfuric acid",
    additionalInfo: "Must be completely colorless. Highly corrosive."
  },
  {
    id: "ts-65",
    name: "Diphenylcarbazone TS",
    category: "Test Solutions",
    purpose: "Chloride determination (endpoint indicator for mercurimetric titrations)",
    preparation: "Dissolve 1 g of crystalline diphenylcarbazone in 75 mL of alcohol, dilute to 100 mL.",
    standardization: "Visual violet-blue transition.",
    formula: "Diphenylcarbazone in Ethanol",
    additionalInfo: "Store in a brown bottle to prevent sunlight deterioration."
  },
  {
    id: "ts-66",
    name: "Dithizone TS",
    category: "Test Solutions",
    purpose: "Trace heavy metals spectrophotometric analysis (Lead, Zinc)",
    preparation: "Dissolve 25.6 mg of dithizone in 100 mL of alcohol. Store cold.",
    standardization: "Use within 2 months.",
    formula: "Diphenylthiocarbazone in Ethanol",
    additionalInfo: "Extremely sensitive to trace zinc from glassware. Use acid-washed glassware."
  },
  {
    id: "ts-67",
    name: "Dragendorff's TS",
    category: "Test Solutions",
    purpose: "Alkaloid qualitative spot test and TLC spray reagent",
    preparation: "Mix bismuth subnitrate in acetic acid/water (A). Dissolve potassium iodide in water (B). Mix equal portions to obtain stock. For TS: mix 10 mL stock, 20 mL acetic acid, dilute to 100 mL.",
    standardization: "Visual orange-red alkaloid complex.",
    formula: "Potassium Bismuth Iodide solution",
    additionalInfo: "Stock solution is stable for several months in a dark bottle. Reagent TS must be mixed fresh."
  },
  {
    id: "ts-68",
    name: "Edetate Disodium TS",
    category: "Test Solutions",
    purpose: "Metal complexation wash and trace metal chelating system",
    preparation: "Dissolve 1 g of edetate disodium in 950 mL of water, add 50 mL of alcohol, and mix.",
    standardization: "Chelating wash solution.",
    formula: "Diluted Na2EDTA",
    additionalInfo: "Highly stable reagent."
  },
  {
    id: "ts-69",
    name: "Eosin Y TS",
    category: "Test Solutions",
    purpose: "Halide argentometric adsorption indicator (Fajans method)",
    preparation: "Dissolve 50 mg of eosin Y in 10 mL of water.",
    standardization: "Adsorption indicator.",
    formula: "Eosin Y aqueous solution",
    additionalInfo: "Particularly useful for bromide and iodide titrations."
  },
  {
    id: "ts-70",
    name: "Eriochrome Black TS",
    category: "Test Solutions",
    purpose: "EDTA titration indicator for calcium/magnesium",
    preparation: "Dissolve 200 mg of eriochrome black T and 2 g of hydroxylamine hydrochloride in methanol to make 50 mL.",
    standardization: "Wine-red to blue transition validation.",
    formula: "EBT in Methanol",
    additionalInfo: "Hydroxylamine hydrochloride serves as stabilizer. Keep refrigerated."
  },
  {
    id: "ts-71",
    name: "Eriochrome Cyanine TS",
    category: "Test Solutions",
    purpose: "Aluminium colorimetric determination reagent",
    preparation: "Dissolve 750 mg of eriochrome cyanine R in 200 mL of water, add 25 g of NaCl, 25 g of ammonium nitrate, 2 mL of nitric acid, dilute with water to 1000 mL.",
    standardization: "Aluminium reactive standard.",
    formula: "Eriochrome Cyanine R mixture",
    additionalInfo: "Store in well-stoppered bottles. Keeps for several months."
  },
  {
    id: "ts-72",
    name: "Ferric Ammonium Sulfate TS",
    category: "Test Solutions",
    purpose: "Volhard argentometric titration endpoint indicator",
    preparation: "Dissolve 8 g of ferric ammonium sulfate in water to make 100 mL.",
    standardization: "Assumed ferric indicator (reacts with thiocyanate to form deep blood-red complex).",
    formula: "NH4Fe(SO4)2 (8% w/v)",
    additionalInfo: "Provides clear reddish-brown endpoint detection."
  },
  {
    id: "ts-73",
    name: "Ferroin TS",
    category: "Test Solutions",
    purpose: "Redox titration indicator (cerimetry / dichromate)",
    preparation: "Dissolve 0.7 g of ferrous sulfate and 1.76 g of o-phenanthroline monohydrochloride monohydrate in water to 100 mL.",
    standardization: "Redox potential color change (red to pale blue).",
    formula: "[Fe(o-phen)3]SO4 (aq)",
    additionalInfo: "Excellent redox indicator with extremely sharp and reversible color transition."
  },
  {
    id: "ts-74",
    name: "Ferrous Sulfate TS",
    category: "Test Solutions",
    purpose: "Reducing agent and nitrate identification (ring test)",
    preparation: "Dissolve 8 g of clear crystals of ferrous sulfate in 100 mL of recently boiled and thoroughly cooled water. Prepare fresh.",
    standardization: "Prepare fresh.",
    formula: "FeSO4 (8% w/v, fresh)",
    additionalInfo: "Oxygen in air readily oxidizes ferrous to ferric. Must be prepared fresh."
  },
  {
    id: "ts-75",
    name: "Ferrous Sulfate, Acid, TS",
    category: "Test Solutions",
    purpose: "Nitrate ring tests and special reduction tests",
    preparation: "Dissolve 7 g of ferrous sulfate in 90 mL of recently boiled and cooled water, add sulfuric acid to 100 mL. Prepare immediately before use.",
    standardization: "Prepare immediately prior to use.",
    formula: "FeSO4 with sulfuric acid",
    additionalInfo: "Prepared immediately prior to use to minimize air oxidation."
  },
  {
    id: "ts-76",
    name: "Folin-Ciocalteu Phenol TS",
    category: "Test Solutions",
    purpose: "Total protein (Lowry method) and total phenolic compound assays",
    preparation: "Reflux sodium tungstate, sodium molybdate, phosphoric acid, and HCl for 10 hours. Add lithium sulfate and bromine. Boil to expel excess bromine. Dilute to 1 L and filter. Dilute 1:1 with water before use.",
    standardization: "Check reactivity against standard bovine serum albumin.",
    formula: "Phosphomolybdic-phosphotungstic acid mixture",
    additionalInfo: "Filtrate must have no greenish tint. Dilute 1:5 for Lowry assay protein determinations."
  },
  {
    id: "ts-77",
    name: "Fuchsin–Pyrogallol TS",
    category: "Test Solutions",
    purpose: "Sulfite and sulphur dioxide detection in pharmaceuticals",
    preparation: "Dissolve 100 mg of basic fuchsin in boiled water. Cool, add 2 mL of saturated sodium bisulfite, stand 3 hours. Add 0.9 mL of HCl, stand overnight. Add 100 mg of pyrogallol, dilute to 100 mL.",
    standardization: "Reagent grade color validation.",
    formula: "Fuchsin-Pyrogallol sulfited solution",
    additionalInfo: "Store in amber glass in refrigerator to maintain stability."
  },
  {
    id: "ts-78",
    name: "Fuchsin–Sulfurous Acid TS",
    category: "Test Solutions",
    purpose: "Aldehyde limit tests (Schiff's Reagent)",
    preparation: "Dissolve 200 mg of basic fuchsin in 120 mL of hot water. Cool, add 2 g of anhydrous sodium sulfite in 20 mL of water, add 2 mL of HCl. Dilute to 200 mL, stand for 1 hour. Prepare fresh.",
    standardization: "Prepare fresh. Discolors upon aldehyde interaction.",
    formula: "Schiff's Reagent",
    additionalInfo: "Must be completely colorless or faint straw-colored. Discard if pink color develops during storage."
  },
  {
    id: "ts-79",
    name: "Gastric Fluid, Simulated, TS",
    category: "Test Solutions",
    purpose: "In vitro tablet dissolution and drug solubility evaluation",
    preparation: "Dissolve 2.0 g of NaCl and 3.2 g of purified porcine pepsin in 7.0 mL of hydrochloric acid and water to 1000 mL.",
    standardization: "pH must measure approximately 1.2. Pepsin activity 800 - 2500 units/mg.",
    formula: "Hydrochloric Acid simulated stomach medium",
    additionalInfo: "Store cold. Warm to 37°C immediately before dissolution tests."
  },
  {
    id: "ts-80",
    name: "Gelatin TS",
    category: "Test Solutions",
    purpose: "Corticotropin Injection biological assay standard",
    preparation: "Dissolve 340 g of Type A gelatin in water to 1000 mL. Autoclave at 115°C for 30 minutes. Cool, add 10 g of phenol and 1000 mL of water.",
    standardization: "Corticotropin standard assay reagent.",
    formula: "Buffered Acid-Precursor Gelatin",
    additionalInfo: "Store in tight containers in a refrigerator to avoid microbial contamination."
  },
  {
    id: "ts-81",
    name: "Glucose Oxidase–Chromogen TS",
    category: "Test Solutions",
    purpose: "Glucose enzymatic determination (Inulin assay)",
    preparation: "Solution containing 0.5 µmol 4-aminoantipyrine, 22.0 µmol sodium p-hydroxybenzoate, >= 7.0 units glucose oxidase, >= 0.5 units peroxidase per mL, pH 7.0 ± 0.1.",
    standardization: "Must yield linear response curve with glucose standards.",
    formula: "Enzymatic chromogenic cocktail",
    additionalInfo: "Enzymes are highly heat-sensitive. Store frozen or refrigerated."
  },
  {
    id: "ts-82",
    name: "Glycerin Base TS",
    category: "Test Solutions",
    purpose: "Heavy metals qualitative test buffering and extraction",
    preparation: "To 200 g of glycerin add water to bring total weight to 235 g. Add 140 mL of 1 N sodium hydroxide and 50 mL of water.",
    standardization: "Alkaline glycerin system.",
    formula: "Glycerin-NaOH reagent mixture",
    additionalInfo: "Highly viscous. Prepare carefully by weight."
  },
  {
    id: "ts-83",
    name: "Gold Chloride TS",
    category: "Test Solutions",
    purpose: "Micro-chemical alkaloid crystal tests",
    preparation: "Dissolve 1 g of gold chloride in 35 mL of water.",
    standardization: "Equivalent to approx. 2.8% w/v HAuCl4.",
    formula: "HAuCl4 in water",
    additionalInfo: "Light-sensitive. Highly corrosive. Store in amber glass."
  },
  {
    id: "ts-84",
    name: "Hydrogen Sulfide TS",
    category: "Test Solutions",
    purpose: "Heavy metals (USP <231>) precipitation reagent",
    preparation: "Saturate cold water with hydrogen sulfide gas. Store in fully filled amber bottles.",
    standardization: "Must possess strong odor of H2S and yield instant sulfur precipitate with ferric chloride.",
    formula: "H2S saturated aqueous solution",
    additionalInfo: "Gas is extremely toxic and flammable. Prepare and dispense exclusively in a certified fume hood. Store cold."
  },
  {
    id: "ts-85",
    name: "Hydroxylamine Hydrochloride TS",
    category: "Test Solutions",
    purpose: "Carbonyl compounds titration and oxime formation reactions",
    preparation: "Dissolve 3.5 g of hydroxylamine hydrochloride in 95 mL of 60% alcohol, add 0.5 mL bromophenol blue and 0.5 N alcoholic KOH until greenish tint develops. Dilute with 60% alcohol to 100 mL.",
    standardization: "pH-adjusted reagent.",
    formula: "NH2OH.HCl in ethanolic buffer",
    additionalInfo: "Provides standard basicity-adjustment endpoint detection."
  },
  {
    id: "ts-86",
    name: "8-Hydroxyquinoline TS",
    category: "Test Solutions",
    purpose: "Chelometric extraction and precipitant of magnesium and zinc",
    preparation: "Dissolve 5 g of 8-hydroxyquinoline in alcohol to make 100 mL.",
    standardization: "Reagent grade chelator.",
    formula: "Oxine in Ethanol (5% w/v)",
    additionalInfo: "Forms bright yellow precipitates with magnesium and other divalent metals."
  },
  {
    id: "ts-87",
    name: "Indigo Carmine TS",
    category: "Test Solutions",
    purpose: "Nitrate limit test redox indicator",
    preparation: "Dissolve sodium indigotindisulfonate equivalent to 180 mg of active dye in water to make 100 mL.",
    standardization: "Use within 60 days.",
    formula: "Sodium Indigotindisulfonate TS",
    additionalInfo: "Use within 60 days. Protect from prolonged light exposure."
  },
  {
    id: "ts-88",
    name: "Indophenol–Acetate TS",
    category: "Test Solutions",
    purpose: "Corticotropin injection chemical assay indicator",
    preparation: "Dilute standard dichlorophenol-indophenol. Mix with equal volume of freshly prepared sodium acetate adjusted to pH 7 with 0.5 N acetic acid.",
    standardization: "Use within 2 weeks.",
    formula: "Dichlorophenol-indophenol buffered solution",
    additionalInfo: "Store in a refrigerator. Use within 2 weeks."
  },
  {
    id: "ts-89",
    name: "Intestinal Fluid, Simulated, TS",
    category: "Test Solutions",
    purpose: "Tablet dissolution testing under basic intestinal environments",
    preparation: "Dissolve 6.8 g of monobasic potassium phosphate in water. Add 77 mL of 0.2 N NaOH and 500 mL water. Add 10.0 g of pancreatin, adjust to pH 6.8 ± 0.1, dilute to 1000 mL.",
    standardization: "pH must measure 6.8 ± 0.1 at 25°C.",
    formula: "Pancreatin-Phosphate simulated intestinal medium",
    additionalInfo: "Pancreatin contains amylase, lipase, and protease. Keep refrigerated. Prepare fresh."
  },
  {
    id: "ts-90",
    name: "Iodine, Diluted TS",
    category: "Test Solutions",
    purpose: "Starch detection and limit tests for reducing agents",
    preparation: "Transfer 10.0 mL of 0.1 N iodine VS to a 100-mL volumetric flask, dilute with water to volume.",
    standardization: "0.01 N Iodine equivalent.",
    formula: "0.01 N Iodine TS",
    additionalInfo: "Store in tight, amber-colored glass bottles."
  },
  {
    id: "ts-91",
    name: "Iodine Monochloride TS",
    category: "Test Solutions",
    purpose: "Wijs method for fat iodine value determination",
    preparation: "Dissolve potassium iodide and potassium iodate in water. Add HCl and chloroform, adjust to faint iodine color in chloroform.",
    standardization: "Readjust faint iodine color using dilute KI/iodate as necessary.",
    formula: "ICl in acidic chloroform-water",
    additionalInfo: "Keep in a dark place. Strong oxidizing mixture."
  },
  {
    id: "ts-92",
    name: "Iodine and Potassium Iodide TS 1",
    category: "Test Solutions",
    purpose: "Alkaloid identification tests (Wagner's reagent)",
    preparation: "Dissolve 500 mg of iodine and 1.5 g of potassium iodide in 25 mL of water.",
    standardization: "Forms dense brown precipitate with alkaloid bases.",
    formula: "Wagner's Reagent",
    additionalInfo: "Commonly used for qualitative precipitation tests in pharmacognosy."
  },
  {
    id: "ts-93",
    name: "Iodine and Potassium Iodide TS 2",
    category: "Test Solutions",
    purpose: "Specialized colorimetric limits and pharmacopeial assays",
    preparation: "Dissolve iodine and KI. Dilute to 1000 mL. Take 10 mL, add 0.6 g KI, dilute to 100 mL. Prepare immediately before use.",
    standardization: "Prepare immediately before use.",
    formula: "Double-diluted Iodine-KI TS",
    additionalInfo: "Highly dilute, unstable iodine system."
  },
  {
    id: "ts-94",
    name: "Iodobromide TS",
    category: "Test Solutions",
    purpose: "Iodine absorption value of unsaturated fatty acids (Hanus method)",
    preparation: "Dissolve 20 g of iodine monobromide in glacial acetic acid to make 1000 mL.",
    standardization: "Iodine Monobromide solution.",
    formula: "IBr in acetic acid",
    additionalInfo: "Store in glass containers protected from light. Highly corrosive to skin."
  },
  {
    id: "ts-95",
    name: "Iodochloride TS",
    category: "Test Solutions",
    purpose: "Unsaturations determinations in fatty compounds",
    preparation: "Dissolve 16.5 g of iodine monochloride in 1000 mL of glacial acetic acid.",
    standardization: "Iodine Monochloride solution.",
    formula: "ICl in glacial acetic acid",
    additionalInfo: "Corrosive. Always handle inside a fume hood."
  },
  {
    id: "ts-96",
    name: "Iodoplatinate TS",
    category: "Test Solutions",
    purpose: "Alkaloid and nitrogenous drug chromatography spray marker",
    preparation: "Dissolve 300 mg of platinic chloride in water. Immediately prior to use, add 3.5 mL of potassium iodide TS.",
    standardization: "Prepare immediately prior to use.",
    formula: "Platinic Iodide complex",
    additionalInfo: "Forms characteristic colored complexes on TLC plates."
  },
  {
    id: "ts-97",
    name: "Iron–Phenol TS",
    category: "Test Solutions",
    purpose: "Estrogen and steroid colorimetric determination (Iron-Kober Reagent)",
    preparation: "Dissolve ferrous ammonium sulfate in water, sulfuric acid, and hydrogen peroxide. Mix, heat, dilute. Separately purify phenol by distillation. Mix purified liquid phenol with iron-sulfuric solution.",
    standardization: "Use within 6 months.",
    formula: "Iron-Kober Reagent",
    additionalInfo: "Store in the dark. Use a dry buret with no lubricant on stopcock. Exclude atmospheric moisture."
  },
  {
    id: "ts-98",
    name: "Iron Salicylate TS",
    category: "Test Solutions",
    purpose: "Salicylate colorimetric trace checks and assays",
    preparation: "Dissolve ferric ammonium sulfate in water/sulfuric acid. Add sodium salicylate, diluted acetic acid, and sodium acetate.",
    standardization: "Use within 2 weeks.",
    formula: "Ferric Salicylate complex",
    additionalInfo: "Store in well-closed, light-resistant container. Use within 2 weeks."
  },
  {
    id: "ts-99",
    name: "Lead Acetate TS, Alcoholic",
    category: "Test Solutions",
    purpose: "Sulfide and acidic organic compound precipitation in alcohol",
    preparation: "Dissolve 2 g of lead acetate in alcohol to make 100 mL.",
    standardization: "Alcoholic precipitation agent.",
    formula: "Pb(CH3COO)2 in Ethanol",
    additionalInfo: "Store in tightly closed glass. Toxic lead hazard."
  },
  {
    id: "ts-100",
    name: "Lead Subacetate TS",
    category: "Test Solutions",
    purpose: "Tannin, protein, and plant pigment clearing reagent",
    preparation: "Triturate lead monoxide with water. Dissolve lead acetate in water, add to lead oxide mixture. Shake for 5 minutes, stand for 7 days. Filter and dilute to 100 mL.",
    standardization: "Saturated basic lead acetate solution.",
    formula: "Basic Lead Acetate TS",
    additionalInfo: "Stable reagent. Highly toxic. Avoid inhaling lead dust during preparation."
  },
  {
    id: "ts-101",
    name: "Lead Subacetate TS, Diluted",
    category: "Test Solutions",
    purpose: "Specialized clearing and limit assays",
    preparation: "Dilute 3.25 mL of lead subacetate TS with recently boiled and cooled water to make 100 mL.",
    standardization: "Dilute basic lead acetate.",
    formula: "Diluted Basic Lead Acetate",
    additionalInfo: "Store in small, fully filled, tightly sealed glass bottles."
  },
  {
    id: "ts-102",
    name: "Litmus TS",
    category: "Test Solutions",
    purpose: "Traditional acid-base indicator (pH 4.5 to 8.3)",
    preparation: "Extract litmus with boiling alcohol (discard filtrate). Macerate residue with cold water (discard filtrate). Digest residue with boiling water for 1 hour, cool, filter.",
    standardization: "Transition: red (acid) to blue (alkaline).",
    formula: "Purified aqueous litmus extract",
    additionalInfo: "Requires complex extraction to remove unreactive colored impurities."
  },
  {
    id: "ts-103",
    name: "Locke-Ringer's TS",
    category: "Test Solutions",
    purpose: "Physiological bath for isolated tissue assays (Locke-Ringer's Solution)",
    preparation: "9.0g NaCl, 0.42g KCl, 0.24g CaCl2, 0.2g MgCl2, 0.5g NaHCO3, 0.5g Dextrose in water to make 1000 mL. Prepare fresh daily.",
    standardization: "Prepare fresh each day.",
    formula: "Physiological Salt Solution",
    additionalInfo: "Provides correct osmotic pressure and essential ions for cell/tissue viability."
  },
  {
    id: "ts-104",
    name: "Magnesia Mixture TS",
    category: "Test Solutions",
    purpose: "Phosphate and arsenate precipitant (magnesium ammonium phosphate)",
    preparation: "Dissolve 5.5 g of magnesium chloride and 7 g of ammonium chloride in water. Add 35 mL of ammonia TS. Stand for a few days, filter.",
    standardization: "Must be perfectly clear before use.",
    formula: "Ammoniacal Magnesium Chloride",
    additionalInfo: "If solution becomes turbid during storage, refilter before using."
  },
  {
    id: "ts-105",
    name: "Magnesium Sulfate TS",
    category: "Test Solutions",
    purpose: "Chemical assays and sulfate source reagent",
    preparation: "Dissolve 12 g of magnesium sulfate crystals in water to make 100 mL.",
    standardization: "Approx. 1 M MgSO4 standard.",
    formula: "MgSO4 (12% w/v)",
    additionalInfo: "Select clear crystals showing no signs of efflorescence."
  },
  {
    id: "ts-106",
    name: "Malachite Green TS",
    category: "Test Solutions",
    purpose: "Non-aqueous basic titration indicator",
    preparation: "Dissolve 1 g of malachite green oxalate in 100 mL of glacial acetic acid.",
    standardization: "Sharp color transition in glacial acetic titration.",
    formula: "Malachite Green in acetic acid",
    additionalInfo: "Excellent indicator for weak bases titrated with perchloric acid."
  },
  {
    id: "ts-107",
    name: "Mallory's Stain",
    category: "Test Solutions",
    purpose: "Histological connective tissue and collagen staining",
    preparation: "Dissolve 500 mg of aniline blue, 2 g of orange G, and 2 g of oxalic acid in 100 mL of water.",
    standardization: "Collagen fiber stain verification.",
    formula: "Aniline Blue - Orange G mixture",
    additionalInfo: "Allows detailed differentiation of collagen fibers in histology."
  },
  {
    id: "ts-108",
    name: "Mercuric Acetate TS",
    category: "Test Solutions",
    purpose: "Halide removal in perchloric acid titrations of amine salts",
    preparation: "Dissolve 6.0 g of mercuric acetate in glacial acetic acid to make 100 mL.",
    standardization: "Suppresses halide interference.",
    formula: "Hg(CH3COO)2 in acetic acid",
    additionalInfo: "Store in tight containers, protected from direct sunlight. Highly toxic."
  },
  {
    id: "ts-109",
    name: "Mercuric–Ammonium Thiocyanate TS",
    category: "Test Solutions",
    purpose: "Cobalt and copper trace qualitative precipitant",
    preparation: "Dissolve 30 g of ammonium thiocyanate and 27 g of mercuric chloride in water to make 1000 mL.",
    standardization: "Reagent precipitant.",
    formula: "Ammonium Tetrathiocyanatomercurate",
    additionalInfo: "Produces beautiful blue microcrystals in presence of cobalt."
  },
  {
    id: "ts-110",
    name: "Mercuric Chloride TS",
    category: "Test Solutions",
    purpose: "Qualitative precipitant for proteins and inorganic groups",
    preparation: "Dissolve 6.5 g of mercuric chloride in water to make 1000 mL.",
    standardization: "6.5% w/v HgCl2.",
    formula: "HgCl2 (aq)",
    additionalInfo: "Extremely toxic. Store in locked cupboard."
  },
  {
    id: "ts-111",
    name: "Mercuric Iodide TS",
    category: "Test Solutions",
    purpose: "Alkaloid precipitation identification (Valser's reagent)",
    preparation: "Add KI solution to red mercuric iodide until almost all dissolved. Filter off excess. (10g KI in 100mL water dissolves approx 14g HgI2).",
    standardization: "Alkaloid precipitator.",
    formula: "Valser's Reagent",
    additionalInfo: "Store in brown glass bottles. Highly poisonous."
  },
  {
    id: "ts-112",
    name: "Mercuric Nitrate TS",
    category: "Test Solutions",
    purpose: "Protein and tyrosine detection reagent (Millon's precursor)",
    preparation: "Dissolve 40 g of mercuric oxide in 32 mL of nitric acid and 15 mL of water.",
    standardization: "Store in glass protected from light.",
    formula: "Hg(NO3)2 in nitric acid",
    additionalInfo: "Highly corrosive and poisonous. Store in glass protected from light."
  },
  {
    id: "ts-113",
    name: "Mercuric–Potassium Iodide TS",
    category: "Test Solutions",
    purpose: "Standard alkaloid precipitating reagent (Mayer's reagent)",
    preparation: "Dissolve 1.358 g of mercuric chloride in 60 mL water. Dissolve 5 g of KI in 10 mL water. Mix and dilute to 100 mL.",
    standardization: "Forms white precipitate with most alkaloids.",
    formula: "Mayer's Reagent",
    additionalInfo: "Commonly used in botanical assays."
  },
  {
    id: "ts-114",
    name: "Mercuric–Potassium Iodide TS, Alkaline",
    category: "Test Solutions",
    purpose: "Trace ammonia colorimetric detection (Nessler's reagent)",
    preparation: "Dissolve sodium hydroxide in water. Separately dissolve mercuric iodide and KI. Pour iodide solution into hydroxide solution, dilute to 1000 mL, decant clear supernatant.",
    standardization: "Forms yellow-brown complex with trace ammonia.",
    formula: "Nessler's Reagent",
    additionalInfo: "Store in tightly stoppered plastic bottles. Poisonous."
  },
  {
    id: "ts-115",
    name: "Mercuric Sulfate TS",
    category: "Test Solutions",
    purpose: "Specific identification of hydration/unsaturation in organic compounds",
    preparation: "Mix 5 g of yellow mercuric oxide with 40 mL of water, add 20 mL of sulfuric acid, add 40 mL water. Stir to dissolve.",
    standardization: "Denigès' Reagent standard.",
    formula: "Denigès' Reagent",
    additionalInfo: "Produces yellow coordinate precipitates with certain tertiary alcohols."
  },
  {
    id: "ts-116",
    name: "Mercurous Nitrate TS",
    category: "Test Solutions",
    purpose: "Identification tests for reducing agents and halides",
    preparation: "Dissolve 15 g of mercurous nitrate in a mixture of 90 mL of water and 10 mL of diluted nitric acid.",
    standardization: "Store with a small mercury globule.",
    formula: "Hg2(NO3)2 in dilute HNO3",
    additionalInfo: "Mercury globule keeps the mercury in the unoxidized mercurous (+1) state."
  },
  {
    id: "ts-117",
    name: "Metaphenylenediamine Hydrochloride TS",
    category: "Test Solutions",
    purpose: "Aldehyde detection in alcohol and specialized tests",
    preparation: "Dissolve 1 g of metaphenylenediamine hydrochloride in 200 mL of water. Must be colorless. Decolorize with activated charcoal if necessary.",
    standardization: "Must be completely colorless.",
    formula: "Metaphenylenediamine HCl solution",
    additionalInfo: "Unstable. Rapidly oxidizes in light to turn brown."
  },
  {
    id: "ts-118",
    name: "Metaphosphoric–Acetic Acids TS",
    category: "Test Solutions",
    purpose: "Stabilizing agent for Vitamin C (Ascorbic Acid) titrations",
    preparation: "Dissolve 15 g of metaphosphoric acid in 40 mL of glacial acetic acid and water to 500 mL.",
    standardization: "Use within 2 days.",
    formula: "HPO3 - CH3COOH aqueous mixture",
    additionalInfo: "Highly prone to hydrolysis. Must be stored in refrigerator and used within 2 days."
  },
  {
    id: "ts-119",
    name: "3-Methyl-2-benzothiazolinone Hydrazone Hydrochloride TS",
    category: "Test Solutions",
    purpose: "Spectrophotometric determination of aldehydes and trace ketones",
    preparation: "Dissolve 0.1 g of 3-methyl-2-benzothiazolinone hydrazone hydrochloride monohydrate in 10 mL of water. Dilute with methanol to 100 mL.",
    standardization: "Aldehyde reactive standard.",
    formula: "MBTH in aqueous methanol",
    additionalInfo: "Highly sensitive reagent."
  },
  {
    id: "ts-120",
    name: "Methyl Yellow–Methylene Blue TS",
    category: "Test Solutions",
    purpose: "Surfactant titration indicator (sharp contrast change)",
    preparation: "Dissolve 1 g of methyl yellow and 100 mg of methylene blue in 125 mL of methanol.",
    standardization: "Visual color transition validation.",
    formula: "Methyl Yellow/Methylene Blue in Methanol",
    additionalInfo: "Provides an extremely high-contrast endpoint."
  },
  {
    id: "ts-121",
    name: "Methylthionine Perchlorate TS",
    category: "Test Solutions",
    purpose: "Specialized indicator and precipitant of trace perchlorates",
    preparation: "To potassium perchlorate solution, add methylene blue solution dropwise until a slight permanent turbidity occurs. Filter supernatant.",
    standardization: "Use only the clear supernatant filtrate.",
    formula: "Saturated Methylene Blue Perchlorate",
    additionalInfo: "Stable reagent."
  },
  {
    id: "ts-122",
    name: "Millon's Reagent",
    category: "Test Solutions",
    purpose: "Protein tyrosine residue detection (Millon's reaction)",
    preparation: "Dissolve mercury in nitric acid under a hood. Add water and nitric acid to dissolve solid. Add NaOH dropwise until curdy precipitate is dispersed. Add 5 mL dilute nitric acid.",
    standardization: "Prepare fresh. Yields red color with proteins.",
    formula: "Mercuric nitrate-nitrite acidic solution",
    additionalInfo: "Must be prepared fresh. Highly corrosive and toxic."
  },
  {
    id: "ts-123",
    name: "Molybdo-phosphotungstate TS",
    category: "Test Solutions",
    purpose: "Phenolic compounds and tyrosine detection (Folin-Denis reagent)",
    preparation: "Boil sodium tungstate, phosphomolybdic acid, and phosphoric acid under reflux for 2 hours. Cool, dilute with water to 500 mL.",
    standardization: "Phenol-reactive indicator standard.",
    formula: "Folin-Denis Reagent",
    additionalInfo: "Store in tight containers, protected from light, in a cold place."
  },
  {
    id: "ts-124",
    name: "1-Naphthol Reagent",
    category: "Test Solutions",
    purpose: "Standard carbohydrate verification indicator (Molisch's test precursor)",
    preparation: "Dissolve 1 g of 1-naphthol in 25 mL of methanol. Prepare fresh.",
    standardization: "Prepare fresh.",
    formula: "1-Naphthol in Methanol (4% w/v)",
    additionalInfo: "Used in the Molisch test to form purple rings at the interface with sulfuric acid."
  },
  {
    id: "ts-125",
    name: "2-Naphthol TS",
    category: "Test Solutions",
    purpose: "Arginine and carbohydrate identification (Sakaguchi reagent component)",
    preparation: "Dissolve 1 g of 2-naphthol in 100 mL of 1% sodium hydroxide solution.",
    standardization: "Reagent grade verification.",
    formula: "Betanaphthol in dilute NaOH",
    additionalInfo: "Also known as Betanaphthol TS."
  },
  {
    id: "ts-126",
    name: "p-Naphtholbenzein TS",
    category: "Test Solutions",
    purpose: "Indicator for non-aqueous acid-base titrations",
    preparation: "Dissolve 250 mg of p-naphtholbenzein in 100 mL of glacial acetic acid.",
    standardization: "Yellow-orange to green color transition.",
    formula: "p-Naphtholbenzein in acetic acid",
    additionalInfo: "Provides very sharp endpoint in non-aqueous titrations."
  },
  {
    id: "ts-127",
    name: "N-(1-Naphthyl)ethylenediamine Dihydrochloride TS",
    category: "Test Solutions",
    purpose: "Nitrite trace colorimetric detection (Griess-Ilosvay reaction)",
    preparation: "Dissolve 100 mg of N-(1-naphthyl)ethylenediamine dihydrochloride in 100 mL of a mixture of 7 parts acetone and 3 parts water.",
    standardization: "Standardized trace nitrite detector.",
    formula: "NED Reagent",
    additionalInfo: "Yields deep pink azo dye with diazotized sulfanilic acid."
  },
  {
    id: "ts-128",
    name: "Nickel Standard Solution TS",
    category: "Test Solutions",
    purpose: "Nickel heavy metal limit reference standard",
    preparation: "Dissolve 4.78 g of nickel sulfate heptahydrate in water to 1000 mL. Dilute 10 mL to 1000 mL immediately prior to use.",
    standardization: "Dilute immediately prior to use.",
    formula: "Trace Nickel (10 ppm target)",
    additionalInfo: "Commercially available standard solutions may be substituted."
  },
  {
    id: "ts-129",
    name: "p-Nitroaniline TS",
    category: "Test Solutions",
    purpose: "Phenol and coupling amine diazo reagent",
    preparation: "Mix p-nitroaniline with HCl, dilute to 50 mL. Take 5 mL supernatant, cool in ice bath, add HCl, add slowly 2 mL of 1% sodium nitrite. Dilute to volume.",
    standardization: "Diazo coupling reagent.",
    formula: "Diazotized p-Nitroaniline",
    additionalInfo: "Keep ice-cooled. Do not allow to warm as diazonium salt decays."
  },
  {
    id: "ts-130",
    name: "Nitrophenanthroline TS",
    category: "Test Solutions",
    purpose: "Redox titration indicator with high transition potential",
    preparation: "Dissolve 150 mg of 5-nitro-1,10-phenanthroline in 15 mL of freshly prepared 0.7% ferrous sulfate solution.",
    standardization: "High potential redox indicator.",
    formula: "Nitro-ferroin TS",
    additionalInfo: "Sharp transition from violet-red to cyan."
  },
  {
    id: "ts-131",
    name: "Oracet Blue B TS",
    category: "Test Solutions",
    purpose: "Indicator for non-aqueous acidic titrations",
    preparation: "A 1 in 200 solution of oracet blue B in glacial acetic acid.",
    standardization: "Color transition indicator.",
    formula: "Oracet Blue B in acetic acid",
    additionalInfo: "Commonly used in non-aqueous amine determinations."
  },
  {
    id: "ts-132",
    name: "Orthophenanthroline TS",
    category: "Test Solutions",
    purpose: "Iron colorimetric identification and redox systems",
    preparation: "Dissolve 150 mg of orthophenanthroline in 10 mL of freshly prepared ferrous sulfate solution (700 mg crystals in 100 mL water).",
    standardization: "Prepare immediately prior to use.",
    formula: "Ferroin complex indicator",
    additionalInfo: "Store in well-closed containers. Essential for preparing redox indicators."
  },
  {
    id: "ts-133",
    name: "Oxalic Acid TS",
    category: "Test Solutions",
    purpose: "Inorganic analysis precipitant and reducing medium",
    preparation: "Dissolve 6.3 g of oxalic acid in water to make 100 mL.",
    standardization: "Approx. 0.5 M Oxalic Acid.",
    formula: "H2C2O4 (6.3% w/v)",
    additionalInfo: "Prone to mold growth. Discard if sediment appears."
  },
  {
    id: "ts-134",
    name: "Palladium Chloride TS, Buffered",
    category: "Test Solutions",
    purpose: "Trace visual drug extraction detection and spot testing",
    preparation: "Warm 500 mg of PdCl2 in concentrated HCl. Add hot water increment. Dilute to 250 mL. Take 50 mL, add 10 mL of 1 M sodium acetate and 9.6 mL of 1 N HCl. Dilute to volume.",
    standardization: "Buffered metal test solution.",
    formula: "Buffered PdCl2",
    additionalInfo: "Stable reagent."
  },
  {
    id: "ts-135",
    name: "Perchloric Acid TS",
    category: "Test Solutions",
    purpose: "Trace catalyst and specialized acid reagent",
    preparation: "Dilute 8.5 mL of perchloric acid with water to 100 mL.",
    standardization: "Diluted aqueous perchloric acid.",
    formula: "HClO4 (approx. 1 N)",
    additionalInfo: "Strong acid. Avoid contact with organic reducing compounds."
  },
  {
    id: "ts-136",
    name: "pH 4.7 Phenol Red TS",
    category: "Test Solutions",
    purpose: "Specialized buffered enzyme or chemical transition marker",
    preparation: "Solution A: phenolsulfonphthalein in 2 N NaOH. Solution B: ammonium sulfate in water, add 2 N NaOH and 2 N acetic acid. Add 25 mL Solution A to Solution B, adjust pH to 4.7.",
    standardization: "pH must measure exactly 4.7.",
    formula: "Buffered Phenol Red",
    additionalInfo: "Highly specific buffering indicator."
  },
  {
    id: "ts-137",
    name: "Phenoldisulfonic Acid TS",
    category: "Test Solutions",
    purpose: "Colorimetric determination of nitrate traces in water",
    preparation: "Dissolve 2.5 g of phenol in sulfuric acid. Add fuming sulfuric acid, heat at 100°C for 2 hours. Warm to liquefy before use.",
    standardization: "Reagent grade trace nitrate detector.",
    formula: "Phenoldisulfonic acid in fuming sulfuric acid",
    additionalInfo: "Highly hygroscopic and fuming. Handle with extreme caution."
  },
  {
    id: "ts-138",
    name: "Phenylhydrazine Acetate TS",
    category: "Test Solutions",
    purpose: "Ketose/aldose sugar osazone identification tests",
    preparation: "Dissolve 10 mL of phenylhydrazine and 5 mL of glacial acetic acid in water to make 100 mL.",
    standardization: "Forms golden yellow osazone crystals.",
    formula: "Phenylhydrazine Acetate (aq)",
    additionalInfo: "Highly toxic. Phenylhydrazine is a suspected carcinogen. Avoid inhalation."
  },
  {
    id: "ts-139",
    name: "Phenylhydrazine–Sulfuric Acid TS",
    category: "Test Solutions",
    purpose: "Steroid corticosteroid assaying (Porter-Silber reaction)",
    preparation: "Dissolve 65 mg of phenylhydrazine hydrochloride in a cooled mixture of equal volumes of sulfuric acid and water.",
    standardization: "Spectrophotometric color developer.",
    formula: "Porter-Silber Reagent",
    additionalInfo: "Prepare carefully under ice cooling."
  },
  {
    id: "ts-140",
    name: "Phloroglucinol TS",
    category: "Test Solutions",
    purpose: "Lignin and plant cell wall pentose colorimetric spot tests",
    preparation: "Dissolve 500 mg of phloroglucinol in 25 mL of alcohol.",
    standardization: "Yields deep cherry-red color with lignified tissues.",
    formula: "Phloroglucinol in Ethanol (2% w/v)",
    additionalInfo: "Store in tight containers, protected from light."
  },
  {
    id: "ts-141",
    name: "Phosphatic Enzyme TS",
    category: "Test Solutions",
    purpose: "Enzymatic hydrolysis of phosphate esters in assays",
    preparation: "Dissolve 5 g of phosphatic enzyme in water to make 50 mL. Prepare fresh.",
    standardization: "Prepare fresh.",
    formula: "Phosphatic enzyme aqueous extract",
    additionalInfo: "Limited stability. Store in ice bath while in use."
  },
  {
    id: "ts-142",
    name: "Phosphomolybdic Acid TS",
    category: "Test Solutions",
    purpose: "Alkaloid and lipid chromatography visualization spray",
    preparation: "Dissolve 20 g of phosphomolybdic acid in alcohol to make 100 mL. Filter.",
    standardization: "Use only the clear filtrate.",
    formula: "Phosphomolybdic acid in Ethanol",
    additionalInfo: "Store in amber glass."
  },
  {
    id: "ts-143",
    name: "Phosphotungstic Acid TS",
    category: "Test Solutions",
    purpose: "Protein precipitant and alkaloid detector",
    preparation: "Dissolve 1 g of phosphotungstic acid in water to make 100 mL.",
    standardization: "1% w/v Phosphotungstic Acid.",
    formula: "H3PW12O40 (aq)",
    additionalInfo: "Stable acidic precipitating reagent."
  },
  {
    id: "ts-144",
    name: "Platinic Chloride TS",
    category: "Test Solutions",
    purpose: "Potassium qualitative precipitation identification tests",
    preparation: "Dissolve 2.6 g of platinic chloride in water to make 20 mL.",
    standardization: "13% w/v H2PtCl6.",
    formula: "Platinic Chloride (aq)",
    additionalInfo: "Produces heavy crystalline yellow precipitate with potassium."
  },
  {
    id: "ts-145",
    name: "Platinum–Cobalt TS",
    category: "Test Solutions",
    purpose: "APHA water color index standard colorimetric match",
    preparation: "Dissolve potassium chloroplatinate and cobalt chloride in water with 100 mL of HCl. Dilute with water to 1 L.",
    standardization: "APHA Color Standard 500.",
    formula: "Haze-free visual color standard",
    additionalInfo: "Stable indefinitely when kept in dark glass."
  },
  {
    id: "ts-146",
    name: "Potassium Acetate TS",
    category: "Test Solutions",
    purpose: "Buffering and organic identification assays",
    preparation: "Dissolve 10 g of potassium acetate in water to make 100 mL.",
    standardization: "10% w/v Potassium Acetate.",
    formula: "CH3COOK (aq)",
    additionalInfo: "Highly stable basic salt solution."
  },
  {
    id: "ts-147",
    name: "Potassium–Bismuth Iodide TS",
    category: "Test Solutions",
    purpose: "Alkaloid TLC and chemical spot tests",
    preparation: "A: bismuth subnitrate in tartaric acid/water. B: KI in water. C: tartaric acid in water. Add A and B to C.",
    standardization: "Alkaloid precipitant.",
    formula: "Dragendorff's modification reagent",
    additionalInfo: "Provides long-term stability due to tartaric acid buffer."
  },
  {
    id: "ts-148",
    name: "Potassium Carbonate TS",
    category: "Test Solutions",
    purpose: "Slightly basic precipitating reagent and buffer",
    preparation: "Dissolve 7 g of anhydrous potassium carbonate in water to make 100 mL.",
    standardization: "7% w/v Potassium Carbonate.",
    formula: "K2CO3 (aq)",
    additionalInfo: "Stable basic solution."
  },
  {
    id: "ts-149",
    name: "Potassium Chromate TS",
    category: "Test Solutions",
    purpose: "Argentometric chloride titration indicator (Mohr method)",
    preparation: "Dissolve 10 g of potassium chromate in water to make 100 mL.",
    standardization: "Reacts with excess silver to form red silver chromate at end point.",
    formula: "K2CrO4 (10% w/v)",
    additionalInfo: "Carcinogenic hazard. Handle with gloves and dispose in heavy metal container."
  },
  {
    id: "ts-150",
    name: "Potassium Dichromate TS",
    category: "Test Solutions",
    purpose: "Inorganic reduction identification and colorimetry",
    preparation: "Dissolve 7.5 g of potassium dichromate in water to make 100 mL.",
    standardization: "7.5% w/v Potassium Dichromate.",
    formula: "K2Cr2O7 (aq)",
    additionalInfo: "Strong oxidizer. Highly toxic."
  },
  {
    id: "ts-151",
    name: "Potassium Ferricyanide TS",
    category: "Test Solutions",
    purpose: "Ferrous ion detection (Turnbull's blue precipitate)",
    preparation: "Dissolve 1 g of potassium ferricyanide in 10 mL of water. Prepare fresh.",
    standardization: "Prepare fresh.",
    formula: "K3Fe(CN)6 (10% w/v, fresh)",
    additionalInfo: "Unstable to light. Must be prepared fresh on the day of use."
  },
  {
    id: "ts-152",
    name: "Potassium Ferrocyanide TS",
    category: "Test Solutions",
    purpose: "Ferric ion detection (Prussian blue precipitate)",
    preparation: "Dissolve 1 g of potassium ferrocyanide in 10 mL of water. Prepare fresh.",
    standardization: "Prepare fresh.",
    formula: "K4Fe(CN)6 (10% w/v, fresh)",
    additionalInfo: "Unstable to light. Must be prepared fresh on the day of use."
  },
  {
    id: "ts-153",
    name: "Potassium Hydroxide TS",
    category: "Test Solutions",
    purpose: "Alkaline digestion medium and base source",
    preparation: "Dissolve 6.5 g of potassium hydroxide in water to make 100 mL.",
    standardization: "6.5% w/v KOH.",
    formula: "KOH (aq)",
    additionalInfo: "Highly caustic. Store in alkali-resistant polymer bottles."
  },
  {
    id: "ts-154",
    name: "Potassium Iodide TS",
    category: "Test Solutions",
    purpose: "Oxidation indicators and heavy metal precipitations",
    preparation: "Dissolve 16.5 g of potassium iodide in water to make 100 mL.",
    standardization: "Approx. 1 M KI.",
    formula: "KI (16.5% w/v)",
    additionalInfo: "Store in light-resistant containers. Slowly oxidizes in light to turn yellow."
  },
  {
    id: "ts-155",
    name: "Potassium Iodide and Starch TS",
    category: "Test Solutions",
    purpose: "Trace oxidizer identification (e.g., nitrite, chlorine)",
    preparation: "Dissolve 0.75 g of KI in water. Boil, add 0.5 g of starch in water. Boil 2 minutes, cool.",
    standardization: "Sensitivity check: yields deep blue with diluted iodine TS.",
    formula: "KI-Starch aqueous indicator",
    additionalInfo: "Highly sensitive. Prepare fresh to avoid mold and air oxidation."
  },
  {
    id: "ts-156",
    name: "Potassium Iodoplatinate TS",
    category: "Test Solutions",
    purpose: "Alkaloid spray reagent for chromatography and assays",
    preparation: "Dissolve 200 mg platinic chloride in water, mix with 25 mL of 4% KI solution, dilute to 50 mL.",
    standardization: "Complex platinate indicator.",
    formula: "Potassium Hexaiodoplatinate",
    additionalInfo: "Stable reagent."
  },
  {
    id: "ts-157",
    name: "Potassium Pyroantimonate TS",
    category: "Test Solutions",
    purpose: "Sodium identification precipitate test (crystalline white)",
    preparation: "Dissolve 2 g of potassium pyroantimonate in hot water. Cool, add KOH solution. Stand 24 hours, filter and dilute to 100 mL.",
    standardization: "Sodium precipitating capabilities.",
    formula: "KSb(OH)6 in dilute KOH",
    additionalInfo: "Requires filtering after 24 hours to ensure a perfectly clear starter solution."
  },
  {
    id: "ts-158",
    name: "Potassium Sulfate TS",
    category: "Test Solutions",
    purpose: "Barium precipitation and sulfate limit tests",
    preparation: "Dissolve 1 g of potassium sulfate in water to make 100 mL.",
    standardization: "1% w/v Potassium Sulfate.",
    formula: "K2SO4 (aq)",
    additionalInfo: "Stable reagent."
  },
  {
    id: "ts-159",
    name: "Potassium Thiocyanate TS",
    category: "Test Solutions",
    purpose: "Iron limits and thiocyanate precipitation tests",
    preparation: "Dissolve 9.7 g of potassium thiocyanate in water to make 100 mL.",
    standardization: "approx. 1 M KSCN.",
    formula: "KSCN (9.7% w/v)",
    additionalInfo: "Stable reagent."
  },
  {
    id: "ts-160",
    name: "Pyridine–Pyrazolone TS",
    category: "Test Solutions",
    purpose: "Cyanide limit colorimetric testing (blue-violet complex)",
    preparation: "To 100 mL of saturated 1-phenyl-3-methyl-2-pyrazoline-5-one, add 20 mL of 0.1% active pyrazolone dione in pyridine.",
    standardization: "Use within 3 days.",
    formula: "Pyrazolone mixture in Pyridine",
    additionalInfo: "Store in a dark bottle. Use within 3 days. Strong noxious pyridine odor."
  },
  {
    id: "ts-161",
    name: "Pyrogallol TS, Alkaline",
    category: "Test Solutions",
    purpose: "Oxygen absorption and gas analysis",
    preparation: "Dissolve 500 mg of pyrogallol in 2 mL of water. Dissolve 12 g of KOH in 8 mL of water. Mix immediately before use.",
    standardization: "Prepare fresh.",
    formula: "Pyrogallol in concentrated KOH",
    additionalInfo: "Absorbs oxygen rapidly from air. Must be prepared and mixed immediately before use."
  },
  {
    id: "ts-162",
    name: "Quinone TS",
    category: "Test Solutions",
    purpose: "Specialized colorimetric identification of primary amines",
    preparation: "Dissolve 500 mg of p-benzoquinone in 2.5 mL of glacial acetic acid, dilute with alcohol to 50 mL.",
    standardization: "Prepare fresh daily.",
    formula: "p-Benzoquinone in acidic alcohol",
    additionalInfo: "Must prepare fresh daily to avoid oxidation of benzoquinone."
  },
  {
    id: "ts-163",
    name: "Resorcinol TS",
    category: "Test Solutions",
    purpose: "Ketose sugar differentiator (Seliwanoff's reagent)",
    preparation: "Dissolve 1 g of resorcinol in hydrochloric acid to make 100 mL.",
    standardization: "Gives cherry-red complex with ketose sugars upon warming.",
    formula: "Seliwanoff's Reagent",
    additionalInfo: "Highly acidic. Corrosive."
  },
  {
    id: "ts-164",
    name: "Ruthenium Red TS",
    category: "Test Solutions",
    purpose: "Pectin, mucilage, and gum microscopic identification",
    preparation: "Dissolve 10 g of lead acetate in water to 100 mL, add 80 mg of ruthenium red (wine-red color).",
    standardization: "Microscopic stain verification.",
    formula: "Ruthenium Red in Lead Acetate",
    additionalInfo: "If necessary, add additional ruthenium red to obtain a deep wine-red color."
  },
  {
    id: "ts-165",
    name: "Saline TS",
    category: "Test Solutions",
    purpose: "Standard physiological wash and suspension media",
    preparation: "Dissolve 9.0 g of sodium chloride in water to make 1000 mL.",
    standardization: "0.9% w/v NaCl (Isotonic Saline).",
    formula: "Isotonic Saline (aq)",
    additionalInfo: "Where pyrogen-free saline is specified, use saline that has passed Pyrogen Test 151."
  },
  {
    id: "ts-166",
    name: "Silver–Ammonia–Nitrate TS",
    category: "Test Solutions",
    purpose: "Reducing sugar and aldehyde limit testing (Tollens' reagent)",
    preparation: "Dissolve 1 g of silver nitrate in 20 mL of water. Add ammonia TS dropwise until precipitate is almost dissolved. Filter.",
    standardization: "Forms silver mirror with aldehydes.",
    formula: "Tollens' Reagent",
    additionalInfo: "Store in tight, light-resistant containers. Explosive silver nitride forms upon long standing; discard unused portion immediately."
  },
  {
    id: "ts-167",
    name: "Silver Diethyldithiocarbamate TS",
    category: "Test Solutions",
    purpose: "Arsenic trace colorimetric determination (USP <211>)",
    preparation: "Dissolve 1 g of silver diethyldithiocarbamate in 200 mL of pyridine from a freshly opened bottle.",
    standardization: "Forms red complex with arsine gas.",
    formula: "AgDDC in Pyridine",
    additionalInfo: "Store in light-resistant containers. Use within 30 days. Pyridine is highly toxic and noxious."
  },
  {
    id: "ts-168",
    name: "Sodium Acetate TS",
    category: "Test Solutions",
    purpose: "Buffering medium and reaction modifier",
    preparation: "Dissolve 13.6 g of sodium acetate in water to make 100 mL.",
    standardization: "approx. 1 M Sodium Acetate.",
    formula: "CH3COONa (13.6% w/v)",
    additionalInfo: "Stable reagent."
  },
  {
    id: "ts-169",
    name: "Sodium Alizarinsulfonate TS",
    category: "Test Solutions",
    purpose: "Fluoride determination visual endpoint indicator",
    preparation: "Dissolve 100 mg of sodium alizarinsulfonate in 100 mL of water, and filter.",
    standardization: "Yellow-pink-violet color transition.",
    formula: "Alizarin Red S aqueous solution",
    additionalInfo: "Useful indicator in thorium/fluoride titrations."
  },
  {
    id: "ts-170",
    name: "Sodium Aminoacetate TS",
    category: "Test Solutions",
    purpose: "Alkaline buffer system (pH 10.4 - 10.5)",
    preparation: "Dissolve 3.75 g of aminoacetic acid in water, add 2.1 g of NaOH, dilute to 1000 mL. Mix 9 mL of solution with 1 mL of 1 in 300 dilute acetic acid.",
    standardization: "Verify pH. Must measure between 10.4 and 10.5.",
    formula: "Sodium Glycinate TS",
    additionalInfo: "Highly specific buffering system."
  },
  {
    id: "ts-171",
    name: "Sodium Bisulfite TS",
    category: "Test Solutions",
    purpose: "Reducing agent and aldehyde masking",
    preparation: "Dissolve 10 g of sodium bisulfite in water to make 30 mL. Prepare fresh.",
    standardization: "Prepare fresh.",
    formula: "NaHSO3 (33% w/v, fresh)",
    additionalInfo: "Releases sulfur dioxide gas. Must be freshly prepared."
  },
  {
    id: "ts-172",
    name: "Sodium Bitartrate TS",
    category: "Test Solutions",
    purpose: "Potassium qualitative precipitation tests (acid tartrate)",
    preparation: "Dissolve 1 g of sodium bitartrate in water to make 10 mL. Prepare fresh.",
    standardization: "Prepare fresh.",
    formula: "NaHC4H4O6 (10% w/v, fresh)",
    additionalInfo: "Yields crystalline white potassium bitartrate precipitate."
  },
  {
    id: "ts-173",
    name: "Sodium Carbonate TS",
    category: "Test Solutions",
    purpose: "General alkaline reagent and carbonate precipitator",
    preparation: "Dissolve 10.6 g of anhydrous sodium carbonate in water to make 100 mL.",
    standardization: "10.6% w/v Sodium Carbonate.",
    formula: "Na2CO3 (aq)",
    additionalInfo: "Stable basic solution."
  },
  {
    id: "ts-174",
    name: "Sodium Chloride TS, Alkaline",
    category: "Test Solutions",
    purpose: "Extraction buffering and specialized salt systems",
    preparation: "Dissolve 2 g of sodium hydroxide in 100 mL of water, saturate with sodium chloride, filter.",
    standardization: "NaOH-saturated NaCl solution.",
    formula: "Saturated NaCl in 2% NaOH",
    additionalInfo: "Filter before use to remove excess undissolved salt crystals."
  },
  {
    id: "ts-175",
    name: "Sodium Citrate TS",
    category: "Test Solutions",
    purpose: "Buffering and anticoagulant/stabilization tests",
    preparation: "Dissolve 73.5 g of sodium citrate dihydrate in water to make 250 mL.",
    standardization: "approx. 1 M Sodium Citrate.",
    formula: "Sodium Citrate (29.4% w/v)",
    additionalInfo: "Highly stable reagent."
  },
  {
    id: "ts-176",
    name: "Sodium Cobaltinitrite TS",
    category: "Test Solutions",
    purpose: "Potassium identification precipitant (golden yellow crystals)",
    preparation: "Dissolve 10 g of sodium cobaltinitrite in water to make 50 mL. Filter.",
    standardization: "Yields distinct yellow precipitate with potassium.",
    formula: "Na3[Co(NO2)6] (aq)",
    additionalInfo: "Unstable. Store in cool place and prepare or filter if turbid."
  },
  {
    id: "ts-177",
    name: "Sodium Fluoride TS",
    category: "Test Solutions",
    purpose: "Standard trace fluoride source reference",
    preparation: "Dry sodium fluoride at 200°C for 4 hours. Dissolve 222 mg in water to 100 mL. Pipet 10 mL into 1 L volumetric flask, dilute with water.",
    standardization: "Target concentration: 10 µg/mL of Fluorine (F).",
    formula: "Trace Fluoride Standard (10 ppm F)",
    additionalInfo: "Precision standard. Store in polyethylene container."
  },
  {
    id: "ts-178",
    name: "Sodium Hydrosulfite TS, Alkaline",
    category: "Test Solutions",
    purpose: "Oxygen scrubbers and active reduction tests",
    preparation: "Dissolve 25 g of KOH in 35 mL of water. Dissolve 50 g of sodium hydrosulfite in 250 mL of water. Mix 40 mL KOH solution with 250 mL hydrosulfite solution when required.",
    standardization: "Prepare fresh.",
    formula: "Alkaline Sodium Dithionite",
    additionalInfo: "Highly unstable. Must be freshly prepared before use."
  },
  {
    id: "ts-179",
    name: "Sodium Hydroxide TS",
    category: "Test Solutions",
    purpose: "General basic reaction medium and base titration proxy",
    preparation: "Dissolve 4.0 g of sodium hydroxide in water to make 100 mL.",
    standardization: "approx. 1 N NaOH standard.",
    formula: "NaOH (4% w/v)",
    additionalInfo: "Highly caustic. Store in HDPE containers."
  },
  {
    id: "ts-180",
    name: "Sodium Hypobromite TS",
    category: "Test Solutions",
    purpose: "Urea identification and micro-chemical nitrogen oxidation",
    preparation: "Dissolve 20 g of NaOH in 75 mL of water, add 5 mL of bromine. Dilute to 100 mL. Prepare fresh.",
    standardization: "Prepare fresh.",
    formula: "NaOBr (aq)",
    additionalInfo: "Extremely unstable. Prepare fresh. Releases dangerous halogen vapors."
  },
  {
    id: "ts-181",
    name: "Sodium Iodohydroxyquinolinesulfonate TS",
    category: "Test Solutions",
    purpose: "Iron colorimetric identification (green-colored chelates)",
    preparation: "Dissolve 8.8 g of iodohydroxyquinoline sulfonic acid in 200 mL of water, add 6.5 mL of 4 N NaOH. Dilute to 250 mL, filter.",
    standardization: "Iron reactive standard.",
    formula: "Loretin aqueous sodium salt",
    additionalInfo: "Commonly known as Loretin TS."
  },
  {
    id: "ts-182",
    name: "Sodium Nitroferricyanide TS",
    category: "Test Solutions",
    purpose: "Methyl ketone detection (Legal's test) and sulfur limit tests",
    preparation: "Dissolve 1 g of sodium nitroferricyanide in water to make 20 mL. Prepare fresh.",
    standardization: "Prepare fresh. Yields deep red-violet color with ketones.",
    formula: "Na2[Fe(CN)5NO] (5% w/v, fresh)",
    additionalInfo: "Light-sensitive. Must be freshly prepared on the day of use."
  },
  {
    id: "ts-183",
    name: "Sodium Phosphotungstate TS",
    category: "Test Solutions",
    purpose: "Alkaloid precipitation and nitrogen compound separation",
    preparation: "Dissolve 20 g of sodium tungstate in 100 mL water, add phosphoric acid to impart strongly acid reaction to litmus. Filter.",
    standardization: "Acidified phosphotungstate indicator.",
    formula: "Sodium Phosphotungstate (acidic aq)",
    additionalInfo: "Store in tight, light-resistant containers. Decant clear supernatant before use."
  },
  {
    id: "ts-184",
    name: "Sodium Sulfide TS",
    category: "Test Solutions",
    purpose: "Heavy metal limits precipitation (heavy dark sulfidic deposits)",
    preparation: "Dissolve 1 g of sodium sulfide in water to make 10 mL. Prepare fresh.",
    standardization: "Prepare fresh.",
    formula: "Na2S (10% w/v, fresh)",
    additionalInfo: "Smells strongly of rotten eggs (H2S gas). Always prepare fresh and handle in fume hood."
  },
  {
    id: "ts-185",
    name: "Sodium Tartrate TS",
    category: "Test Solutions",
    purpose: "Reagent for standardized metal extractions and Karl Fischer standards",
    preparation: "Dissolve 11.5 g of sodium tartrate in water to make 100 mL.",
    standardization: "approx. 0.5 M Sodium Tartrate.",
    formula: "Na2C4H4O6 (11.5% w/v)",
    additionalInfo: "Highly stable reagent."
  },
  {
    id: "ts-186",
    name: "Sodium Tetraphenylboron TS",
    category: "Test Solutions",
    purpose: "Potassium, ammonium, and alkaloid volumetric indicator",
    preparation: "Dissolve 1.2 g of sodium tetraphenylboron in water to make 200 mL. Clarify with 1 g hydrous aluminum oxide and filter if necessary.",
    standardization: "Standardized precipitant.",
    formula: "NaB(C6H5)4 (aq)",
    additionalInfo: "Filter with hydrous aluminum oxide to obtain a crystal-clear starter."
  },
  {
    id: "ts-187",
    name: "Sodium Thioglycolate TS",
    category: "Test Solutions",
    purpose: "Iron trace indicator (purple coordination complex in alkaline)",
    preparation: "Dissolve 1.5 g of sodium thioglycolate in 450 mL of water, add 50 mL of alcohol. Use within 3 days.",
    standardization: "Use within 3 days.",
    formula: "Sodium Mercaptoacetate",
    additionalInfo: "Use within 3 days. Prone to oxidation by oxygen in air. Smells strongly of sulfur."
  },
  {
    id: "ts-188",
    name: "Stannous Chloride, Acid, TS",
    category: "Test Solutions",
    purpose: "Arsenic limit test reducing agent (Gutzeit method)",
    preparation: "Dissolve 8 g of stannous chloride in 500 mL of hydrochloric acid.",
    standardization: "Use within 3 months.",
    formula: "SnCl2 in concentrated HCl",
    additionalInfo: "Use within 3 months. Highly corrosive acid fumes. Keep container tightly sealed."
  },
  {
    id: "ts-189",
    name: "Stannous Chloride, Acid, Stronger, TS",
    category: "Test Solutions",
    purpose: "Arsenic determinations and strong metal group reductions",
    preparation: "Dissolve 40 g of stannous chloride in 100 mL of hydrochloric acid.",
    standardization: "Use within 3 months.",
    formula: "Concentrated SnCl2 in HCl",
    additionalInfo: "Use within 3 months. Extremely corrosive."
  },
  {
    id: "ts-190",
    name: "Starch Iodide Paste TS",
    category: "Test Solutions",
    purpose: "Endpoint indicator for sodium nitrite titrations (diazotization)",
    preparation: "Add KI to boiling water. Add zinc chloride dissolved in water. While boiling, add suspension of 5 g starch in water. Boil 2 minutes, cool.",
    standardization: "Must show definite blue streak when tested with sodium nitrite and HCl.",
    formula: "Starch-KI-ZnCl2 paste",
    additionalInfo: "Store in well-closed containers in a cold place. Paste is highly sensitive to trace nitrous acid."
  },
  {
    id: "ts-191",
    name: "Starch–Potassium Iodide TS",
    category: "Test Solutions",
    purpose: "Oxidizing agents detector (chlorine, ozone, iodates)",
    preparation: "Dissolve 500 mg of potassium iodide in 100 mL of freshly prepared starch TS. Prepare fresh.",
    standardization: "Prepare fresh.",
    formula: "Starch-KI aqueous solution",
    additionalInfo: "Must prepare fresh to prevent bacterial biodegradation of starch."
  },
  {
    id: "ts-192",
    name: "Sudan III TS",
    category: "Test Solutions",
    purpose: "Microscopic lipophilic (fat, oil, suberin) staining",
    preparation: "Dissolve 50 mg of Sudan III in 25 mL of alcohol with warming. Add 25 mL of glycerin. Filter if necessary.",
    standardization: "Lipid staining verification.",
    formula: "Sudan III in alcohol-glycerin",
    additionalInfo: "Dye stains lipids bright orange-red. Highly stable when kept stoppered."
  },
  {
    id: "ts-193",
    name: "Sudan IV TS",
    category: "Test Solutions",
    purpose: "Detailed fat and oil microscopic staining",
    preparation: "Dissolve 0.5 g of Sudan IV in chloroform to make 100 mL.",
    standardization: "Fat staining validation.",
    formula: "Sudan IV in chloroform",
    additionalInfo: "Highly volatile and flammable. Fumes are toxic. Store in sealed safety bottle."
  },
  {
    id: "ts-194",
    name: "Sulfanilic Acid TS",
    category: "Test Solutions",
    purpose: "Diazo coupling and nitrate/nitrite determination (Griess reagent component)",
    preparation: "Dissolve 800 mg of sulfanilic acid in 100 mL of acetic acid.",
    standardization: "Reagent grade coupling agent.",
    formula: "Sulfanilic Acid in acetic acid",
    additionalInfo: "Store in tight containers. Protect from light."
  },
  {
    id: "ts-195",
    name: "Diazotized Sulfanilic Acid TS",
    category: "Test Solutions",
    purpose: "Alkaloid colorimetric markers and amine couplers",
    preparation: "Dissolve sulfanilic acid in HCl with warming. Cool in ice. Add cooled sodium nitrite. Stand at 0°C for 15 mins. Immediately prior to use, add 10% sodium carbonate.",
    standardization: "Add sodium carbonate immediately before use.",
    formula: "Diazotized Sulfanilic Acid",
    additionalInfo: "Can be stored for up to 3 days at 0°C. Must add sodium carbonate immediately before use."
  },
  {
    id: "ts-196",
    name: "Sulfanilic-1-Naphthylamine TS",
    category: "Test Solutions",
    purpose: "Trace nitrite detection (Griess colorimetric reagent)",
    preparation: "Dissolve 500 mg sulfanilic acid in acetic acid. Dissolve 100 mg 1-naphthylamine HCl in acetic acid. Mix.",
    standardization: "Trace nitrite indicator.",
    formula: "Griess Reagent",
    additionalInfo: "Pink color that develops upon standing can be removed by treating with a small amount of zinc dust."
  },
  {
    id: "ts-197",
    name: "Sulfomolybdic Acid TS",
    category: "Test Solutions",
    purpose: "Specialized phosphate limits and arsenic determinations",
    preparation: "Dissolve 2.5 g of ammonium molybdate in water, add 50 mL of 12 N sulfuric acid. Dilute with water to 100 mL.",
    standardization: "Acidic molybdate solution.",
    formula: "Ammonium Molybdate in sulfuric acid",
    additionalInfo: "Store in a polyethylene container to prevent silicon leaching from glass."
  },
  {
    id: "ts-198",
    name: "Sulfuric Acid TS",
    category: "Test Solutions",
    purpose: "Standard sulfuric acid medium (94.5% - 95.5%)",
    preparation: "Adjust sulfuric acid concentration using water to between 94.5% and 95.5% w/w.",
    standardization: "Verify concentration check frequently (94.5% - 95.5%). Discard if out of envelope.",
    formula: "95% H2SO4 TS",
    additionalInfo: "Hygroscopic; absorbs moisture from air. Check concentration frequently."
  },
  {
    id: "ts-199",
    name: "Sulfuric Acid–Formaldehyde TS",
    category: "Test Solutions",
    purpose: "Alkaloid identification tests (Marquis reagent proxy)",
    preparation: "Add 1 drop of formaldehyde TS to each mL of sulfuric acid, and mix. Prepare fresh.",
    standardization: "Prepare fresh. Yields specific colors with alkaloids.",
    formula: "Marquis Reagent Proxy",
    additionalInfo: "Highly corrosive. Releases toxic formaldehyde fumes. Prepare on day of use."
  },
  {
    id: "ts-200",
    name: "Tannic Acid TS",
    category: "Test Solutions",
    purpose: "Protein and alkaloid precipitant identification reagent",
    preparation: "Dissolve 1 g of tannic acid in 1 mL of alcohol, dilute with water to 10 mL. Prepare fresh.",
    standardization: "Prepare fresh.",
    formula: "Tannic Acid aqueous-ethanolic solution",
    additionalInfo: "Highly unstable. Prone to oxidation and mold. Prepare fresh."
  },
  {
    id: "ts-201",
    name: "Tartaric Acid TS",
    category: "Test Solutions",
    purpose: "Specialized organic buffering and metal extraction",
    preparation: "Dissolve 3 g of tartaric acid in water to make 10 mL. Prepare fresh.",
    standardization: "Prepare fresh.",
    formula: "C4H6O6 (30% w/v, fresh)",
    additionalInfo: "Prepare fresh to avoid microbiological degradation."
  },
  {
    id: "ts-202",
    name: "Tetrabromophenolphthalein Ethyl Ester TS",
    category: "Test Solutions",
    purpose: "Alkaloid titration indicator and coupling marker",
    preparation: "Dissolve 100 mg of active indicator in glacial acetic acid to make 100 mL. Prepare fresh.",
    standardization: "Prepare fresh.",
    formula: "Tetrabromophenolphthalein Ethyl Ester in acetic acid",
    additionalInfo: "Used for detecting trace basic organic substances."
  },
  {
    id: "ts-203",
    name: "Tetramethylammonium Hydroxide TS",
    category: "Test Solutions",
    purpose: "Strong organic base titration proxy and lipid solubilizer",
    preparation: "Use an aqueous solution containing equivalent of 10 g anhydrous tetramethylammonium hydroxide per 100 mL.",
    standardization: "10% w/v TMAH solution.",
    formula: "(CH3)4NOH (10% aq)",
    additionalInfo: "Highly alkaline. Keep container tightly sealed to prevent carbon dioxide absorption."
  },
  {
    id: "ts-204",
    name: "Thioacetamide TS",
    category: "Test Solutions",
    purpose: "Heavy metal limits test sulfide generator",
    preparation: "Dissolve 4 g of thioacetamide in 100 mL of water.",
    standardization: "4% w/v Thioacetamide.",
    formula: "CH3CSNH2 (aq)",
    additionalInfo: "Thioacetamide hydrolyzes to release H2S when heated. Known carcinogen; handle with extreme care."
  },
  {
    id: "ts-205",
    name: "Thioacetamide–Glycerin Base TS",
    category: "Test Solutions",
    purpose: "Heavy metal limits test visualization (precipitates dark heavy metals)",
    preparation: "Mix 0.2 mL thioacetamide TS and 1 mL glycerin base TS, heat in boiling water bath for 20 seconds.",
    standardization: "Use immediately.",
    formula: "Thioacetamide-Glycerin mixture",
    additionalInfo: "Must be used immediately upon preparation."
  },
  {
    id: "ts-206",
    name: "Thorium Nitrate TS",
    category: "Test Solutions",
    purpose: "Fluoride volumetric titration reagent",
    preparation: "Dissolve 1 g of thorium nitrate in water to make 100 mL. Filter.",
    standardization: "Thorium reactive standard.",
    formula: "Th(NO3)4 (aq)",
    additionalInfo: "Thorium is weakly radioactive and highly toxic. Handle and dispose with appropriate safety protocols."
  },
  {
    id: "ts-207",
    name: "Titanium Trichloride TS",
    category: "Test Solutions",
    purpose: "Strong reducing agent for nitrogenous/azo limit tests",
    preparation: "Dissolve 15 g of titanium trichloride in 100 mL of 10% HCl solution.",
    standardization: "Reducing potential standard.",
    formula: "TiCl3 in dilute HCl",
    additionalInfo: "Hygroscopic, easily oxidized by air. Store under nitrogen protection if possible."
  },
  {
    id: "ts-208",
    name: "Titanium Trichloride–Sulfuric Acid TS",
    category: "Test Solutions",
    purpose: "Colorimetric identification of peroxides and oxidizing trace agents",
    preparation: "Mix titanium trichloride in sulfuric acid. Add hydrogen peroxide to produce yellow color. Heat to fume, dilute. Repeat until colorless.",
    standardization: "Colorless reduced titanium standard.",
    formula: "Reduced TiCl3 in sulfuric acid",
    additionalInfo: "Process removes excess peroxide to yield completely colorless standard."
  },
  {
    id: "ts-209",
    name: "p-Toluenesulfonic Acid TS",
    category: "Test Solutions",
    purpose: "Specific identification catalyst for organic reactions",
    preparation: "Dissolve 2 g of p-toluenesulfonic acid in 10 mL of acetone-water (7:3).",
    standardization: "Reagent grade organic acid.",
    formula: "PTSA in aqueous acetone",
    additionalInfo: "Highly soluble acidic catalyst."
  },
  {
    id: "ts-1100", // to preserve id namespaces
    name: "Triketohydrindene Hydrate TS",
    category: "Test Solutions",
    purpose: "Amino acid identification (Ninhydrin test - purple complex)",
    preparation: "Dissolve 200 mg of triketohydrindene hydrate in water to make 10 mL. Prepare fresh.",
    standardization: "Prepare fresh. Yields Ruhemann's purple with amino acids.",
    formula: "Ninhydrin TS",
    additionalInfo: "Also known as Ninhydrin TS. Light-sensitive. Prepare fresh before use."
  },
  {
    id: "ts-1101",
    name: "Trinitrophenol TS",
    category: "Test Solutions",
    purpose: "Alkaloid precipitation identification (Picric acid reagent)",
    preparation: "Dissolve equivalent of 1 g of anhydrous trinitrophenol in 100 mL of hot water. Cool and filter.",
    standardization: "Picric Acid TS precipitant.",
    formula: "Picric Acid TS",
    additionalInfo: "Also known as Picric Acid TS. Picric acid is highly explosive when dry; always store in wet/hydrated state."
  },
  {
    id: "ts-1102",
    name: "Triphenyltetrazolium Chloride TS",
    category: "Test Solutions",
    purpose: "Microbial viability and reducing steroid colorimetric checks",
    preparation: "Dissolve 500 mg of triphenyltetrazolium chloride in dehydrated alcohol to make 100 mL.",
    standardization: "Yields deep red color (formazan) upon reduction.",
    formula: "TTC in absolute Ethanol",
    additionalInfo: "Keep protected from light."
  },
  {
    id: "ts-1103",
    name: "Xylenol Orange TS",
    category: "Test Solutions",
    purpose: "Metal indicator for complexometric titrations (EDTA)",
    preparation: "Dissolve 100 mg of xylenol orange in 100 mL of alcohol.",
    standardization: "Sharp yellow-to-purple transition in metal coordination.",
    formula: "Xylenol Orange in Ethanol",
    additionalInfo: "Highly sensitive metal indicator."
  },
  {
    id: "ts-1104",
    name: "Zinc Uranyl Acetate TS",
    category: "Test Solutions",
    purpose: "Sodium identification precipitate test (yellow deposits)",
    preparation: "Dissolve uranyl acetate in acetic acid/water. Dissolve zinc acetate in acetic acid/water. Mix, stand overnight, filter.",
    standardization: "Sodium precipitating reagent.",
    formula: "Zinc Uranyl Acetate (aq)",
    additionalInfo: "Uranyl salts are radioactive. Handle with safety compliance."
  },
  // Indicators / Buffers pre-existing from the list
  {
    id: "bu-1",
    name: "Phosphate Buffer pH 6.8",
    category: "Buffers",
    purpose: "Standard HPLC and Dissolution media buffer",
    preparation: "Dissolve 3.4 g of Monobasic Potassium Phosphate and 3.55 g of Anhydrous Dibasic Sodium Phosphate in water to make 1000 mL. Adjust pH with phosphoric acid or sodium hydroxide if necessary.",
    standardization: "Instrument calibration or media buffer.",
    formula: "Target pH: 6.80 ± 0.05 at 25°C.",
    additionalInfo: "Critical buffer for mimicking intestinal fluid conditions in dissolution tests."
  },
  {
    id: "bu-2",
    name: "Acetate Buffer pH 4.5",
    category: "Buffers",
    purpose: "Dissolution and dissolution testing buffer",
    preparation: "Dissolve 2.99 g of Sodium Acetate trihydrate in water, add 14 mL of 2 N Acetic Acid, dilute to 1000 mL.",
    standardization: "Media buffer.",
    formula: "Target pH: 4.50 ± 0.05 at 25°C.",
    additionalInfo: "Commonly used in biowaiver dissolution studies to evaluate drug solubility."
  },
  {
    id: "bu-3",
    name: "Alkaline Ammonium Chloride Buffer pH 10.0",
    category: "Buffers",
    purpose: "Complexometric Titration (EDTA)",
    preparation: "Dissolve 5.4 g of Ammonium Chloride in 70 mL of concentrated Ammonium Hydroxide, dilute with water to 100 mL.",
    standardization: "Chelometric titration buffer.",
    formula: "Target pH: 10.00 ± 0.1 at 25°C.",
    additionalInfo: "Required buffer to maintain high pH during calcium and magnesium titrations."
  },
  {
    id: "bu-4",
    name: "Buffered Acetone Solution pH 4.0",
    category: "Buffers",
    purpose: "Organic solvent buffering / pH control",
    preparation: "Dissolve 8.15 g of sodium acetate R and 42 g of sodium chloride R in water R, add 68 mL of 0.1 M hydrochloric acid and 150 mL of acetone R and dilute to 500 mL with water R.",
    standardization: "EP Standard preparation (Ref: 4000100).",
    formula: "Acetone-acetate buffer system",
    additionalInfo: "Stable buffer specifically formulated for organic assay environments."
  },
  {
    id: "bu-5",
    name: "Buffer Solution pH 2.0",
    category: "Buffers",
    purpose: "Strong acidic calibration / assay buffer",
    preparation: "Dissolve 6.57 g of potassium chloride R in water R and add 119.0 mL of 0.1 M hydrochloric acid. Dilute to 1000.0 mL with water R.",
    standardization: "EP Reference standard (Ref: 4000200).",
    formula: "KCl-HCl system | Target pH: 2.00",
    additionalInfo: "Excellent calibration standard for highly acidic electrochemical cells."
  },
  {
    id: "bu-6",
    name: "Phosphate Buffer Solution pH 2.0",
    category: "Buffers",
    purpose: "Acidic phosphate mobile phase buffer",
    preparation: "Dissolve 8.95 g of disodium hydrogen phosphate R and 3.40 g of potassium dihydrogen phosphate R in water R and dilute to 1000.0 mL with the same solvent. If necessary adjust the pH with phosphoric acid R.",
    standardization: "EP Reference standard (Ref: 4007900).",
    formula: "Na2HPO4 - KH2PO4 | Target pH: 2.00",
    additionalInfo: "Standard mobile phase buffer for separating basic molecules in HPLC."
  },
  {
    id: "bu-7",
    name: "Sulfate Buffer Solution pH 2.0",
    category: "Buffers",
    purpose: "High ionic strength acidic buffer",
    preparation: "Dissolve 132.1 g of ammonium sulfate R in water R and dilute to 500.0 mL (Sol A). Cool and stir 14 mL of sulfuric acid R into 400 mL water R; dilute to 500.0 mL (Sol B). Mix equal volumes of A and B.",
    standardization: "EP Reference standard (Ref: 4008900).",
    formula: "(NH4)2SO4 - H2SO4 | Target pH: 2.00",
    additionalInfo: "Provides extremely stable acidic pH under high ionic strength parameters."
  },
  {
    id: "bu-8",
    name: "Buffer Solution pH 2.2",
    category: "Buffers",
    purpose: "Acidic phosphate buffer system",
    preparation: "Mix 6.7 mL of phosphoric acid R with 55.0 mL of a 40 g/L solution of sodium hydroxide R and dilute to 1000.0 mL with water R.",
    standardization: "EP Reference standard (Ref: 4010500).",
    formula: "H3PO4 - NaOH | Target pH: 2.20",
    additionalInfo: "Commonly used for liquid chromatography applications requiring moderate acidity."
  },
  {
    id: "bu-9",
    name: "Buffer Solution pH 2.5",
    category: "Buffers",
    purpose: "Standard HPLC mobile phase buffer",
    preparation: "Dissolve 100 g of potassium dihydrogen phosphate R in 800 mL of water R; adjust to pH 2.5 with hydrochloric acid R and dilute to 1000.0 mL with water R.",
    standardization: "EP Reference standard (Ref: 4000300).",
    formula: "KH2PO4 - HCl | Target pH: 2.50",
    additionalInfo: "High solubility buffer ideal for reverse-phase chromatography."
  },
  {
    id: "bu-10",
    name: "Phosphate Buffer Solution pH 2.8",
    category: "Buffers",
    purpose: "Acidic mobile phase buffer",
    preparation: "Dissolve 7.8 g of sodium dihydrogen phosphate R in 900 mL of water R, adjust to pH 2.8 with phosphoric acid R and dilute to 1000 mL with the same solvent.",
    standardization: "EP Reference standard (Ref: 4010600).",
    formula: "NaH2PO4 - H3PO4 | Target pH: 2.80",
    additionalInfo: "Commonly used in chromatograms of peptide mixtures and organic acids."
  },
  {
    id: "bu-11",
    name: "Buffer Solution pH 3.0",
    category: "Buffers",
    purpose: "Citrate-HCl buffer system",
    preparation: "Dissolve 21.0 g of citric acid R in 200 mL of 1 M sodium hydroxide and dilute to 1000 mL. Dilute 40.3 mL of this solution to 100.0 mL with 0.1 M hydrochloric acid.",
    standardization: "EP Reference standard (Ref: 4008000).",
    formula: "Citric acid - NaOH - HCl | Target pH: 3.00",
    additionalInfo: "A reliable carboxylic acid buffer for spectrophotometric research."
  },
  {
    id: "bu-12",
    name: "0.25 M Citrate Buffer Solution pH 3.0",
    category: "Buffers",
    purpose: "High capacity acidic citrate buffer",
    preparation: "Dissolve 4.8 g of citric acid R in 80 mL of water R. Adjust the pH with 1 M sodium hydroxide and dilute to 100.0 mL with water R.",
    standardization: "EP Reference standard (Ref: 4012600).",
    formula: "Citric acid - NaOH | Target pH: 3.00",
    additionalInfo: "0.25 M formulation provides superior buffering capacity against strong acid ingress."
  },
  {
    id: "bu-13",
    name: "Phosphate Buffer Solution pH 3.0 R1",
    category: "Buffers",
    purpose: "Monobasic potassium phosphate buffer",
    preparation: "Dissolve 3.40 g of potassium dihydrogen phosphate R in 900 mL of water R. Adjust to pH 3.0 with phosphoric acid R and dilute to 1000.0 mL with water R.",
    standardization: "EP Reference standard (Ref: 4010000).",
    formula: "KH2PO4 - H3PO4 | Target pH: 3.00",
    additionalInfo: "Standard buffer for compendial drug assays and HPLC runs."
  },
  {
    id: "bu-14",
    name: "Phosphate Buffer Solution pH 3.2",
    category: "Buffers",
    purpose: "High sensitivity acidic buffer",
    preparation: "To 900 mL of a 4 g/L solution of sodium dihydrogen phosphate R, add 100 mL of a 2.5 g/L solution of phosphoric acid R. Adjust the pH if necessary.",
    standardization: "EP Reference standard (Ref: 4008100).",
    formula: "NaH2PO4 - H3PO4 | Target pH: 3.20",
    additionalInfo: "Highly stable solution for standard capillary electrophoresis procedures."
  },
  {
    id: "bu-15",
    name: "Buffer Solution pH 3.5",
    category: "Buffers",
    purpose: "Ammonium acetate-HCl heavy metals limit buffer",
    preparation: "Dissolve 25.0 g of ammonium acetate R in 25 mL of water R and add 38.0 mL of hydrochloric acid R1. Adjust the pH to 3.5 with dilute HCl or dilute ammonia R1. Dilute to 100.0 mL.",
    standardization: "EP Reference standard (Ref: 4000600).",
    formula: "NH4Ac - HCl | Target pH: 3.50",
    additionalInfo: "The standard buffer for executing the official European Pharmacopoeia Heavy Metals limit test."
  },
  {
    id: "bu-16",
    name: "Phosphate Buffer Solution pH 3.5",
    category: "Buffers",
    purpose: "Acidic potassium phosphate buffer",
    preparation: "Dissolve 68.0 g of potassium dihydrogen phosphate R in water R and dilute to 1000.0 mL. Adjust the pH to 3.5 with phosphoric acid R.",
    standardization: "EP Reference standard (Ref: 4000700).",
    formula: "KH2PO4 - H3PO4 | Target pH: 3.50",
    additionalInfo: "Provides an optimal acidic medium for standard reverse phase separation."
  },
  {
    id: "bu-17",
    name: "Buffer Solution pH 3.6",
    category: "Buffers",
    purpose: "Phthalate-HCl acidic buffer",
    preparation: "To 250.0 mL of 0.2 M potassium hydrogen phthalate R add 11.94 mL of 0.2 M hydrochloric acid. Dilute to 1000.0 mL with water R.",
    standardization: "EP Reference standard (Ref: 4000800).",
    formula: "KHP - HCl | Target pH: 3.60",
    additionalInfo: "A highly stable reference buffer with low temperature coefficient."
  },
  {
    id: "bu-18",
    name: "Sodium Acetate Buffer Solution pH 4.0 (0.1 M)",
    category: "Buffers",
    purpose: "Standard acetate buffer system",
    preparation: "Dissolve 822 mg of sodium acetate R in 100 mL water R (Sol A). Dilute 1.44 mL of glacial acetic acid R in 250 mL water R (Sol B). Titrate 100 mL of Sol B with ~20 mL of Sol A.",
    standardization: "EP Reference standard (Ref: 4013800).",
    formula: "NaAc - HAc | Target pH: 4.00",
    additionalInfo: "0.1 M buffer for enzyme assay kinetic studies."
  },
  {
    id: "bu-19",
    name: "Acetate Buffer Solution pH 4.4",
    category: "Buffers",
    purpose: "High concentration acetate buffer",
    preparation: "Dissolve 136 g of sodium acetate R and 77 g of ammonium acetate R in water R and dilute to 1000.0 mL. Add 250.0 mL of glacial acetic acid R and mix.",
    standardization: "EP Reference standard (Ref: 4001100).",
    formula: "NaAc - NH4Ac - HAc | Target pH: 4.40",
    additionalInfo: "A robust buffer for acidic dissolution environments."
  },
  {
    id: "bu-20",
    name: "Phthalate Buffer Solution pH 4.4",
    category: "Buffers",
    purpose: "Phthalate-NaOH buffer system",
    preparation: "Dissolve 2.042 g of potassium hydrogen phthalate R in 50 mL of water R, add 7.5 mL of 0.2 M sodium hydroxide and dilute to 200.0 mL with water R.",
    standardization: "EP Reference standard (Ref: 4001200).",
    formula: "KHP - NaOH | Target pH: 4.40",
    additionalInfo: "Perfect for secondary pH electrode calibration tests."
  },
  {
    id: "bu-21",
    name: "Acetate Buffer Solution pH 4.5 (EP)",
    category: "Buffers",
    purpose: "Ammonium acetate-Acetic acid buffer system",
    preparation: "Dissolve 77.1 g of ammonium acetate R in water R. Add 70 mL of glacial acetic acid R and dilute to 1000.0 mL with water R.",
    standardization: "EP Reference standard (Ref: 4012500).",
    formula: "NH4Ac - HAc | Target pH: 4.50",
    additionalInfo: "Highly buffer-stable system for testing tablet release profiles."
  },
  {
    id: "bu-22",
    name: "0.05 M Phosphate Buffer Solution pH 4.5",
    category: "Buffers",
    purpose: "Standard potassium phosphate buffer",
    preparation: "Dissolve 6.80 g of potassium dihydrogen phosphate R in 1000.0 mL of water R. Adjust pH with KOH if necessary.",
    standardization: "EP Reference standard (Ref: 4009000).",
    formula: "KH2PO4 system (0.05 M) | Target pH: 4.50",
    additionalInfo: "A staple buffer for standard tablet dissolution monographs."
  },
  {
    id: "bu-23",
    name: "Sodium Acetate Buffer Solution pH 4.5",
    category: "Buffers",
    purpose: "Sodium acetate-Acetic acid buffer system",
    preparation: "Dissolve 63 g of anhydrous sodium acetate R in water R, add 90 mL of acetic acid R and adjust to pH 4.5. Dilute to 1000 mL with water R.",
    standardization: "EP Reference standard (Ref: 4010100).",
    formula: "NaAc - HAc | Target pH: 4.50",
    additionalInfo: "Specifically designed for general pharmaceutical assay conditions."
  },
  {
    id: "bu-24",
    name: "Acetate Buffer Solution pH 4.6",
    category: "Buffers",
    purpose: "Dilute sodium acetate buffer",
    preparation: "Dissolve 5.4 g of sodium acetate R in 50 mL of water R, add 2.4 g of glacial acetic acid R and dilute to 100.0 mL with water R. Adjust pH if necessary.",
    standardization: "EP Reference standard (Ref: 4001400).",
    formula: "NaAc - HAc | Target pH: 4.60",
    additionalInfo: "Commonly used in chemical test procedures requiring pH 4.6 control."
  },
  {
    id: "bu-25",
    name: "Succinate Buffer Solution pH 4.6",
    category: "Buffers",
    purpose: "Succinic acid-based buffer system",
    preparation: "Dissolve 11.8 g of succinic acid R in a mixture of 600 mL of water R and 82 mL of 1 M sodium hydroxide. Dilute to 1000.0 mL with water R.",
    standardization: "EP Reference standard (Ref: 4001500).",
    formula: "Succinic acid - NaOH | Target pH: 4.60",
    additionalInfo: "Excellent alternative where acetate buffers interfere with biochemical reactions."
  },
  {
    id: "bu-26",
    name: "Acetate Buffer Solution pH 4.7 R1",
    category: "Buffers",
    purpose: "Pure acetate buffer system",
    preparation: "Dissolve 136.1 g of sodium acetate R in 500 mL of water R. Mix with 250 mL of dilute acetic acid R.",
    standardization: "EP Reference standard (Ref: 4013600).",
    formula: "NaAc - HAc | Target pH: 4.70",
    additionalInfo: "Provides optimal buffering at the pKa of acetic acid."
  },
  {
    id: "bu-27",
    name: "Citrate Buffer Solution pH 5.0",
    category: "Buffers",
    purpose: "Standard citrate buffer system",
    preparation: "Prepare a solution containing 20.1 g/L of citric acid R and 8.0 g/L of sodium hydroxide R. Adjust the pH with dilute hydrochloric acid R.",
    standardization: "EP Reference standard (Ref: 4010700).",
    formula: "Citric acid - NaOH - HCl | Target pH: 5.00",
    additionalInfo: "Ideal for chelating metal ions in acidic solutions."
  },
  {
    id: "bu-28",
    name: "Phosphate Buffer Solution pH 5.0",
    category: "Buffers",
    purpose: "Acidic potassium phosphate buffer",
    preparation: "Dissolve 2.72 g of potassium dihydrogen phosphate R in 800 mL of water R. Adjust the pH with 1 M potassium hydroxide and dilute to 1000 mL with water R.",
    standardization: "EP Reference standard (Ref: 4011300).",
    formula: "KH2PO4 - KOH | Target pH: 5.00",
    additionalInfo: "Provides stable phosphate pH 5.0 conditions for enzyme stabilization."
  },
  {
    id: "bu-29",
    name: "Buffer Solution pH 5.2",
    category: "Buffers",
    purpose: "Phthalate-NaOH buffer system",
    preparation: "Dissolve 1.02 g of potassium hydrogen phthalate R in 30.0 mL of 0.1 M sodium hydroxide. Dilute to 100.0 mL with water R.",
    standardization: "EP Reference standard (Ref: 4001700).",
    formula: "KHP - NaOH | Target pH: 5.20",
    additionalInfo: "A reliable pH calibration buffer."
  },
  {
    id: "bu-30",
    name: "Acetate-Edetate Buffer Solution pH 5.5",
    category: "Buffers",
    purpose: "Stabilized acetate-EDTA buffer",
    preparation: "Dissolve 250 g of ammonium acetate R and 15 g of sodium edetate R in 400 mL of water R and add 125 mL of glacial acetic acid R.",
    standardization: "EP Reference standard (Ref: 4001900).",
    formula: "NH4Ac - EDTA - HAc | Target pH: 5.50",
    additionalInfo: "EDTA acts to sequester trace metals while acetate buffers at pH 5.5."
  },
  {
    id: "bu-31",
    name: "Buffer Solution pH 5.5",
    category: "Buffers",
    purpose: "Pure sodium acetate buffer",
    preparation: "Dissolve 54.4 g of sodium acetate R in 50 mL of water R, heating to 35 °C if necessary. After cooling, slowly add 10 mL of anhydrous acetic acid R. Dilute to 100.0 mL with water R.",
    standardization: "EP Reference standard (Ref: 4001800).",
    formula: "NaAc - HAc | Target pH: 5.50",
    additionalInfo: "Highly concentrated acetate buffer for quick release assay runs."
  },
  {
    id: "bu-32",
    name: "Phosphate-Citrate Buffer Solution pH 5.5",
    category: "Buffers",
    purpose: "High buffering capacity dual system",
    preparation: "Mix 56.85 mL of a 28.4 g/L solution of anhydrous disodium hydrogen phosphate R and 43.15 mL of a 21 g/L solution of citric acid R.",
    standardization: "EP Reference standard (Ref: 4008700).",
    formula: "Na2HPO4 - Citric acid | Target pH: 5.50",
    additionalInfo: "Dual system provides superior buffering capacity across a broad range."
  },
  {
    id: "bu-33",
    name: "Phosphate Buffer Solution pH 5.8",
    category: "Buffers",
    purpose: "Phosphate buffer for mobile phase prep",
    preparation: "Dissolve 1.19 g of disodium hydrogen phosphate dihydrate R and 8.25 g of potassium dihydrogen phosphate R in water R and dilute to 1000.0 mL.",
    standardization: "EP Reference standard (Ref: 4002100).",
    formula: "Na2HPO4 - KH2PO4 | Target pH: 5.80",
    additionalInfo: "A very popular buffer for pharmaceutical chromatography."
  },
  {
    id: "bu-34",
    name: "Diethylammonium Phosphate Buffer Solution pH 6.0",
    category: "Buffers",
    purpose: "Specialized ion-pairing HPLC buffer",
    preparation: "Dilute 68 mL of phosphoric acid R to 500 mL with water R (Sol A). To 25 mL of Sol A, add 450 mL water R and 6 mL diethylamine R. Adjust to pH 6.0 ± 0.05. Dilute to 500 mL.",
    standardization: "EP Reference standard (Ref: 4002300).",
    formula: "Diethylamine - H3PO4 | Target pH: 6.00",
    additionalInfo: "Excellent for ion-pair reverse phase chromatography of polar compounds."
  },
  {
    id: "bu-35",
    name: "Phosphate Buffer Solution pH 6.0 R1",
    category: "Buffers",
    purpose: "Phosphate-NaOH buffer system",
    preparation: "Dissolve 6.8 g of sodium dihydrogen phosphate R in water R and dilute to 1000.0 mL. Adjust the pH with strong sodium hydroxide solution R.",
    standardization: "EP Reference standard (Ref: 4002500).",
    formula: "NaH2PO4 - NaOH | Target pH: 6.00",
    additionalInfo: "Standard analytical phosphate buffer."
  },
  {
    id: "bu-36",
    name: "0.5 M Phthalate Buffer Solution pH 6.4",
    category: "Buffers",
    purpose: "High capacity phthalate buffer",
    preparation: "Dissolve 100 g of potassium hydrogen phthalate R in water R and dilute to 1000.0 mL. Adjust to pH 6.4 with strong sodium hydroxide R.",
    standardization: "EP Reference standard (Ref: 4009200).",
    formula: "KHP - NaOH (0.5 M) | Target pH: 6.40",
    additionalInfo: "Extremely high capacity buffer used in specific enzymatic essays."
  },
  {
    id: "bu-37",
    name: "Imidazole Buffer Solution pH 6.5",
    category: "Buffers",
    purpose: "Biocompatible imidazole buffer",
    preparation: "Dissolve 6.81 g of imidazole R, 1.23 g of magnesium sulfate R and 0.73 g of calcium sulfate R in 752 mL of 0.1 M hydrochloric acid. Dilute to 1000.0 mL with water R.",
    standardization: "EP Reference standard (Ref: 4003000).",
    formula: "Imidazole - MgSO4 - CaSO4 - HCl | Target pH: 6.50",
    additionalInfo: "Maintains physiological mimicry with magnesium and calcium ions."
  },
  {
    id: "bu-38",
    name: "0.1 M Phosphate Buffer Solution pH 6.5",
    category: "Buffers",
    purpose: "High strength neutral phosphate buffer",
    preparation: "Dissolve 13.80 g of sodium dihydrogen phosphate monohydrate R in 900 mL of distilled water R. Adjust pH using a 400 g/L solution of sodium hydroxide R. Dilute to 1000 mL.",
    standardization: "EP Reference standard (Ref: 4010800).",
    formula: "NaH2PO4 - NaOH (0.1 M) | Target pH: 6.50",
    additionalInfo: "Highly stable buffer for protein assay assays."
  },
  {
    id: "bu-39",
    name: "Buffer Solution pH 6.6",
    category: "Buffers",
    purpose: "Phosphate neutral buffer system",
    preparation: "To 250.0 mL of 0.2 M potassium dihydrogen phosphate R, add 89.0 mL of 0.2 M sodium hydroxide. Dilute to 1000.0 mL with water R.",
    standardization: "EP Reference standard (Ref: 4003100).",
    formula: "KH2PO4 - NaOH | Target pH: 6.60",
    additionalInfo: "Standard neutral phosphate buffer."
  },
  {
    id: "bu-40",
    name: "Maleate Buffer Solution pH 7.0",
    category: "Buffers",
    purpose: "Maleic acid-based buffer system",
    preparation: "Dissolve 10.0 g of sodium chloride R, 6.06 g of tris(hydroxymethyl)aminomethane R and 4.90 g of maleic anhydride R in 900 mL of water R. Adjust pH with 170 g/L NaOH. Dilute to 1000.0 mL.",
    standardization: "EP Reference standard (Ref: 4003600).",
    formula: "NaCl - Tris - Maleic Anhydride | Target pH: 7.00",
    additionalInfo: "Store at 2 °C to 8 °C; use within 3 days."
  },
  {
    id: "bu-41",
    name: "Tetrabutylammonium Buffer Solution pH 7.0",
    category: "Buffers",
    purpose: "Ion-pairing neutral chromatography buffer",
    preparation: "Dissolve 6.16 g of ammonium acetate R in a mixture of 15 mL of tetrabutylammonium hydroxide solution (400 g/L) R and 185 mL of water R. Adjust pH with nitric acid R.",
    standardization: "EP Reference standard (Ref: 4010900).",
    formula: "NH4Ac - TBAH - HNO3 | Target pH: 7.00",
    additionalInfo: "Outstanding mobile phase additive for resolving highly polar anionic compounds."
  },
  {
    id: "bu-42",
    name: "Tris(hydroxymethyl)aminomethane Buffer Solution pH 7.4",
    category: "Buffers",
    purpose: "Standard physiological Tris buffer",
    preparation: "Dissolve 30.3 g of tris(hydroxymethyl)aminomethane R in approximately 200 mL of water R. Add 183 mL of 1 M hydrochloric acid. Dilute to 500.0 mL with water R.",
    standardization: "EP Reference standard (Ref: 4012100).",
    formula: "Tris - HCl | Target pH: 7.40",
    additionalInfo: "The standard physiological buffer (pH is 7.7-7.8 at room temp, 7.4 at 37 °C)."
  },
  {
    id: "bu-43",
    name: "Buffer (HEPES) Solution pH 7.5",
    category: "Buffers",
    purpose: "Zwitterionic biochemical buffer",
    preparation: "Dissolve 2.38 g of 2-[4-(2-hydroxyethyl)piperazin-1-yl]ethanesulfonic acid R in 90 mL of water R. Adjust to pH 7.5 with sodium hydroxide solution R. Dilute to 100 mL.",
    standardization: "EP Reference standard (Ref: 4009700).",
    formula: "HEPES - NaOH | Target pH: 7.50",
    additionalInfo: "Superb zwitterionic buffer for cellular assays and drug absorption testing."
  },
  {
    id: "bu-44",
    name: "Total-Ionic-Strength-Adjustment Buffer (TISAB)",
    category: "Buffers",
    purpose: "Fluoride ion selective electrode buffer",
    preparation: "Dissolve 58.5 g of sodium chloride R, 57.0 mL of glacial acetic acid R, 61.5 g of sodium acetate R and 5.0 g of cyclohexylene-dinitrilotetra-acetic acid R in water and dilute to 500.0 mL. Adjust to pH 5.0 to 5.5.",
    standardization: "EP Reference standard (Ref: 4007700).",
    formula: "NaCl - HAc - NaAc - CDTA | Target pH: 5.25",
    additionalInfo: "Standard TISAB buffer for preventing complexation interference in fluoride ion analysis."
  },
  {
    id: "in-1",
    name: "Alphazurine 2G",
    category: "Indicators",
    purpose: "Visual contrast indicator for pH and redox systems",
    preparation: "Dissolve in water or alcohol according to specified procedures.",
    standardization: "Use a suitable grade.",
    formula: "Triarylmethane dye derivative",
    additionalInfo: "Commonly used as a contrast indicator in standard chemical titrations."
  },
  {
    id: "in-2",
    name: "Azo Violet",
    category: "Indicators",
    purpose: "Non-aqueous acid-base indicator (e.g., for weak acids in DMF)",
    preparation: "Dissolve 100 mg of Azo Violet in 100 mL of dimethylformamide (DMF) or suitable organic solvent.",
    standardization: "Visual transition from yellow/orange to deep blue-violet in basic non-aqueous media.",
    formula: "C12H9N3O4 | 259.22",
    additionalInfo: "Red powder. It melts at about 193°C, with decomposition."
  },
  {
    id: "in-3",
    name: "Bismuth Sulfite Indicator",
    category: "Indicators",
    purpose: "Selective microbiology media indicator and precipitate marker",
    preparation: "Prepare according to microbiology standard diagnostic formulas.",
    standardization: "Use a suitable grade.",
    formula: "Bismuth Sulfite formulation",
    additionalInfo: "Used to detect hydrogen sulfide production by Salmonella species in diagnostic tests."
  },
  {
    id: "in-4",
    name: "Brilliant Green Indicator",
    category: "Indicators",
    purpose: "pH indicator and selective bacteriostatic diagnostic agent",
    preparation: "Dissolve in water or alcohol according to specific procedures.",
    standardization: "See Reagents Section.",
    formula: "C27H34N2O4S (or derivative)",
    additionalInfo: "Highly sensitive triarylmethane dye."
  },
  {
    id: "in-5",
    name: "Brilliant Yellow",
    category: "Indicators",
    purpose: "pH indicator (Yellow to Red-Orange)",
    preparation: "Dissolve in water. Loss on drying at 60°C in vacuum for 1 hour is not more than 5%.",
    standardization: "Transition pH range: 6.4 (yellow) to 8.0 (red-orange).",
    formula: "C26H18N4Na2O8S | 592.49",
    additionalInfo: "Orange to rust-colored powder. Soluble in water."
  },
  {
    id: "in-6",
    name: "Bromocresol Blue",
    category: "Indicators",
    purpose: "pH indicator (Yellow to Blue) - Cross-reference",
    preparation: "Use Bromocresol Green.",
    standardization: "Transition pH range: 4.0 to 5.4.",
    formula: "See Bromocresol Green",
    additionalInfo: "Synonymous with Bromocresol Green in pharmacopeial terminology."
  },
  {
    id: "in-7",
    name: "Bromocresol Green",
    category: "Indicators",
    purpose: "pH Indicator (Yellow to Blue)",
    preparation: "Triturate 100 mg of Bromocresol Green with 1.4 mL of 0.05 N NaOH and dilute with water to 200 mL, or dissolve in alcohol.",
    standardization: "Transition pH range: 4.0 (yellow) to 5.4 (blue).",
    formula: "C21H14Br4O5S | 698.01",
    additionalInfo: "White or pale buff-colored powder. Slightly soluble in water; soluble in alcohol and in solutions of alkali hydroxides."
  },
  {
    id: "in-8",
    name: "Bromocresol Green Sodium Salt",
    category: "Indicators",
    purpose: "Water-soluble pH Indicator (Yellow to Blue)",
    preparation: "Dissolve 100 mg directly in carbon dioxide-free water to make 200 mL.",
    standardization: "Transition pH range: 4.0 (yellow) to 5.4 (blue).",
    formula: "C21H13Br4O5SNa | 720.00",
    additionalInfo: "Use a suitable grade. Highly water-soluble form of Bromocresol Green."
  },
  {
    id: "in-9",
    name: "Bromocresol Purple",
    category: "Indicators",
    purpose: "pH Indicator (Yellow to Purple)",
    preparation: "Triturate 100 mg of Bromocresol Purple with 1.9 mL of 0.05 N NaOH and dilute with water to 200 mL, or dissolve in alcohol.",
    standardization: "Transition pH range: 5.2 (yellow) to 6.8 (purple).",
    formula: "C21H16Br2O5S | 540.22",
    additionalInfo: "White to pink, crystalline powder. Insoluble in water; soluble in alcohol and in solutions of alkali hydroxides."
  },
  {
    id: "in-10",
    name: "Bromocresol Purple Sodium Salt",
    category: "Indicators",
    purpose: "Water-soluble pH Indicator (Greenish Yellow to Purple-Violet)",
    preparation: "Dissolve 100 mg directly in carbon dioxide-free water to make 200 mL.",
    standardization: "Transition pH range: 5.0 (greenish yellow) to 6.8 (purple-violet).",
    formula: "C21H15Br2O5SNa | 562.20",
    additionalInfo: "Black powder. Soluble in water. Melting range between 261°C and 264°C."
  },
  {
    id: "in-11",
    name: "Bromophenol Blue",
    category: "Indicators",
    purpose: "pH Indicator (Yellow to Blue)",
    preparation: "Triturate 100 mg of Bromophenol Blue with 1.5 mL of 0.05 N NaOH and dilute with water to 200 mL, or dissolve in alcohol.",
    standardization: "Transition pH range: 3.0 (yellow) to 4.6 (blue).",
    formula: "C19H10Br4O5S | 669.96",
    additionalInfo: "Pinkish crystals. Insoluble in water; soluble in alcohol and in solutions of alkali hydroxides."
  },
  {
    id: "in-12",
    name: "Bromophenol Blue Sodium",
    category: "Indicators",
    purpose: "Water-soluble pH Indicator (Yellow to Blue)",
    preparation: "Dissolve 100 mg directly in carbon dioxide-free water to make 200 mL.",
    standardization: "Transition pH range: 3.0 (yellow) to 4.6 (blue).",
    formula: "C19H9Br4O5SNa | 646.36",
    additionalInfo: "Pinkish crystals. Soluble in water and in alcohol. Highly water-soluble form of Bromophenol Blue."
  },
  {
    id: "in-13",
    name: "Bromothymol Blue",
    category: "Indicators",
    purpose: "pH Indicator (Yellow to Blue)",
    preparation: "Triturate 100 mg of Bromothymol Blue with 1.6 mL of 0.05 N NaOH and dilute with water to 200 mL, or dissolve in alcohol.",
    standardization: "Transition pH range: 6.0 (yellow) to 7.6 (blue).",
    formula: "C27H28Br2O5S | 624.38",
    additionalInfo: "Cream-colored powder. Insoluble in water; soluble in alcohol and in solutions of alkali hydroxides."
  },
  {
    id: "in-14",
    name: "Congo Red Indicator",
    category: "Indicators",
    purpose: "pH and Adsorption Indicator (Blue-Violet to Red)",
    preparation: "Dissolve 100 mg of Congo Red in 100 mL of water (approx. 0.1% TS).",
    standardization: "Transition range: approximately pH 3.0 (blue-violet) to 5.0 (red).",
    formula: "C32H22N6Na2O6S2",
    additionalInfo: "See Reagents Section. Widely used for both dye assays and pH checks."
  },
  {
    id: "in-15",
    name: "Cresol Red",
    category: "Indicators",
    purpose: "pH Indicator (Yellow to Red)",
    preparation: "Triturate 100 mg of Cresol Red with 2.6 mL of 0.05 N NaOH and dilute with water to 200 mL, or dissolve in alcohol.",
    standardization: "Transition pH range: 7.2 (yellow) to 8.8 (red).",
    formula: "C21H18O5S | 382.43",
    additionalInfo: "Red-brown powder. Slightly soluble in water; soluble in alcohol and in dilute solutions of alkali hydroxides."
  },
  {
    id: "in-16",
    name: "Crystal Violet",
    category: "Indicators",
    purpose: "Non-Aqueous Acid-Base Indicator (Violet to Emerald-Green)",
    preparation: "Dissolve 100 mg of Crystal Violet in 100 mL of glacial acetic acid.",
    standardization: "Sensitiveness: 20 mL of 1:10000 dilution in glacial acetic acid titrated with 0.1 N perchloric acid VS requires <= 0.10 mL to produce emerald-green.",
    formula: "C25H30ClN3 | 407.98",
    additionalInfo: "Dark-green crystals. Slightly soluble in water; sparingly soluble in alcohol and in glacial acetic acid. Solutions are deep violet."
  },
  {
    id: "in-17",
    name: "Eosin Y Indicator",
    category: "Indicators",
    purpose: "Argentometric Adsorption Indicator (Halides Titration)",
    preparation: "Dissolve 500 mg of Eosin Y in 100 mL of water (approx. 0.5% TS).",
    standardization: "Transition: Sharp adsorption color change on silver chloride/bromide precipitates.",
    formula: "C20H6Br4Na2O5 | 691.86",
    additionalInfo: "Red to brownish-red pieces or powder. Soluble in water and alcohol. Dye content approx 80%."
  },
  {
    id: "in-18",
    name: "Eriochrome Black T",
    category: "Indicators",
    purpose: "Complexometric Metal Indicator (EDTA Titrations)",
    preparation: "Dissolve 200 mg in 15 mL of triethanolamine and 5 mL of dehydrated alcohol (prepare fresh or refrigerate).",
    standardization: "Sensitiveness: 1 in 200,000 solution at pH 10 is pure blue; turns red-violet and then wine-red with magnesium ion addition.",
    formula: "C20H12N3NaO7S | 461.38",
    additionalInfo: "Brownish-black powder with faint metallic sheen. Soluble in alcohol, methanol, and hot water."
  },
  {
    id: "in-19",
    name: "Eriochrome Black T Trituration",
    category: "Indicators",
    purpose: "Solid Complexometric Metal Indicator Mixture",
    preparation: "Grind 200 mg of Eriochrome Black T to a fine powder with 20 g of potassium chloride.",
    standardization: "Used as solid powder addition in EDTA titrations.",
    formula: "Eriochrome Black T : KCl (1 : 100)",
    additionalInfo: "Solid trituration format extends indicator shelf-life compared to liquid TS form."
  },
  {
    id: "in-20",
    name: "Litmus",
    category: "Indicators",
    purpose: "General pH Indicator (Red to Blue)",
    preparation: "Boil litmus powder with alcohol, decant, then digest residue with water, filter and adjust pH.",
    standardization: "Transition interval: approximately pH 4.5 (red) to 8.0 (blue).",
    formula: "Plant-derived lichen extract complex",
    additionalInfo: "Blue powder, cubes, or pieces. Unsuitable for determining the pH of alkaloids, carbonates, and bicarbonates."
  },
  {
    id: "in-21",
    name: "Malachite Green Oxalate",
    category: "Indicators",
    purpose: "pH Indicator (Yellow to Green) and Dye Stain",
    preparation: "Dissolve 500 mg of Malachite Green Oxalate in water or alcohol.",
    standardization: "Transition pH range: 0.0 (yellow) to 2.0 (green).",
    formula: "[C23H25N2+]2 · [C2HO4-]2 · C2H2O4 | 927.00",
    additionalInfo: "Oxalate salt, crystallized with oxalic acid, of a triphenylmethane dye. Dark-green powder having a metallic luster."
  },
  {
    id: "in-22",
    name: "Methyl Orange",
    category: "Indicators",
    purpose: "Strong Acid / Weak Base Neutralization Indicator (Pink to Yellow)",
    preparation: "Dissolve 100 mg of Methyl Orange in 100 mL of water, filter if necessary.",
    standardization: "Transition pH range: 3.2 (pink) to 4.4 (yellow).",
    formula: "C14H14N3NaO3S | 327.33",
    additionalInfo: "Sodium salt of dimethylaminoazobenzene sulfonic acid. Orange-yellow powder. Slightly soluble in cold water; readily soluble in hot water."
  },
  {
    id: "in-23",
    name: "Methyl Red",
    category: "Indicators",
    purpose: "pH Indicator (Red to Yellow)",
    preparation: "Triturate 100 mg of Methyl Red with 7.4 mL of 0.05 N NaOH and dilute with water/alcohol to 200 mL.",
    standardization: "Transition pH range: 4.2 (red) to 6.2 (yellow).",
    formula: "C15H15N3O2·HCl | 305.76",
    additionalInfo: "Dark-red powder or violet crystals. Sparingly soluble in water; soluble in alcohol."
  },
  {
    id: "in-24",
    name: "Methyl Red Sodium",
    category: "Indicators",
    purpose: "Water-soluble pH Indicator (Red to Yellow)",
    preparation: "Dissolve 100 mg directly in carbon dioxide-free water to make 200 mL.",
    standardization: "Transition pH range: 4.2 (red) to 6.2 (yellow).",
    formula: "C15H14N3O2Na | 291.28",
    additionalInfo: "Orange-brown powder. Freely soluble in cold water and in alcohol."
  },
  {
    id: "in-25",
    name: "Methyl Yellow",
    category: "Indicators",
    purpose: "pH Indicator (Red to Yellow)",
    preparation: "Dissolve 100 mg of Methyl Yellow in 100 mL of alcohol.",
    standardization: "Transition pH range: 2.9 (red) to 4.0 (yellow).",
    formula: "C14H15N3 | 225.29",
    additionalInfo: "p-Dimethylaminoazobenzene. Yellow crystals. Insoluble in water; soluble in alcohol, ether, and mineral acids."
  },
  {
    id: "in-26",
    name: "p-Naphtholbenzein",
    category: "Indicators",
    purpose: "Non-Aqueous Acid-Base Indicator (Orange to Green)",
    preparation: "Dissolve 100 mg of p-Naphtholbenzein in 100 mL of alcohol or glacial acetic acid.",
    standardization: "Transition pH range: 8.8 (orange) to 10.0 (green).",
    formula: "C27H20O2 | 374.43",
    additionalInfo: "Reddish brown powder. Insoluble in water; soluble in alcohol, benzene, ether, and glacial acetic acid."
  },
  {
    id: "in-27",
    name: "Neutral Red",
    category: "Indicators",
    purpose: "pH Indicator (Red to Orange)",
    preparation: "Dissolve 100 mg of Neutral Red in 100 mL of alcohol.",
    standardization: "Transition pH range: 6.8 (red) to 8.0 (orange).",
    formula: "C15H16N4·HCl | 288.78",
    additionalInfo: "Reddish to olive-green, coarse powder. Sparingly soluble in water and in alcohol."
  },
  {
    id: "in-28",
    name: "Nile Blue Hydrochloride",
    category: "Indicators",
    purpose: "pH and Lipid Indicator (Blue to Pink)",
    preparation: "Dissolve 100 mg of Nile Blue Hydrochloride in alcohol or glacial acetic acid.",
    standardization: "Transition pH range: 9.0 (blue) to 13.0 (pink).",
    formula: "C20H20ClN3O | 353.85",
    additionalInfo: "Slightly soluble in alcohol and in glacial acetic acid. Highly sensitive dye marker."
  },
  {
    id: "in-29",
    name: "Oracet Blue B",
    category: "Indicators",
    purpose: "Non-Aqueous Volumetric Indicator (Blue to Pink)",
    preparation: "Dissolve 100 mg of Oracet Blue B in 100 mL of glacial acetic acid.",
    standardization: "Color transition in non-aqueous media: changes from Blue (basic) through Purple (neutral) to Pink (acidic).",
    formula: "Mixture of C21H16N2O2 and C20H14N2O2",
    additionalInfo: "Also known as Solvent Blue 19. Excellent for standard non-aqueous titrations."
  },
  {
    id: "in-30",
    name: "Phenol Red",
    category: "Indicators",
    purpose: "pH Indicator (Yellow to Red)",
    preparation: "Triturate 100 mg of Phenol Red with 5.7 mL of 0.02 N NaOH and dilute with water to 200 mL, or dissolve in alcohol.",
    standardization: "Transition pH range: 6.8 (yellow) to 8.2 (red).",
    formula: "C19H14O5S | 354.38",
    additionalInfo: "Crystalline powder, bright to dark red. Slightly soluble in water; freely soluble in alkali carbonates."
  },
  {
    id: "in-31",
    name: "Phenolphthalein",
    category: "Indicators",
    purpose: "Strong Acid / Strong Base Neutralization Indicator",
    preparation: "Dissolve 1 g of Phenolphthalein in 100 mL of alcohol (approx. 1% TS).",
    standardization: "Transition pH range: 8.0 (colorless) to 10.0 (red).",
    formula: "C20H14O4 | 318.32",
    additionalInfo: "White or faintly yellowish-white, crystalline powder. Insoluble in water; soluble in alcohol."
  },
  {
    id: "in-32",
    name: "Quinaldine Red",
    category: "Indicators",
    purpose: "pH Indicator (Colorless to Red)",
    preparation: "Dissolve 100 mg of Quinaldine Red in 100 mL of alcohol.",
    standardization: "Transition pH range: 1.4 (colorless) to 3.2 (red).",
    formula: "C21H23IN2 | 430.33",
    additionalInfo: "Dark blue-black powder. Sparingly soluble in water; freely soluble in alcohol. Melts at about 260°C, with decomposition."
  },
  {
    id: "in-33",
    name: "2-(4-Sulfophenylazo)-1,8-dihydroxy-3,6-naphthalenedisulfonic Acid, Trisodium Salt",
    category: "Indicators",
    purpose: "Analytical spectrophotometric indicator",
    preparation: "Dissolve 100 mg in carbon dioxide-free water to make 100 mL.",
    standardization: "Red clear solution.",
    formula: "C16H9N2O11S3Na3 | 570.42",
    additionalInfo: "Also synonymous with 4,5-Dihydroxy-3-(p-sulfophenylazo)-2,7-naphthalenedisulfonic Acid, Trisodium Salt."
  },
  {
    id: "in-34",
    name: "Thymol Blue",
    category: "Indicators",
    purpose: "Dual Range pH Indicator (Acid: Red-Yellow | Alkaline: Yellow-Blue)",
    preparation: "Triturate 100 mg of Thymol Blue with 4.3 mL of 0.05 N NaOH and dilute with water to 200 mL, or dissolve in alcohol.",
    standardization: "Acid transition range: pH 1.2 (red) to 2.8 (yellow). Alkaline transition range: pH 8.0 (yellow) to 9.2 (blue).",
    formula: "C27H30O5S | 466.59",
    additionalInfo: "Dark-colored, crystalline powder. Slightly soluble in water; soluble in alcohol and dilute alkali."
  },
  {
    id: "in-35",
    name: "Thymolphthalein",
    category: "Indicators",
    purpose: "pH Indicator (Colorless to Blue)",
    preparation: "Dissolve 100 mg of Thymolphthalein in 100 mL of alcohol.",
    standardization: "Transition pH range: 9.3 (colorless) to 10.5 (blue).",
    formula: "C28H30O4 | 430.54",
    additionalInfo: "White to slightly yellow, crystalline powder. Insoluble in water; soluble in alcohol and in solutions of alkali hydroxides."
  },
  {
    id: "in-36",
    name: "Xylenol Orange",
    category: "Indicators",
    purpose: "Complexometric Metal Indicator (EDTA Titrations)",
    preparation: "Dissolve 100 mg of Xylenol Orange in 100 mL of alcohol, or dissolve sodium salt in water.",
    standardization: "In acid solution, it is lemon-yellow; its metal complexes are intensely red. Sharp endpoint for Bi, Cd, La, Pb, Hg, Sc, Th, or Zn titration with edetate disodium.",
    formula: "C31H28N2Na4O13S | 760.58",
    additionalInfo: "Orange powder. Soluble in alcohol and in water. Highly versatile and sensitive chelometric indicator."
  }
];
