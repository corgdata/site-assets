/* CORG Research | One clinic, three policies
 * Add <corg-three-policies></corg-three-policies> and load this classic script.
 * The standalone attribute lets the appearance button also set the page background.
 * All styles and the supplied three-policies-data.json are embedded. No dependencies.
 */
(() => {
  'use strict';
  if (customElements.get('corg-three-policies')) return;
  const data = {
 "header": {
  "study": "One clinic, three policies: benefit and diversity cost of embryo-selection rules in a governed synthetic pool",
  "record": 25343239,
  "concept_doi": "10.5281/zenodo.23553645",
  "current_version_doi": "10.5281/zenodo.25343239",
  "note_on_ids": "The deposit record for the current version (version 8, December 17, 2026) lists record 25343239 and version DOI 10.5281/zenodo.25343239, with the concept DOI 10.5281/zenodo.23553645 unchanged.",
  "what_this_file_is": "The numbers behind the figures and tables of the paper above, taken from the deposited result and conclusion files of scenario S2 of the Biological Systems Modeling scenario program. The paper reports two tiers: a frozen tier with a greedy capped rule (P3), and a second tier under Amendment A-S2 with a projected-cohort capped rule (P3b). Both tiers are carried here, in separate sections, under their own names.",
  "fields": "design_and_panel: the frozen design and the five-locus panel. policies: what each policy code means. founder_values_and_thresholds: founder score values, the cap, and the guardrail bounds. second_tier_projected_cohort_cap: cohort mean score paths by policy and generation for the policies the deposited second-tier figure draws (P0, P2, P3b), the policy headline table, final frequencies, and the capped rule repair record. frozen_tier_greedy_cap: cohort mean score paths for the four frozen policies, the benefit against diversity cost points of the deposited first figure, the policy headline table, and the greedy capped rule fallback record."
 },
 "design_and_panel": {
  "scenario": "S2, with Amendment A-S2 for the second tier",
  "founders_diploid": 400,
  "families_per_generation": 200,
  "candidates_per_family": 4,
  "cohort_generations": 6,
  "replicates": 30,
  "master_seed": 20261023,
  "cap_per_generation": 0.02,
  "cap_rule_second_tier": "projected-cohort",
  "proxy_corr_target_P1": 0.5,
  "panel_loci": [
   "rs1805005",
   "rs1805006",
   "rs1805007",
   "rs1805008",
   "rs1805009"
  ],
  "panel_weights": [
   1.0,
   2.0,
   2.0,
   2.0,
   2.0
  ],
  "panel_source_freqs": [
   0.117413,
   0.009804,
   0.074081,
   0.077184,
   0.018239
  ]
 },
 "policies": {
  "P0": "random control: uniform choice among the four candidates",
  "P1": "phenotypic screen (proxy): choice by the highest observed score, where the observed score is the genetic score plus noise set so the correlation with the genetic score is 0.5 in expectation",
  "P2": "genetic best, uncapped: choice by the highest genetic score",
  "P3": "capped genetic, frozen greedy rule: the highest genetic score whose inclusion keeps every locus within the cap during assembly, with a random fallback when no candidate qualifies",
  "P3b": "capped genetic, projected-cohort rule (second tier): the genetic-best choice in every family first, then swaps in the assembled cohort until the cap holds"
 },
 "founder_values_and_thresholds": {
  "founder_mean_score_median": 0.95625,
  "founder_sd_median": 1.243654,
  "founder_expected_heterozygosity_median": 0.10891,
  "median_founder_freqs_by_locus": [
   0.11875,
   0.00875,
   0.0775,
   0.0775,
   0.018125
  ],
  "guardrail": {
   "retention_min": 0.95,
   "max_abs_displacement_max": 0.05,
   "reading": "A policy is inside the guardrail when its median heterozygosity retention is at least 0.95 and its median maximum per-locus displacement is at most 0.05."
  },
  "benefit_definition": "Final mean score gain over P0, in founder standard deviation units, on replicate medians.",
  "diversity_cost_measures": "Heterozygosity retention against the founder value of the same replicate, and maximum per-locus displacement from founder frequencies. The paper states that retention above 1 is a property of this panel and does not by itself show that diversity was preserved; the displacement measure is the one that separates the policies."
 },
 "second_tier_projected_cohort_cap": {
  "tier": "Second tier, Amendment A-S2: the projected-cohort cap (rule P3b)",
  "founder_mean_score_median": 0.95625,
  "score_trajectories_by_generation": {
   "generations": [
    0,
    1,
    2,
    3,
    4,
    5,
    6
   ],
   "note": "Generation 0 is the founder cohort, set to the median founder mean score, exactly as the deposited figure script make_figures_s2b.py draws it. Values are the median and quartiles across the 30 replicates, computed in the same way that script computes them. The script draws P0, P2, and P3b only.",
   "P0": {
    "median": [
     0.95625,
     0.975,
     0.98,
     0.9725,
     1.0225,
     1.0025,
     0.955
    ],
    "q1": [
     0.95625,
     0.9175,
     0.90375,
     0.805,
     0.79625,
     0.8075,
     0.795
    ],
    "q3": [
     0.95625,
     1.02875,
     1.07,
     1.07,
     1.14625,
     1.12875,
     1.15375
    ]
   },
   "P2": {
    "median": [
     0.95625,
     1.5525,
     2.3575,
     3.335,
     4.3275,
     5.04,
     5.8375
    ],
    "q1": [
     0.95625,
     1.4775,
     2.21375,
     3.13375,
     4.125,
     4.81,
     5.485
    ],
    "q3": [
     0.95625,
     1.66875,
     2.5725,
     3.56375,
     4.54625,
     5.605,
     6.54125
    ]
   },
   "P3b": {
    "median": [
     0.95625,
     1.22,
     1.285,
     1.2925,
     1.3,
     1.3,
     1.3
    ],
    "q1": [
     0.95625,
     1.15625,
     1.22625,
     1.245,
     1.26125,
     1.26125,
     1.265
    ],
    "q3": [
     0.95625,
     1.25375,
     1.315,
     1.33,
     1.335,
     1.335,
     1.335
    ]
   }
  },
  "policies_headline": {
   "P0": {
    "median_final_mean_score": 0.955,
    "benefit_gain_over_P0_founder_sd": 0.0,
    "median_he_retention": 0.997141,
    "median_max_abs_displacement": 0.0525,
    "guardrail": "OUTSIDE"
   },
   "P1": {
    "median_final_mean_score": 3.5225,
    "benefit_gain_over_P0_founder_sd": 2.06448,
    "median_he_retention": 2.622579,
    "median_max_abs_displacement": 0.289375,
    "guardrail": "OUTSIDE"
   },
   "P2": {
    "median_final_mean_score": 5.8375,
    "benefit_gain_over_P0_founder_sd": 3.92593,
    "median_he_retention": 3.214373,
    "median_max_abs_displacement": 0.505625,
    "guardrail": "OUTSIDE"
   },
   "P3b": {
    "median_final_mean_score": 1.3,
    "benefit_gain_over_P0_founder_sd": 0.277408,
    "median_he_retention": 1.304539,
    "median_max_abs_displacement": 0.02,
    "guardrail": "INSIDE"
   }
  },
  "guardrail_inside_replicates_of_30": {
   "P0": 7,
   "P1": 0,
   "P2": 0,
   "P3b": 30
  },
  "median_final_frequencies_by_policy": {
   "P0": [
    0.11375,
    0.005,
    0.07375,
    0.09125,
    0.015
   ],
   "P1": [
    0.24125,
    0.03,
    0.315,
    0.3275,
    0.0825
   ],
   "P2": [
    0.3725,
    0.055,
    0.5,
    0.55,
    0.14875
   ],
   "P3b": [
    0.1375,
    0.0275,
    0.0975,
    0.0975,
    0.0375
   ]
  },
  "median_final_expected_heterozygosity_by_policy": {
   "P0": 0.106611,
   "P1": 0.279319,
   "P2": 0.345836,
   "P3b": 0.141944
  },
  "p1_realized_correlation": {
   "mean": 0.50365,
   "range": [
    0.44739,
    0.574278
   ],
   "target": 0.5
  },
  "drift_floor_P0_max_abs_displacement": {
   "median": 0.0525,
   "q1": 0.038437,
   "q3": 0.066875,
   "min": 0.0175,
   "max": 0.07875
  },
  "p3b_repair_by_generation": {
   "generations": [
    1,
    2,
    3,
    4,
    5,
    6
   ],
   "median_swaps": [
    35.0,
    71.0,
    86.5,
    94.5,
    92.5,
    91.5
   ],
   "swaps_q1": [
    27.75,
    63.25,
    77.25,
    85.5,
    88.0,
    86.25
   ],
   "swaps_q3": [
    39.75,
    78.0,
    90.0,
    101.25,
    96.75,
    98.75
   ],
   "median_max_per_locus_displacement": [
    0.02,
    0.02,
    0.02,
    0.02,
    0.02,
    0.02
   ],
   "cap_met_fraction_by_generation": [
    1.0,
    1.0,
    1.0,
    0.966667,
    1.0,
    1.0
   ]
  },
  "p3b_repair_summary": {
   "swaps_total_median": 466.0,
   "swaps_total_range": [
    422,
    536
   ],
   "cap_met_fraction_of_replicate_generations": 0.994444,
   "cap_met_replicate_generations": "179 of 180",
   "cap_met_replicates_all_generations_of_30": 29,
   "stop_reason_tally": {
    "cap_met": 179,
    "no_repair": 1
   },
   "median_residual_breach_by_generation": [
    0.0,
    0.0,
    0.0,
    0.0,
    0.0,
    0.0
   ],
   "median_final_freqs": [
    0.1375,
    0.0275,
    0.0975,
    0.0975,
    0.0375
   ],
   "median_final_displacement_per_locus": [
    0.019375,
    0.019375,
    0.02,
    0.02,
    0.01875
   ],
   "single_cap_exception": {
    "replicate": 24,
    "generation": 4,
    "swaps": 90,
    "residual_breach": 0.00125,
    "max_displacement_that_generation": 0.02125,
    "stop_reason": "no_repair",
    "final_max_abs_displacement_of_replicate": 0.02
   }
  },
  "headline": {
   "capped_benefit_founder_sd": 0.277408,
   "fraction_of_uncapped_benefit_retained": 0.070661,
   "diversity_retention_p3b": 1.304539,
   "reading": "The projected-cohort capped rule keeps 0.0707 of the uncapped benefit (0.2774 of 3.9259 founder standard deviations), sits inside the guardrail on replicate medians and in each of the 30 replicates, and meets the cap in 179 of 180 replicate-generations."
  }
 },
 "frozen_tier_greedy_cap": {
  "tier": "Frozen tier, as first specified and run: the greedy capped rule (P3)",
  "score_trajectories_by_generation": {
   "generations": [
    0,
    1,
    2,
    3,
    4,
    5,
    6
   ],
   "note": "Generation 0 is the founder cohort, set to the median founder mean score, exactly as the deposited figure script make_figures_s2.py draws it. Values are the median and quartiles across the 30 replicates, computed in the same way that script computes them.",
   "P0": {
    "median": [
     0.95625,
     0.975,
     0.98,
     0.9725,
     1.0225,
     1.0025,
     0.955
    ],
    "q1": [
     0.95625,
     0.9175,
     0.90375,
     0.805,
     0.79625,
     0.8075,
     0.795
    ],
    "q3": [
     0.95625,
     1.02875,
     1.07,
     1.07,
     1.14625,
     1.12875,
     1.15375
    ]
   },
   "P1": {
    "median": [
     0.95625,
     1.27,
     1.635,
     2.0575,
     2.52,
     2.9775,
     3.5225
    ],
    "q1": [
     0.95625,
     1.19125,
     1.54625,
     1.92625,
     2.31375,
     2.7775,
     3.205
    ],
    "q3": [
     0.95625,
     1.385,
     1.74,
     2.23625,
     2.78375,
     3.37875,
     3.95125
    ]
   },
   "P2": {
    "median": [
     0.95625,
     1.5525,
     2.3575,
     3.335,
     4.3275,
     5.04,
     5.8375
    ],
    "q1": [
     0.95625,
     1.4775,
     2.21375,
     3.13375,
     4.125,
     4.81,
     5.485
    ],
    "q3": [
     0.95625,
     1.66875,
     2.5725,
     3.56375,
     4.54625,
     5.605,
     6.54125
    ]
   },
   "P3": {
    "median": [
     0.95625,
     0.98,
     1.0125,
     1.02,
     1.075,
     1.08,
     1.095
    ],
    "q1": [
     0.95625,
     0.91,
     0.91375,
     0.91375,
     0.9625,
     0.92,
     0.9125
    ],
    "q3": [
     0.95625,
     1.075,
     1.13875,
     1.1875,
     1.19375,
     1.28125,
     1.36
    ]
   }
  },
  "benefit_cost_points": {
   "note": "One point per policy, as the deposited figure script make_figures_s2.py draws Figure 1: benefit gain per replicate computed against the P0 median final score and the median founder standard deviation, heterozygosity retention per replicate; medians and quartiles across the 30 replicates.",
   "policies": {
    "P0": {
     "median_he_retention": 0.997141,
     "he_retention_q1": 0.804264,
     "he_retention_q3": 1.1656,
     "median_benefit_gain_founder_sd": 0.0,
     "benefit_gain_q1": -0.128653,
     "benefit_gain_q3": 0.159811
    },
    "P1": {
     "median_he_retention": 2.622579,
     "he_retention_q1": 2.512127,
     "he_retention_q3": 2.825421,
     "median_benefit_gain_founder_sd": 2.06448,
     "benefit_gain_q1": 1.809184,
     "benefit_gain_q3": 2.40923
    },
    "P2": {
     "median_he_retention": 3.214373,
     "he_retention_q1": 2.920711,
     "he_retention_q3": 3.465729,
     "median_benefit_gain_founder_sd": 3.92593,
     "benefit_gain_q1": 3.642491,
     "benefit_gain_q3": 4.491802
    },
    "P3": {
     "median_he_retention": 1.120529,
     "he_retention_q1": 1.010767,
     "he_retention_q3": 1.366681,
     "median_benefit_gain_founder_sd": 0.112571,
     "benefit_gain_q1": -0.034173,
     "benefit_gain_q3": 0.325653
    }
   }
  },
  "policies_headline": {
   "P0": {
    "median_final_mean_score": 0.955,
    "benefit_gain_over_P0_founder_sd": 0.0,
    "median_he_retention": 0.997141,
    "median_max_abs_displacement": 0.0525,
    "guardrail": "OUTSIDE"
   },
   "P1": {
    "median_final_mean_score": 3.5225,
    "benefit_gain_over_P0_founder_sd": 2.06448,
    "median_he_retention": 2.622579,
    "median_max_abs_displacement": 0.289375,
    "guardrail": "OUTSIDE"
   },
   "P2": {
    "median_final_mean_score": 5.8375,
    "benefit_gain_over_P0_founder_sd": 3.92593,
    "median_he_retention": 3.214373,
    "median_max_abs_displacement": 0.505625,
    "guardrail": "OUTSIDE"
   },
   "P3": {
    "median_final_mean_score": 1.095,
    "benefit_gain_over_P0_founder_sd": 0.112571,
    "median_he_retention": 1.120529,
    "median_max_abs_displacement": 0.054375,
    "guardrail": "OUTSIDE"
   }
  },
  "guardrail_inside_replicates_of_30": {
   "P0": 7,
   "P1": 0,
   "P2": 0,
   "P3": 10
  },
  "p3_fallback_record": {
   "cap_fallbacks_total_median": 1145.0,
   "cap_fallbacks_total_range": [
    958,
    1200
   ],
   "family_decisions_per_replicate": 1200,
   "median_fraction_of_decisions": 0.954,
   "cap_fallbacks_per_generation_median": [
    186.0,
    189.5,
    200.0,
    200.0,
    200.0,
    200.0
   ]
  },
  "headline": {
   "capped_benefit_founder_sd": 0.112571,
   "fraction_of_uncapped_benefit_retained": 0.028674,
   "reading": "The frozen greedy capped rule keeps 0.0287 of the uncapped benefit (0.1126 of 3.9259 founder standard deviations) and stays outside the guardrail. In a median of 95.4 percent of family decisions no candidate met the cap and the rule fell back to random choice."
  }
 }
};

  const css = `:host {
  display:block; color-scheme: light; 
  --paper:#fff; --sheet:#fff; --tint:#f5f7fa; --ink:#101112; --text:#101112;
  --muted:#555d67; --soft:#555d67; --line:#cdd2d9; --faint:#e2e7ee; --axis:#8d9ba9;
  --horizon:#f5f7fa; --floor:#e7ebf1; --floor-alt:#e2e7ee; --mesh:#cdd2d9;
  --teal:#154ee6; --bright:#154ee6; --wash:#edf3ff; --wash-deep:#c9d6f2; --active-text:#fff;
  --p0:#536170; --p1:#ad4a06; --p2:#154ee6; --p3:#00796c; --p3b:var(--p3);
  --bound:#ad4a06; --shadow:none;
  --serif:plexsans,"IBM Plex Sans",system-ui,-apple-system,Arial,sans-serif;
  --sans:plexsans,"IBM Plex Sans",system-ui,-apple-system,Arial,sans-serif;
  --mono:plexmono,"IBM Plex Mono",ui-monospace,"SFMono-Regular",Consolas,monospace;
  font:normal 16px/1.42 var(--sans); text-align:left; letter-spacing:normal;
  font-variant-numeric:tabular-nums lining-nums; color:var(--ink); background:transparent;
  -webkit-text-size-adjust:100%;
}
:host([appearance=dark]){
  color-scheme:dark;
  --paper:#101112; --sheet:#101112; --tint:#191c21; --ink:#f4f4f4; --text:#f4f4f4;
  --muted:#bbc3cf; --soft:#bbc3cf; --line:#404752; --faint:#2b333d; --axis:#748191;
  --horizon:#191c21; --floor:#303641; --floor-alt:#2b333d; --mesh:#404752;
  --teal:#86a9ff; --bright:#86a9ff; --wash:#1c2a47; --wash-deep:#2c3e63; --active-text:#0c1831;
  --p0:#c4cbd6; --p1:#f5a563; --p2:#86a9ff; --p3:#52d8c2;
  --bound:#f5a563; --shadow:none;
}
*,*::after,*::before { box-sizing:border-box }
h1,h2,h3,p,figure,dl,dd,dt { margin:0; padding:0 }
button,select { font:inherit; color:inherit; letter-spacing:inherit; cursor:pointer; touch-action:manipulation }
button { border:0; background:none; padding:0; margin:0; line-height:1.25 }
button:disabled { cursor:default; opacity:.38 }
button:focus-visible,select:focus-visible,[tabindex]:focus-visible { outline:2px solid var(--bright); outline-offset:2px; z-index:2 }
svg { display:block; flex:none; overflow:visible }
.icon { width:18px; height:18px; stroke:currentColor; stroke-width:1.75; stroke-linecap:round; stroke-linejoin:round; fill:none }
.wrap { container:figure / inline-size; margin:0 auto; width:100%; max-width:1100px }
.shell { padding:0 }
.sr-only { position:absolute; width:1px; height:1px; overflow:hidden; clip-path:inset(50%); white-space:nowrap }
.row { display:flex; align-items:center; gap:8px }
.spread { display:flex; align-items:center; justify-content:space-between; gap:12px }
.mast { margin-bottom:20px; min-height:34px }
.wordmark { gap:10px; font-size:20px; font-weight:700; letter-spacing:-.05em }
.emblem { width:30px; height:32px; color:var(--teal) }
.research { font:500 13px var(--mono); color:var(--muted); border-left:1px solid var(--line); margin-left:3px; padding-left:13px; letter-spacing:0; text-transform:none; line-height:1.1 }
.tools { gap:13px }
.tools button { border-radius:3px; color:var(--text); font-size:14px; font-weight:500 }
.tools [data-do=notes] { padding:8px 9px }
.square { display:inline-grid; place-items:center; width:36px; height:36px; background:transparent; border:1px solid var(--line); border-radius:3px; color:var(--ink) }
.square .icon { width:19px; height:19px }
h1 { font:600 clamp(32px,4.15cqw,45px)/1.1 var(--sans); color:var(--ink); letter-spacing:-.04em }
.subtitle { margin:8px 0 0; color:var(--muted); font-size:clamp(15px,1.44cqw,17px); line-height:1.45 }
.scene-tabs { display:flex; align-items:stretch; gap:32px; border-bottom:1px solid var(--line); margin:18px 0 20px }
.tab { display:flex; align-items:center; justify-content:center; gap:9px; padding:14px 3px 15px; font-size:16px; font-weight:560; position:relative; color:var(--muted) }
.tab .icon { display:none }
.tab[aria-selected=true] { color:var(--teal); font-weight:650 }
.tab[aria-selected=true]::after { content:""; position:absolute; bottom:-1px; left:0; right:0; height:3px; background:var(--bright); border-radius:3px 3px 0 0 }
.plate { background:transparent; border:0; border-radius:0; box-shadow:none; overflow:visible }
.main-grid { display:grid; grid-template-columns:minmax(0,1fr) clamp(334px,30.8cqw,370px) }
.plot { min-width:0; padding:21px 24px 15px; display:flex; flex-direction:column }
.plot-head { display:flex; justify-content:space-between; align-items:center; gap:10px; flex-wrap:wrap }
h2 { font-size:19px; font-weight:625; letter-spacing:-.022em; line-height:1.24 }
h3 { font-size:16px; font-weight:620; line-height:1.3; letter-spacing:-.01em }
.key { color:var(--muted); font-size:13px; font-weight:450; flex-wrap:wrap; gap:14px }
.key .row { gap:5px }
.key svg { width:16px; height:19px }
.plot-titles { display:flex; gap:20px; align-items:center; flex-wrap:wrap }
.view { border:1px solid var(--line); padding:3px; background:transparent; border-radius:6px; display:flex; gap:1px }
.view button { display:flex; align-items:center; justify-content:center; gap:5px; padding:6px 10px; font-size:13px; font-weight:600; color:var(--muted); border-radius:3px; min-width:53px }
.view button[aria-pressed=true] { color:var(--ink); background:var(--floor); box-shadow:none }
.view .icon { width:16px; height:16px }
.frame { position:relative; margin:10px 0 0; min-width:0; flex:1; display:flex; flex-direction:column; justify-content:center }
.canvas { position:relative; min-width:0; width:100%; color:var(--text); user-select:none; -webkit-user-select:none }
.canvas svg { max-width:100% }
.canvas svg text { font-family:var(--sans); font-size:13px; font-weight:500; font-variant-numeric:tabular-nums }
.canvas .axis { fill:var(--muted) }
.canvas .measure { stroke:var(--mesh); fill:none; stroke-width:1 }
.canvas .tick { stroke:var(--axis); fill:none; stroke-width:1.1 }
.canvas .target { cursor:pointer; outline:none }
.canvas .target .touch { fill:transparent; pointer-events:all }
.canvas .target:focus-visible .touch { stroke:var(--teal); stroke-width:2 }
.canvas .point { cursor:pointer }
.canvas .guide { stroke:var(--bound); stroke-width:1.35; stroke-dasharray:5 4; fill:none }
.canvas .cursor { fill:var(--wash); stroke:var(--wash-deep) }
.canvas .label { font-size:12px; font-weight:640; letter-spacing:.01em }
.canvas .hot { opacity:0; fill:var(--bright) }
.steps { position:relative; height:34px; width:100% }
.steps button { position:absolute; top:0; transform:translateX(-50%); min-width:28px; height:33px; display:grid; place-items:center; border-radius:3px; font-weight:540; font-size:14px; color:var(--text) }
.steps button[aria-pressed=true] { background:var(--teal); color:var(--active-text); font-weight:650 }
.x-title { margin-top:5px; text-align:center; font-weight:540; font-size:14px; color:var(--text); line-height:1.3 }
.sidebar { min-width:0; padding:22px 22px 16px; background:transparent; border-left:1px solid var(--line); display:flex; flex-direction:column }
.read-head { margin-bottom:13px }
.read-head h2 { font-size:21px; font-weight:590 }
.arrows { gap:6px }
.arrows .icon { width:17px; height:17px; stroke-width:2 }
.smallhead>.spread { width:100% }
.smallhead { display:flex; align-items:center; justify-content:space-between; gap:8px; font-size:12.5px; color:var(--muted); padding:0 0 9px; border-bottom:1px solid var(--line) }
.policies { flex:1; display:flex; flex-direction:column }
.policy { flex:1; width:calc(100% + 18px); margin:0 -9px; padding:10px 9px; min-height:64px; position:relative; display:flex; align-items:center; justify-content:space-between; gap:6px; border-radius:3px; text-align:left }
.policy+.policy::before { content:""; display:block; position:absolute; left:10px; right:10px; top:0; height:1px; background:var(--faint) }
.policy.isolated { background:var(--wash); box-shadow:inset 0 0 0 1px var(--wash-deep) }
.policy.isolated::before,.policy.isolated+.policy::before { visibility:hidden }
.policy-name { display:flex; align-items:baseline; gap:9px; min-width:0; line-height:1.28; font-size:14.5px; font-weight:550 }
.bead { display:inline-block; width:11px; height:11px; border-radius:50%; background:var(--color); flex:none; box-shadow:inset 0 -2px 3px #0001,inset 0 1px 1px #fff4 }
.code { display:block; color:var(--muted); font:normal 12px/1.4 var(--mono); margin-top:4px }
.val { display:block; white-space:nowrap; color:var(--ink); line-height:1.2; font-size:18px; font-weight:610; letter-spacing:-.012em; text-align:right }
.range { display:block; color:var(--muted); font-size:12.5px; line-height:1.25; letter-spacing:0; font-weight:400; white-space:nowrap; margin-top:4px }
.policy-foot { border-top:1px solid var(--line); padding-top:12px; font-size:13px; color:var(--muted); min-height:39px; display:flex; align-items:center }
.policy-foot { justify-content:space-between; gap:6px; flex-wrap:wrap }
.policy-foot button { display:flex; gap:6px; align-items:center; font-weight:590; color:var(--teal); min-height:25px }
.policy-foot button .icon { width:15px; height:15px }
.record { display:grid; grid-template-columns:1.19fr 1.1fr .88fr; align-items:stretch; border-top:1px solid var(--line); background:transparent; padding:21px 0 }
.record>div { display:flex; flex-direction:column; justify-content:center; align-items:flex-start; padding:0 clamp(18px,2.4cqw,32px) }
.record>div+div { border-left:1px solid var(--wash-deep) }
.record p { text-wrap:pretty; max-width:44ch; color:var(--text); line-height:1.4; font-size:14px; margin-top:6px }
.record .tag { font:600 12px/1.2 var(--mono); color:var(--teal); border-radius:3px; border:1px solid var(--wash-deep); background:transparent; padding:3px 6px }
.stat { font-size:30px; font-weight:570; line-height:1.06; letter-spacing:-.035em; color:var(--teal); font-variant-numeric:tabular-nums }
.stat small { font-size:.63em; font-weight:470; letter-spacing:-.01em }
.source { flex-wrap:wrap; margin:17px 2px 0; gap:8px 20px; color:var(--muted); font-size:12.5px; line-height:1.5 }
.design { display:flex; flex-wrap:wrap; gap:3px 0 }
.design span:not(:last-child)::after { content:'·'; padding:0 10px; color:var(--soft) }
.doi { overflow-wrap:anywhere; font-variant-numeric:tabular-nums }
.tooltip { position:fixed; z-index:12; left:0; top:0; padding:11px 14px; background:var(--ink); color:var(--sheet); font-size:13px; line-height:1.55; border-radius:3px; pointer-events:none; box-shadow:0 4px 18px #0002; width:max-content; max-width:min(290px,94vw); font-variant-numeric:tabular-nums }
.tooltip strong { display:block; margin-bottom:3px; font-weight:620 }
.tooltip[hidden] { display:none }


.repair { display:grid; grid-template-columns:1fr 1fr; border-top:1px solid var(--line) }
.repair-plot { position:relative; min-width:0; padding:18px 24px 14px }
.repair-plot+.repair-plot { border-left:1px solid var(--line) }
.repair-plot .spread { align-items:baseline; gap:5px 12px; flex-wrap:wrap }
.repair-plot .range { display:inline; font-size:13px; padding-left:7px }
.repair-plot .val { font-size:17px; color:var(--teal) }
.repair-plot .canvas { margin-top:5px }
.repair-plot .x-title { margin-top:0; font-size:13px }
.rep-note { color:var(--muted); font-size:13px; line-height:1.4 }
.repair-plot .rep-note { margin:3px 0 1px }
.rep-note b { font-weight:560; color:var(--text) }
.scatter .plot { gap:12px; padding-bottom:19px }
.scatter .main-grid { grid-template-columns:minmax(0,1fr) clamp(358px,33.5cqw,402px) }
.scatter .explain { grid-column:1/-1 }
.scatter .plot-head { row-gap:5px }
.scatter .sidebar { padding:24px 22px 20px }
.scatter h2 { font-size:18px }
.scatter .x-title { margin:1px 0 5px }
.scatter .canvas { margin:auto 0 }
.scatter .rep-note { font-size:14px; margin-top:7px }
.scatter .key { gap:8px }
.scatter .main-grid .policy-name { font-size:14px }
.selection { display:flex; align-items:center; justify-content:space-between; gap:10px; border-top:1px solid var(--line); padding-top:14px }
.select-box { display:flex; flex-direction:column; gap:6px; min-width:120px; font-size:13px; color:var(--muted) }
.select-box select { display:block; min-width:0; font-size:14px; font-weight:540; color:var(--ink); border:1px solid var(--line); background:var(--sheet); border-radius:3px; padding:8px 5px }
table { border-collapse:collapse; color:var(--ink); font-size:14px; font-variant-numeric:tabular-nums }
th { font-weight:500; text-align:left }
td,th { padding:3px 0 3px 13px; text-align:right }
td:first-child,th:first-child { padding-left:0; text-align:left }
thead th { font-size:12.5px; color:var(--muted); font-weight:450 }
.selected-values { flex:1; max-width:455px }
.selected-values td { font-size:14px }
.selected-values tbody td:nth-child(3) { font-weight:650 }
.displacement { width:100%; margin:12px 0 0; flex:1; text-align:right; font-size:14px }
.displacement .code { margin-top:2px }
.displacement td,.displacement th { padding:11px 0 11px 7px; border-bottom:1px solid var(--line) }
.displacement th:first-child { padding-left:0 }
.displacement td { font-weight:520; white-space:nowrap; font-size:14px }
.displacement th .policy-name { gap:7px }
.displacement th .bead { width:9px; height:9px }
.displacement td>span { display:inline-flex; align-items:center; gap:3px }
.displacement .icon,.flags .icon { width:13px; height:13px; stroke-width:2.2 }
.over .icon { color:var(--bound) }
.within .icon { color:var(--teal) }
.displacement .within { color:var(--teal); font-weight:650 }
.flags { margin-top:14px; display:flex; justify-content:space-between; flex-wrap:wrap; gap:6px; font-size:12.5px; color:var(--muted) }
.flags .row { gap:4px }
.explain { padding:19px 24px; border-top:1px solid var(--line); background:transparent; display:flex; align-items:flex-start; gap:12px; line-height:1.5; color:var(--text); font-size:15px }
.explain .icon { margin-top:2px; color:var(--teal); width:19px; height:19px }
.explain b { color:var(--ink); font-weight:610 }
dialog { background:var(--sheet); color:var(--ink); box-shadow:0 14px 70px #0003; border:1px solid var(--line); border-radius:3px; width:min(580px,92vw); max-height:85dvh; padding:0; overscroll-behavior:contain }
dialog::backdrop { background:#1011128c }
dialog .spread { position:sticky; top:0; background:var(--sheet); border-bottom:1px solid var(--line); padding:15px 22px; z-index:1 }
.study-body { padding:20px 24px 24px; line-height:1.48; color:var(--text); font-size:14px }
.study-body h3 { font-family:var(--sans); font-size:23px; font-weight:600; line-height:1.24; color:var(--ink); margin-bottom:13px }
.study-body p { margin:10px 0 }
.study-body dt { font-weight:600; margin-top:13px; color:var(--ink); display:flex; align-items:center; gap:7px }
.study-body dd { margin:2px 0 0 18px }
.study-body .refs { border-top:1px solid var(--line); padding-top:11px; margin-top:17px; overflow-wrap:anywhere; color:var(--muted); font-size:13px }
@media(hover:hover) {
  .tools button:hover,.square:hover:enabled,.policy:hover,.steps button:hover:not([aria-pressed=true]) { background:var(--wash); color:var(--teal) }
  .tab:hover,.view button:hover { color:var(--teal) }
  .policy-foot button:hover { text-decoration:underline }
  .target:hover .hot { opacity:.075 }
}
@media (max-height:820px) and (min-width:930px) {
  .shell { padding:15px 0 10px }
  .mast { margin-bottom:10px }
  .subtitle { margin-top:5px }
  .scene-tabs { margin:8px 0 12px }
  .tab { padding:12px 3px }
  .plot,.sidebar { padding-top:16px; padding-bottom:12px }
  .record { padding:16px 0 }
  .source { margin-top:10px }
  .scatter .plot { gap:8px; padding-bottom:14px }
  .scatter .sidebar { padding-top:17px; padding-bottom:14px }
  .displacement td,.displacement th { padding-top:8px; padding-bottom:8px }
  .explain { padding:15px 20px }
}
@container figure (max-width:1030px) {
  .plot { padding-left:17px; padding-right:17px }
  .sidebar,.scatter .sidebar { padding-left:17px; padding-right:17px }
  .plot-titles { flex-direction:column; align-items:flex-start; gap:5px }
  .key { font-size:12px; gap:10px }
  .selection { flex-direction:column; align-items:stretch; gap:6px }
  .select-box { flex-direction:row; align-items:center; justify-content:space-between }
  .selected-values { max-width:none }
  .selected-values td,.selected-values th { padding-left:3px }
  .record p { font-size:13.5px }
  .scene-tabs { gap:24px }
  .repair-plot { padding:16px }
}
@container figure (max-width:820px) {
  .main-grid,.scatter .main-grid { grid-template-columns:minmax(0,1fr) }
  .mast { margin-bottom:14px }
  .shell { padding-top:18px }
  .scene-tabs { margin:12px 0 15px; gap:18px }
  .tab { font-size:14px; gap:7px }
  .sidebar,.scatter .sidebar { padding:14px 18px 16px; border:0; border-top:1px solid var(--line) }
  .read-head { margin-bottom:6px }
  .read-head h2 { font-size:19px }
  .smallhead { padding-bottom:7px }
  .policies { display:grid; grid-template-columns:1fr 1fr; gap:0 23px }
  .policies .policy:nth-child(2)::before { display:none }
  .smallhead { grid-template-columns:1fr 1fr; gap:23px; display:grid }
  .smallhead .repeat { display:flex }
  .policy { min-height:59px }
  .policy-foot { padding-top:7px; min-height:29px }
  .plot { padding-top:17px; padding-bottom:13px }
  .plot-titles { flex-direction:row; align-items:center; gap:14px }
  .record { grid-template-columns:1fr 1fr; gap:14px 0; padding:17px 0 }
  .record>div:first-child { grid-column:1/-1 }
  .record>div:nth-child(2) { border-left:0 }
  .record p { max-width:none }
  .stat { font-size:26px }
  .selection { flex-direction:row; align-items:center; gap:16px }
  .select-box { flex-direction:column; align-items:flex-start }
  .selected-values { max-width:436px }
  .displacement { margin-top:7px }
  .displacement td,.displacement th { padding:8px 0 8px 8px }
  .displacement .code { display:inline; margin-left:6px }
  .flags { justify-content:flex-start; gap:24px }
  .scatter .explain { grid-row:2; padding:14px 18px }
  .scatter .sidebar { grid-row:3 }
  .explain { padding:16px 18px }
}
@container figure (min-width:821px) {
  .smallhead .repeat { display:none }
}
@container figure (max-width:665px) {
  .shell { padding-top:12px }
  .mast { margin-bottom:12px }
  .wordmark { font-size:16px; gap:7px }
  .research { font-size:11px; padding-left:9px; letter-spacing:.065em }
  .emblem { width:25px; height:27px }
  .tools { gap:5px }
  .tools button { font-size:13px }
  .tools [data-do=notes] { gap:5px; padding:8px 6px }
  .scene-tabs { gap:0; justify-content:space-between }
  .tab { text-wrap:balance; padding:12px 6px; font-size:13px; flex:1 1 0; line-height:1.3; text-align:center }
  .tab .icon { display:none }
  .tab:last-child { flex-grow:1.18 }
  .plot-titles { flex-direction:column; gap:4px; align-items:start }
  .plot,.sidebar,.scatter .sidebar { padding-left:14px; padding-right:14px }
  .policies { display:flex; gap:0 }
  .smallhead { display:flex }
  .smallhead .repeat { display:none }
  .policies .policy:nth-child(2)::before { display:block }
  .policy { min-height:0; padding:8px 9px }
  .policy .code { display:inline; margin-left:6px }
  .policy .range { margin-top:2px; font-size:12.5px }
  .policy .val { font-size:16px }
  .repair { grid-template-columns:minmax(0,1fr) }
  .repair-plot+.repair-plot { border-left:0; border-top:1px solid var(--line) }
  .selection { flex-direction:column; align-items:stretch; gap:6px }
  .select-box { flex-direction:row; align-items:center }
  .selected-values { max-width:none; font-size:13px }
  .selected-values td { font-size:13px }
  .selected-values thead th { font-size:12px; line-height:1.2 }
  .scatter h2 { font-size:17px }
  .scatter .plot { gap:8px }
  .displacement .code { display:block; margin-left:0 }
  .flags { gap:13px }
  .record>div { padding:0 14px }
  .record p { font-size:13px; line-height:1.35 }
  .source { font-size:12px }
  .design span:not(:last-child)::after { padding:0 6px }
}
@container figure (max-width:455px) {
  .plate { border-radius:13px }
  .subtitle { font-size:14px }
  h1 { font-size:clamp(29px,9cqw,40px) }
  .view button { min-width:38px; padding:6px 8px }
  .view .icon { display:none }
  h2 { font-size:17.5px }
  .plot-head { gap:7px }
  .x-title { font-size:13px }
  .key { font-size:11.5px; gap:6px }
  .key .row { gap:3px }
  .frame { margin-top:8px }
  .policy .code { display:block; margin:1px 0 0 }
  .policy-name { font-size:14px }
  .policy .val { font-size:16px }
  .record { grid-template-columns:1.2fr 1fr; gap:15px 0 }
  .stat { font-size:23px }
  .tools [data-do=notes] svg { display:none }
  .displacement td,.displacement th { font-size:13px; padding-left:4px }
  .displacement .icon { width:11px }
  .scatter .main-grid .policy-name { font-size:13px }
  .explain { font-size:14px }
}
@container figure (max-width:355px) {
  .plot,.sidebar,.scatter .sidebar { padding-left:10px; padding-right:10px }
  .research { display:none }
  .tab { font-size:12px; padding:10px 3px }
  .smallhead { font-size:12px }
  .key { font-size:11px }
  .view button { min-width:34px; padding:6px 4px }
  .stat { font-size:21px }
  .record>div { padding:0 10px }
  .record p { font-size:12px }
  .read-head h2 { font-size:17px }
  .displacement td,.displacement th { font-size:12px }
  .displacement th .bead { display:none }
  .flags { font-size:12px; gap:7px }
  .tools [data-do=notes] svg { display:block }
}


.phase { padding-left:3px; color:var(--muted); font-size:13px; font-weight:480; letter-spacing:0 }
.compact-values { display:none }
@container figure (max-width:410px) {
  .selected-values { display:none }
  .compact-values { display:table; width:100%; font-size:13px }
  .compact-values td { padding-left:5px }
  .compact-values tbody tr:nth-child(2) td { font-weight:650 }
}
@container figure (max-width:330px) {
  .phase { font-size:12px; padding-left:0 }
  .compact-values { font-size:12px }
}`;
  const {header, design_and_panel:design, founder_values_and_thresholds:founders,
    frozen_tier_greedy_cap:frozen, second_tier_projected_cohort_cap:second} = data;
  const tiers = [frozen,second];
  const scores = tiers.map(tier => tier.score_trajectories_by_generation);
  const repairs = second.p3b_repair_by_generation;
  const repairSummary = second.p3b_repair_summary;
  const exception = repairSummary.single_cap_exception;
  const {retention_min:retentionMin, max_abs_displacement_max:limit} = founders.guardrail;
  const cap = design.cap_per_generation;
  const points = frozen.benefit_cost_points.policies;
  const names = { P0:'Random control', P1:'Phenotypic screen', P2:'Genetic best',
    P3:'Greedy cap', P3b:'Projected-cohort cap' };
  const codes = scores.map(series => Object.keys(names).filter(p => series[p]));
  const tabs = ['Frozen tier','Projected-cohort cap','Benefit and diversity cost'];
  const [title, subtitle] = header.study.split(': ');
  const color = p => `var(--${p.toLowerCase()})`;
  const num = v => String(v).replace(/^-/, '−');
  const count = v => v.toLocaleString('en-US');
  const firstUpper = t => t[0].toUpperCase() + t.slice(1);
  const clamp = (v,min,max) => Math.min(max,Math.max(min,v));
  const max = values => Math.max(...values);
  const min = values => Math.min(...values);
  const icons = {
    book:'<path d="M12 6c-3-2-6-2.5-10-1v14c4-1.5 7-1 10 1 3-2 6-2.5 10-1V5c-4-1.5-7-1-10 1v14"/>',
    sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M19 5l-1.5 1.5m-11 11L5 19"/>',
    moon:'<path d="M20.9 14.1A9.2 9.2 0 0 1 9.9 3.1a9.1 9.1 0 1 0 11 11Z"/>',
    prev:'<path d="m14.5 5-7 7 7 7"/>', next:'<path d="m9.5 5 7 7-7 7"/>',
    close:'<path d="M5 5l14 14M19 5 5 19"/>',
    reset:'<path d="M3 10a9.1 9.1 0 1 1 2.2 8M3 4v6h6"/>',
    bars:'<path d="M4 21v-7m8 7V5m8 16V10"/><circle cx="4" cy="12" r="2" fill="currentColor"/><circle cx="12" cy="4" r="2" fill="currentColor"/><circle cx="20" cy="9" r="2" fill="currentColor"/>',
    swaps:'<path d="M3 7h17m-4-4 4 4-4 4M21 17H4m4 4-4-4 4-4"/>',
    dots:'<path d="M3 3v18h18"/><circle cx="8.5" cy="15.5" r="1.5"/><circle cx="13.5" cy="9" r="1.5"/><circle cx="19" cy="5" r="1.5"/><circle cx="18" cy="14" r="1.5"/>',
    cube:'<path d="m12 2 9 5v10l-9 5-9-5V7l9-5Zm0 20V12L3 7m9 5 9-5"/>',
    plane:'<path d="M3 3v18h18M8 16v-4m5 4V5m5 11V9"/>',
    info:'<circle cx="12" cy="12" r="9.4"/><path d="M12 11v5m0-9v.1"/>',
    up:'<path d="M12 20V4m-7 7 7-7 7 7"/>', check:'<path d="m3 12 6 6L21 6"/>'
  };
  const icon = type => `<svg class="icon" viewBox="0 0 24 24" aria-hidden="true">${icons[type]}</svg>`;
  const bead = p => `<span class="bead" aria-hidden="true" style="--color:${color(p)}"></span>`;
  const policyName = p => `<span class="policy-name">${bead(p)}<span>${names[p]}<span class="code">${p}</span></span></span>`;
  const key = `<div class="row key">
    <span class="row"><svg viewBox="0 0 16 20" aria-hidden="true"><circle cx="8" cy="10" r="4.5" fill="currentColor"/></svg>Median</span>
    <span class="row"><svg viewBox="0 0 16 20" aria-hidden="true"><path d="M2 2h12M8 2v16M2 18h12" stroke="currentColor" stroke-width="1.5"/></svg>Lower to upper quartile</span>
  </div>`;
  const mast = `<div class="mast spread">
    <div class="row wordmark">
      <svg class="emblem" viewBox="0 0 34 36" fill="none" aria-hidden="true">
        <path d="M29.5 7.4a15.5 15.5 0 1 0 0 21.2M26 11a10.5 10.5 0 1 0 0 14M22.3 14.5a5.5 5.5 0 1 0 0 7" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"/>
        <circle cx="29.5" cy="18" r="2.6" fill="currentColor"/>
      </svg>
      CORG<span class="research">Research</span>
    </div>
    <div class="row tools">
      <button type="button" data-do="notes" aria-haspopup="dialog" class="row">${icon('book')}Study details</button>
      <button type="button" class="square" data-do="theme"></button>
    </div>
  </div>
  <h1>${title}</h1>
  <p class="subtitle">${firstUpper(subtitle)}.</p>`;
  const designLine = `<div class="design">
    <span>${count(design.founders_diploid)} founders</span>
    <span>${design.families_per_generation} families per generation</span>
    <span>${design.candidates_per_family} candidates per family</span>
    <span>${design.replicates} replicates</span>
  </div>`;
  const descriptions = {
    P0:`Choose at random among the ${design.candidates_per_family} candidates, giving each an equal chance.`,
    P1:`Choose the highest observed score. The model adds noise to the genetic score so the expected correlation between the two scores is ${design.proxy_corr_target_P1}.`,
    P2:'Choose the highest genetic score without a cap.',
    P3:'Check the cap as each family is added. Choose the highest genetic score that meets the cap, or choose at random if none qualifies.',
    P3b:'First choose the highest genetic score in each family. Then swap choices in the assembled cohort to bring each locus within the cap.'
  };
  const studyNotes = `<dialog aria-labelledby="notes-title">
    <div class="spread"><h2 id="notes-title">Study details</h2>
    <button type="button" class="square" data-do="close" aria-label="Close study details" autofocus>${icon('close')}</button></div>
    <div class="study-body">
      <h3>${header.study}</h3>
      <p>${design.scenario}</p>
      ${designLine}
      <p>Generation ${scores[0].generations[0]} is the founder cohort. All policies start at the median founder mean score of ${founders.founder_mean_score_median}. The points and quartile marks summarize ${design.replicates} replicates.</p>
      <dl>${Object.keys(names).map(p => `<dt>${bead(p)}${p} · ${names[p]}</dt><dd>${descriptions[p]}</dd>`).join('')}</dl>
      <p>The cap is ${cap} per generation. The guardrail uses two tests at the end of the study. Median heterozygosity retention must be at least ${retentionMin}, and median maximum displacement from founder frequencies must be at most ${limit}.</p>
      <p>Benefit is the final mean score gain over the random control in founder standard deviations. The fraction of this benefit retained by the capped rule is ${frozen.headline.fraction_of_uncapped_benefit_retained} for the greedy cap and ${second.headline.fraction_of_uncapped_benefit_retained} for the projected-cohort cap.</p>
      <p>In the second tier, the single cap exception was replicate ${exception.replicate}, generation ${exception.generation}. Maximum displacement reached ${exception.max_displacement_that_generation} after ${exception.swaps} swaps.</p>
      <div class="refs">Concept DOI &nbsp;${header.concept_doi}<br>Version DOI &nbsp;${header.current_version_doi}</div>
    </div>
  </dialog>`;
  function summary(t) {
    const fb = frozen.p3_fallback_record;
    const policy = t === 0 ? 'P3' : 'P3b';
    const retained = tiers[t].headline.fraction_of_uncapped_benefit_retained;
    const record = t === 0 ? `${count(fb.cap_fallbacks_total_median)} of ${count(fb.family_decisions_per_replicate)}` :
      repairSummary.cap_met_replicate_generations;
    return `<section class="record" aria-label="${names[policy]} results across all generations">
      <div><h3 class="row"><span class="tag">${policy}</span>${names[policy]}</h3>
        <p>${t === 0 ? 'The rule checks the cap as each family is added. If no candidate qualifies, it chooses at random.' :
        'The second tier starts with the highest score in each family, then swaps choices to meet the cap.'}</p></div>
      <div><strong class="stat">${record.replace(' of ', ' <small>of</small> ')}</strong>
        <p>${t === 0 ? 'family decisions fell back to random choice (median per replicate).' : 'replicate-generations met the cap.'}</p></div>
      <div><strong class="stat" title="${retained}">${retained.toFixed(4)}</strong>
        <p>of the uncapped benefit retained.</p></div>
    </section>`;
  }
  function scorePanel(t) {
    const headings = '<span class="spread"><span>Policy</span><span>Median and quartiles</span></span>';
    return `<div class="main-grid">
      <section class="plot" aria-label="${tabs[t]} scores">
        <div class="plot-head">
          <div class="plot-titles"><h2>Cohort mean score</h2>${key}</div>
          <div class="view" role="group" aria-label="Chart view">
            <button type="button" data-do="depth" value="3" title="Separate the policies in depth">${icon('cube')}3D</button>
            <button type="button" data-do="depth" value="2" title="View scores on a flat grid">${icon('plane')}2D</button>
          </div>
        </div>
        <div class="frame">
          <div class="canvas" id="scores"></div>
          <div role="group" class="steps" aria-label="Choose generation">
            ${scores[t].generations.map(g=>`<button type="button" data-do="generation" value="${g}" aria-label="Generation ${g}">${g}</button>`).join('')}
          </div>
          <p class="x-title">Generation</p>
        </div>
      </section>
      <section class="sidebar" aria-label="Selected generation">
        <div class="read-head spread">
          <h2 id="generation"></h2>
          <div class="row arrows">
            <button type="button" class="square" data-do="prev" aria-label="Previous generation" title="Previous generation">${icon('prev')}</button>
            <button type="button" class="square" data-do="next" aria-label="Next generation" title="Next generation">${icon('next')}</button>
          </div>
        </div>
        <div class="smallhead" aria-hidden="true">${headings}${headings.replace('spread','spread repeat')}</div>
        <div class="policies" role="group" aria-label="Show a policy on its own">
          ${codes[t].map(p=>`<button type="button" data-do="policy" value="${p}" class="policy">
            ${policyName(p)}<span class="val"></span>
          </button>`).join('')}
        </div>
        <div class="policy-foot"></div>
      </section>
    </div>${t ? repairPanel() : ''}${summary(t)}`;
  }
  function repairPanel() {
    return `<section class="repair" aria-label="Second tier, projected-cohort repairs">
      <div class="repair-plot">
        <div class="spread"><h3>Swaps to meet the cap</h3><div class="val" id="swap-value"></div></div>
        <p class="rep-note" id="swap-description"></p>
        <div class="canvas" id="swaps"></div>
        <div class="x-title">Generation</div>
      </div>
      <div class="repair-plot">
        <div class="spread"><h3>Maximum displacement per locus</h3><div class="val" id="shift-value"></div></div>
        <p class="rep-note" id="shift-description"></p>
        <div class="canvas" id="displacement"></div>
        <div class="x-title">Generation</div>
      </div>
    </section>`;
  }
  function displacementCell(row) {
    if (!row) return '<td aria-label="This rule was not used in this tier">Not used</td>';
    const v = row.median_max_abs_displacement, over = v > limit;
    return `<td><span class="${over?'over':'within'}">${num(v)}${icon(over?'up':'check')}<span class="sr-only">${over?'above':'within'} the bound</span></span></td>`;
  }
  function scatterPanel() {
    return `<div class="main-grid">
      <section class="plot" aria-label="Frozen tier, benefit and diversity cost">
        <div class="plot-head"><h2>Benefit in founder standard deviations</h2>${key}</div>
        <div id="cost" class="canvas"></div>
        <div class="x-title">Heterozygosity retention</div>
        <div class="selection">
          <label class="select-box">Frozen policy
            <select aria-label="Frozen policy" id="chosen">${codes[0].map(p=>`<option value="${p}">${p} · ${names[p]}</option>`).join('')}</select>
          </label>
          <table class="selected-values" aria-label="Selected policy, exact benefit and retention">
            <thead><tr><th scope="col">Measure</th><th scope="col">Lower quartile</th><th scope="col">Median</th><th scope="col">Upper quartile</th></tr></thead>
            <tbody></tbody>
          </table>
          <table class="compact-values" aria-label="Selected policy, exact benefit and retention">
            <thead><tr><th scope="col">Measure</th><th scope="col">Benefit</th><th scope="col">Retention</th></tr></thead>
            <tbody></tbody>
          </table>
        </div>
      </section>
      <section class="sidebar" aria-label="Displacement from founder frequencies in both tiers">
        <h2>Maximum displacement</h2>
        <p class="rep-note">Median of the largest frequency change at any one locus. The guardrail allows up to <b>${limit}</b>.</p>
        <table class="displacement">
          <thead><tr><th scope="col">Policy</th><th scope="col">Frozen tier</th><th scope="col">Second tier</th></tr></thead>
          <tbody>${Object.keys(names).map(p=>`<tr><th scope="row">${policyName(p)}</th>${tiers.map(t=>displacementCell(t.policies_headline[p])).join('')}</tr>`).join('')}</tbody>
        </table>
        <div class="flags"><span class="row over">${icon('up')}Above ${limit}</span>
          <span class="row within">${icon('check')}Within ${limit}</span><span>Rule not used</span></div>
      </section>
      <aside class="explain">${icon('info')}<div><b>Selection raises heterozygosity on this panel.</b> Retention above 1 alone does not show that diversity increased or was preserved.</div></aside>
    </div>`;
  }


  // SVG coordinates are orthographic. Generation and policy are discrete categories.
  // Each observation has its own marker and two caps. Nothing joins observations.
  const line = (x1,y1,x2,y2,attrs='') => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" ${attrs}/>`;
  const rect = (x,y,w,h,attrs='') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" ${attrs}/>`;
  const label = (x,y,s,attrs='',anchor='middle') =>
    `<text x="${x}" y="${y}" text-anchor="${anchor}" dominant-baseline="central" ${attrs}>${s}</text>`;
  const poly = (xy,attrs='') => `<polygon points="${xy.map(a=>a.join(',')).join(' ')}" ${attrs}/>`;
  function svg(width,height,description,body) {
    return `<svg viewBox="0 0 ${width} ${height}" width="100%" height="${height}" role="img" aria-label="${description}" xmlns="http://www.w3.org/2000/svg">${body}</svg>`;
  }
  function materials(id,policies) {
    return `<defs>
      <linearGradient id="${id}-plane" x1="0" y1="0" x2="0" y2="1">
        <stop stop-color="var(--sheet)" offset="0"/><stop stop-color="var(--horizon)" offset="1"/>
      </linearGradient>
      <linearGradient id="${id}-glass" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stop-color="#000" stop-opacity=".1"/>
        <stop offset=".27" stop-color="#fff" stop-opacity=".37"/>
        <stop offset=".55" stop-color="#fff" stop-opacity=".05"/>
        <stop offset="1" stop-color="#000" stop-opacity=".13"/>
      </linearGradient>
      ${policies.map(p=>`<radialGradient id="${id}-orb-${p}" cx=".34" cy=".23" r=".85">
        <stop offset="0" stop-color="${color(p)}" stop-opacity=".58"/>
        <stop offset=".48" stop-color="${color(p)}"/><stop offset="1" stop-color="${color(p)}"/>
      </radialGradient>`).join('')}
      <radialGradient id="${id}-shade" cx=".35" cy=".18" r=".89">
        <stop offset="0" stop-color="#fff" stop-opacity=".38"/><stop offset=".5" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#031e27" stop-opacity=".23"/>
      </radialGradient>
    </defs>`;
  }
  function orb(id,p,x,y,r,lit,dimensional) {
    const circle=(radius,attrib)=>`<circle cx="${x}" cy="${y}" r="${radius}" ${attrib}/>`;
    return (lit ? circle(r+3.5,`fill="${color(p)}" fill-opacity=".16"`):'') +
      circle(r,`fill="${dimensional?'white':color(p)}" stroke="var(--sheet)" stroke-width="${r>4?1.65:1.1}"`) +
      (dimensional?circle(r,`fill="url(#${id}-orb-${p})"`)+circle(r,`fill="url(#${id}-shade)"`):'');
  }
  function whiskers(x,lower,upper,half,c,width=1.6) {
    if (lower === upper) return '';
    return `<path d="M${x} ${lower}V${upper}M${x-half} ${lower}h${half*2}M${x-half} ${upper}h${half*2}"
      fill="none" stroke="${c}" stroke-width="${width}" stroke-linecap="round"/>`;
  }
  function observation({id,p,x,y,low,high,base,r,lit,depth,attributes=''}) {
    const c=color(p), w=r*1.72, capWidth=r*1.37;
    const h=base-y;
    let s = `<g class="point" ${attributes}>`;
    if (depth) {
      // The translucent stem projects a single median down to its own policy lane.
      s+=`<ellipse cx="${x}" cy="${base}" rx="${w*.84}" ry="${w*.32}" fill="${c}" fill-opacity=".15"/>`;
      s+=`<ellipse cx="${x}" cy="${base}" rx="${w*.5}" ry="${w*.2}" fill="${c}" fill-opacity=".44"/>`;
      s+=rect(x-w/2,y,w,h,`fill="${c}" fill-opacity="${lit?.55:.31}"`);
      s+=rect(x-w/2,y,w,h,`fill="url(#${id}-glass)" opacity=".56"`);
      s+=line(x-w/2,y,x-w/2,base,`stroke="${c}" stroke-width=".8" opacity=".45"`);
      s+=line(x+w/2,y,x+w/2,base,`stroke="${c}" stroke-width=".8" opacity=".6"`);
    } else {
      s+=line(x,base,x,y,`stroke="${c}" stroke-width="${Math.max(1.4,w*.56)}" opacity="${lit?.27:.14}"`);
    }
    if (high<low) {
      s+=rect(x-capWidth*.64,high,capWidth*1.28,low-high,`fill="${c}" fill-opacity=".13"`);
      s+=whiskers(x,low,high,capWidth,c,r<4.1?1.2:1.7);
    }
    s+=orb(id,p,x,y,r,lit,depth);
    return s+rect(x-Math.max(r,capWidth),high-r,2*Math.max(r,capWidth),low-high+2*r,'fill="transparent"')+'</g>';
  }

  function scoreChart(component,width) {
    const {scene:t,generation:current} = component;
    const series=scores[t], gens=series.generations, only=component.only[t];
    // Back to front, with an independent zero on the same base plane for each lane.
    const deep=component.useDepth(width);
    const order=(deep?['P2','P1',t?'P3b':'P3','P0']:codes[t]).filter(p=>series[p] && (!only || only===p));
    const narrow=width<490;
    const short=matchMedia('(max-height:820px) and (min-width:930px)').matches;
    const H = clamp(Math.round(width*.42), narrow?228:(t?225:255), (short?271:322)-(t?36:0));
    const left=narrow?26:32, right=deep?(narrow?34:41):9;
    const n=order.length;
    const pitch=(width-left-right)/(gens.length+(deep?(n===1?.28:.76):0));
    const dx=deep ? pitch*(n===1?.28:.76) : 0;
    const dy=deep ? Math.round(H*(n===1?.095:(n===3?.215:.265))) : 0;
    const front=H-9, back=front-dy, end=left+gens.length*pitch;
    const center=i=>left+(i+.5)*pitch;
    const zOf=j=>1-((j+.5)/n);
    const projectedX=(i,j)=>center(i)+(deep?dx*zOf(j):((j+.5)/n-.5)*pitch*.79);
    const zero=j=>front-zOf(j)*dy;
    // A single-policy view keeps zero and fits its own upper quartiles.
    const top=max(order.flatMap(p=>series[p].q3));
    const unit=(back-(only?31:14))/top;
    const currentIndex=gens.indexOf(current);
    const r=clamp(pitch*(deep?(n===1?.16:.76/n*.365):.79/n*.34),narrow?2.15:3.4,7.2);
    let s=materials('score',order);
    const area=`fill="url(#score-plane)"`;
    s+=rect(left+dx,back-top*unit,end-left,top*unit,area);
    if (deep) {
      s+=poly([[left,front],[left+dx,back],[left+dx,back-top*unit],[left,front-top*unit]],'fill="var(--horizon)"');
      s+=poly([[left,front],[end,front],[end+dx,back],[left+dx,back]],'fill="var(--floor)" stroke="var(--mesh)"');
      for (let j=0;j<n;j++) {
        const z=1-j/n, z2=z-1/n;
        const q=(x,d)=>[x+d*dx,front-d*dy];
        s+=poly([q(left,z),q(end,z),q(end,z2),q(left,z2)],`fill="${color(order[j])}" fill-opacity=".042"`);
        s+=line(...q(left,z),...q(end,z),'class="measure"');
      }
      for (let i=0;i<=gens.length;i++) {
        const x=left+pitch*i;
        s+=line(x,front,x+dx,back,'class="measure"');
      }
    }
    const tickStep=top<2 ? 0.5 : 1;
    for (let v=0;v<=top;v+=tickStep) {
      const y=front-v*unit;
      s+=label(left-10,y,v,'class="axis"','end');
      if (deep) s+=line(left,y,left+dx,y-dy,'class="measure"');
      s+=line(left+dx,y-dy,end+dx,y-dy,v===0?'class="tick"':'class="measure" opacity=".82"');
      s+=line(left-4,y,left,y,'class="tick"');
    }
    for (let i=0;i<gens.length;i++) {
      const x=center(i), lit=i===currentIndex;
      const w=pitch*.89;
      const edge=deep?w*.5:w*.535, xt=x+dx;
      const strip=rect(xt-edge,4,edge*2,back-4,`rx="5" fill="var(--bright)" fill-opacity="${lit?.065:0}"`);
      s+=`<g data-gen="${gens[i]}" class="target">
        ${strip}${rect(xt-pitch*.5,0,pitch,back,'class="hot"')}
        ${rect(xt-pitch*.5,0,pitch,back,'class="touch"')}`;
      if (deep) {
        s+=poly([[x-edge,front],[x+edge,front],[xt+edge,back],[xt-edge,back]],
             lit?'fill="var(--bright)" fill-opacity=".105" stroke="var(--bright)" stroke-opacity=".45"':'class="touch"');
      } else if(i>0) s+=line(x-pitch/2,8,x-pitch/2,back,'class="measure" opacity=".62" stroke-dasharray="2 4"');
      s+=line(x,front,x,front+5,lit?'stroke="var(--bright)" stroke-width="2"':'class="tick"')+'</g>';
    }
    s+=line(left,front,end,front,'class="tick"')+line(left,front,left,front-top*unit,'class="tick"');
    if (deep) {
      s+=line(left+dx,back,left+dx,back-top*unit,'class="measure"');
      s+=label(end+dx+2,back-(narrow?10:13),'Policy',`fill="var(--muted)" style="font-size:${narrow?10:12}px"`,'start');
    }
    for (let j=0;j<n;j++) {
      const p=order[j], base=zero(j);
      if (deep) {
        const offs=zOf(j)*dx;
        s+=line(left+offs,base,end+offs,base,`stroke="${color(p)}" opacity=".24" stroke-width=".9" stroke-dasharray="2 3"`);
        s+=label(end+offs+6,base,p,`style="font-size:${narrow?10.5:12.5}px;font-weight:650" fill="${color(p)}"`,'start');
      }
      for(let i=0;i<gens.length;i++) {
        const {median,q1,q3}=series[p], x=projectedX(i,j);
        const cy=v=>base-unit*v;
        s+=observation({id:'score',p,x,y:cy(median[i]),low:cy(q1[i]),high:cy(q3[i]),
          base,r,lit:i===currentIndex,depth:deep,
          attributes:`data-gen="${gens[i]}" data-policy="${p}" data-tip="score"`});
        if (only && (pitch>=65 || i===currentIndex)) {
          const textX=clamp(x,28,width-28);
          s+=label(textX,Math.min(cy(q3[i])-12,cy(median[i])-18),num(median[i]),
            `style="font-size:${narrow?11:12}px;font-weight:610;paint-order:stroke" pointer-events="none" fill="${i===currentIndex?'var(--teal)':'var(--text)'}" stroke="var(--sheet)" stroke-width="3"`);
        }
      }
    }
    component.$('#scores').innerHTML=svg(width,H,
      `Cohort mean score by generation for ${order.map(p=>names[p]).join(', ')}. Each dot is a median and the crossbars show the quartiles. Choose a generation below for exact values.`,s);
    component.all('.steps button').forEach((el,i)=>{
      el.style.left=`${100*center(i)/width}%`;
      el.style.width=`${Math.min(42,pitch*.94)}px`;
    });
    component.all('[data-do=depth]').forEach(b=>b.setAttribute('aria-pressed',String((b.value==='3')===deep)));
  }


  // The repair record begins with the first post-founder generation.
  function repairChart(component,which,width) {
    const swap=which==='swaps', gens=repairs.generations, isSmall=width<360;
    const h=width>490?131:129, top=16, bottom=h-28;
    const left=swap?49:15, end=width-(swap?6:(isSmall?99:106)), pitch=(end-left)/gens.length;
    const x=i=>left+(i+.5)*pitch;
    const high=swap?max(repairs.swaps_q3):limit;
    const y=v=>bottom-(bottom-top)*v/high;
    const ticks=swap?[0,...repairs.median_swaps.slice(0,2),high]:[0,cap,limit];
    let s=materials(which,['P3b']);
    s+=rect(left,top,end-left,bottom-top,`fill="url(#${which}-plane)"`);
    gens.forEach((g,i)=>{
      const active=g===component.generation;
      if (active) s+=rect(x(i)-pitch*.44,6,pitch*.88,bottom-5,'rx="5" class="cursor"');
    });
    ticks.forEach(v=>{
      const b=y(v);
      if (swap) s+=label(left-7,b,num(v),'class="axis" style="font-size:11.5px"','end');
      if (!swap && v===limit) {
        s+=line(left,b,end+5,b,'class="guide"');
        s+=label(end+10,b,`Guardrail ${num(limit)}`,'fill="var(--bound)" style="font-size:12px;font-weight:580"','start');
      } else if (!swap && v===cap) {
        s+=line(left,b,end+5,b,'stroke="var(--teal)" stroke-width="1.25" stroke-dasharray="4 4"');
        s+=label(end+10,b,`Cap ${num(cap)}`,'fill="var(--teal)" style="font-size:12px;font-weight:580"','start');
      } else {
        s+=line(left,b,end,b,v===0?'class="tick"':'class="measure" opacity=".82"');
        if(!swap) s+=label(left-6,b,num(v),'class="axis" style="font-size:11.5px"','end');
      }
    });
    gens.forEach((g,i)=>{
      const lit=g===component.generation, r=clamp(pitch*.12,3.8,5.2);
      s+=`<g class="target" data-gen="${g}" data-tip="${which}">
          ${rect(x(i)-pitch*.5,0,pitch,h,'class="touch"')}
          ${rect(x(i)-pitch*.45,5,pitch*.9,bottom-5,'rx="5" class="hot"')}`;
      if(swap) s+=observation({id:which,p:'P3b',x:x(i),base:bottom,y:y(repairs.median_swaps[i]),
        low:y(repairs.swaps_q1[i]),high:y(repairs.swaps_q3[i]),r,lit,depth:false});
      else s+=orb(which,'P3b',x(i),y(repairs.median_max_per_locus_displacement[i]),r,lit,false);
      s+=line(x(i),bottom,x(i),bottom+4,'class="tick"');
      s+=label(x(i),bottom+16,g,lit?'fill="var(--teal)" style="font-size:14px;font-weight:700"':'class="axis"');
      s+='</g>';
    });
    component.$('#'+which).innerHTML=svg(width,h,swap?
      'Median swaps and quartiles by generation for the projected-cohort cap.':
      `Median maximum per-locus displacement by generation. The cap is ${cap} and the guardrail bound is ${limit}.`,s);
  }

  // One frozen-tier median pair per policy. Each arm ends at a recorded quartile.
  function costChart(component,W) {
    const short=matchMedia('(max-height:820px) and (min-width:930px)').matches;
    const sm=W<480, H=clamp(Math.round(W*.44),sm?251:276,short?266:325);
    const pList=codes[0], vals=Object.values(points);
    const left=sm?26:34, right=W-13, top=27, bottom=H-29;
    const loX=min(vals.map(o=>o.he_retention_q1)), hiX=max(vals.map(o=>o.he_retention_q3));
    const loY=min(vals.map(o=>o.benefit_gain_q1)), hiY=max(vals.map(o=>o.benefit_gain_q3));
    const padX=sm?12:19, padY=sm?11:13;
    const x=v=>left+padX+(right-left-2*padX)*(v-loX)/(hiX-loX);
    const y=v=>bottom-padY-(bottom-top-2*padY)*(v-loY)/(hiY-loY);
    let s=materials('cost',pList);
    s+=rect(left,top,right-left,bottom-top,'fill="url(#cost-plane)"');
    s+=rect(left,top,x(retentionMin)-left,bottom-top,'fill="var(--bound)" opacity=".046"');
    for(let v=Math.ceil(loY);v<=Math.floor(hiY);v++) {
      s+=line(left-4,y(v),right,y(v),v===0?'class="tick"':'class="measure"');
      s+=label(left-10,y(v),v,'class="axis"','end');
    }
    for(let v=Math.ceil(loX);v<=Math.floor(hiX);v++) {
      if (Math.abs(x(v)-x(retentionMin))>18) s+=line(x(v),top,x(v),bottom,'class="measure" opacity=".64"');
      s+=line(x(v),bottom,x(v),bottom+4,'class="tick"');
      s+=label(x(v),bottom+16,v,'class="axis"');
    }
    s+=line(left,top,left,bottom,'class="tick"')+line(left,bottom,right,bottom,'class="tick"');
    s+=line(x(retentionMin),top-6,x(retentionMin),bottom,'class="guide"');
    s+=label(x(retentionMin),10,`Minimum retention ${retentionMin}`,'fill="var(--bound)" class="label"','start');
    const r=clamp((x(points.P3.median_he_retention)-x(points.P0.median_he_retention))*.32,3,5.2);
    const intervals=[], marks=[];
    const active=component.chosen;
    for (const p of pList.filter(p=>p!==active).concat(active)) {
      const d=points[p], a=x(d.median_he_retention), b=y(d.median_benefit_gain_founder_sd);
      const c=color(p), lit=p===active;
      const lo=x(d.he_retention_q1), hi=x(d.he_retention_q3);
      const v1=y(d.benefit_gain_q1),v3=y(d.benefit_gain_q3);
      const k=sm?4.2:7, w=lit?1.95:1.55;
      const attr=`data-tip="point" data-policy="${p}" data-pick="${p}" class="target"`;
      intervals.push(`<g ${attr}>${whiskers(a,v1,v3,k,c,w)}
        <path stroke="${c}" stroke-linecap="round" stroke-width="${w}" fill="none" d="M${lo} ${b}H${hi}M${lo} ${b-k}v${2*k}M${hi} ${b-k}v${2*k}"/>
        ${rect(lo,b-5,hi-lo,10,'fill="transparent"')+rect(a-6,v3,12,v1-v3,'fill="transparent"')}</g>`);
      const codeW=34, codeH=23;
      let lx=a, ly=v3-16;
      if(p==='P0') { lx=Math.max(left+codeW/2,a-(sm?11:24)); ly=v3-(sm?26:23); }
      if(p==='P3') { lx=Math.max(hi+(sm?13:16),a+41); ly=v3-(sm?12:10); }
      if(p==='P1') { lx=a; ly=v3-19; }
      if(p==='P2') { lx=a-(sm?26:35); ly=v3+2; }
      const tag=rect(lx-codeW/2,ly-codeH/2,codeW,codeH,`rx="6" fill="${lit?'var(--ink)':'var(--sheet)'}" stroke="${c}" stroke-opacity="${lit?1:.56}"`);
      marks.push(`<g ${attr}>
        ${line(a,v3-2,lx,ly,`stroke="${c}" stroke-width="1" opacity=".62"`)}
        ${orb('cost',p,a,b,r,lit,false)}
        <circle cx="${a}" cy="${b}" r="${Math.min(10,r*1.3)}" fill="transparent"/>
        ${tag}${label(lx,ly,p,`style="font-size:12px;font-weight:660" fill="${lit?'var(--sheet)':'var(--ink)'}"`)}
      </g>`);
    }
    component.$('#cost').innerHTML=svg(W,H,
      `Frozen policies only. Benefit over random choice versus heterozygosity retention. Minimum retention ${retentionMin}. Use the frozen policy list below for exact medians and quartiles.`,
      s+intervals.join('')+marks.join(''));
  }


  // The controls select array entries, never a position between entries.
  class ThreePolicies extends HTMLElement {
    constructor() {
      super();
      const root=this.attachShadow({mode:'open'});
      this.$=selector=>root.querySelector(selector);
      this.all=selector=>Array.from(root.querySelectorAll(selector));
      this.scene=0;
      this.generation=max(scores[0].generations);
      this.only=[null,null];
      this.chosen='P3';
      this.view=null;
      this.themeChoice=null;
      this.scheme=matchMedia('(prefers-color-scheme: dark)');
      this.applyTheme=()=>{
        let dark;
        if(this.themeChoice!==null) dark=this.themeChoice;
        else {
          const preset=this.closest('[data-theme="light"],[data-theme="dark"],.dark,.light');
          const site=preset?(preset.getAttribute('data-theme')||(preset.classList.contains('dark')?'dark':preset.classList.contains('light')?'light':null)):null;
          dark=site?site==='dark':(document.querySelector('#theme:checked')?true:this.scheme.matches);
        }
        const value=dark?'dark':'light';
        this.setAttribute('appearance',value);
        if(this.hasAttribute('standalone')) document.documentElement.dataset.theme=value;
        const toggle=this.$('[data-do=theme]');
        toggle.title=`Switch to ${dark?'light':'dark'} appearance`;
        toggle.setAttribute('aria-label',toggle.title);
        toggle.innerHTML=icon(dark?'sun':'moon');
      };
      this.resize=new ResizeObserver(()=>{
        this.hideTip();
        this.draw();
      });
      this.hideTip=()=>{
        const target=this.$('.tooltip');
        if(target) target.hidden=true;
      };
      root.innerHTML=`<style>${css}</style><div class="wrap"><div class="shell">
        ${mast}
        <div class="scene-tabs" role="tablist" aria-label="Study figure">
          ${tabs.map((name,i)=>`<button type="button" class="tab" data-do="scene" role="tab" value="${i}" id="tab-${i}" aria-controls="plate">
              ${icon(['bars','swaps','dots'][i])}<span>${name}</span></button>`).join('')}
        </div>
        <div id="plate" role="tabpanel" class="plate"></div>
        <div class="spread source">${designLine}<span class="doi">Concept DOI &nbsp;${header.concept_doi}</span></div>
        <div class="sr-only" role="status" aria-live="polite" aria-atomic="true"></div>
        <div class="tooltip" hidden aria-hidden="true"></div>
        ${studyNotes}
      </div></div>`;
      root.addEventListener('click',e=>this.clickItem(e));
      root.addEventListener('keydown',e=>this.keyDown(e));
      root.addEventListener('change',e=>{
        if(e.target.id==='chosen') this.changePoint(e.target.value);
      });
      root.addEventListener('pointermove',e=>this.tooltip(e));
      root.addEventListener('pointerout',e=>{
        if(!e.relatedTarget || !e.relatedTarget.closest?.('[data-tip]')) this.hideTip();
      });
      root.addEventListener('focusin',this.hideTip);
    }
    connectedCallback() {
      this.applyTheme();
      this.scheme.addEventListener('change',this.applyTheme);
      this.themeWatch=new MutationObserver(this.applyTheme);
      for(let el=this;el;el=el.parentElement) this.themeWatch.observe(el,{attributes:true,attributeFilter:['class','data-theme']});
      const siteSwitch=document.querySelector('#theme');
      if(siteSwitch) siteSwitch.addEventListener('change',this.applyTheme);
      this.showScene(this.scene);
      this.resize.observe(this.$('.wrap'));
      window.addEventListener('scroll',this.hideTip,{passive:true,capture:true});
    }
    disconnectedCallback() {
      this.resize.disconnect();
      this.themeWatch.disconnect();
      this.scheme.removeEventListener('change',this.applyTheme);
      window.removeEventListener('scroll',this.hideTip,true);
    }
    useDepth(width) { return this.view===null ? width>=475 : this.view===3; }
    showScene(t) {
      this.hideTip();
      this.scene=t;
      this.all('.tab').forEach((el,i)=>{
        el.setAttribute('aria-selected',String(i===t));
        el.tabIndex=i===t?0:-1;
      });
      const plate=this.$('#plate');
      plate.setAttribute('aria-labelledby','tab-'+t);
      plate.classList.toggle('scatter',t===2);
      plate.innerHTML=t===2?scatterPanel():scorePanel(t);
      if(t===2) this.changePoint(this.chosen);
      else this.changeGeneration(this.generation);
    }
    changeGeneration(g) {
      const t=this.scene;
      if(t===2 || !scores[t].generations.includes(g)) return;
      this.generation=g;
      const series=scores[t], i=series.generations.indexOf(g), only=this.only[t];
      const live=[];
      this.$('#generation').innerHTML=`Generation ${g}${!i?' <span class="phase">Founders</span>':''}`;
      this.$('[data-do=prev]').disabled=i===0;
      this.$('[data-do=next]').disabled=i===series.generations.length-1;
      this.all('.steps button').forEach((el,k)=>{
        el.setAttribute('aria-pressed',String(k===i));
        el.tabIndex=k===i?0:-1;
      });
      this.all('.policy').forEach(el=>{
        const p=el.value,{median,q1,q3}=series[p], active=p===only;
        const detail=`${names[p]}, ${p}. Median ${median[i]}, lower quartile ${q1[i]}, upper quartile ${q3[i]}.`;
        live.push(detail);
        el.classList.toggle('isolated',active);
        el.title=active?'Show all policies':`Show ${names[p].toLowerCase()} alone`;
        el.setAttribute('aria-label',detail+' '+el.title);
        el.setAttribute('aria-pressed',String(active));
        el.querySelector('.val').innerHTML=`${num(median[i])} <span class="range">${num(q1[i])} to ${num(q3[i])}</span>`;
      });
      this.$('.policy-foot').innerHTML=only?`<button type="button" data-do="reset">${icon('reset')}Show all policies</button><span>Scale fits this policy.</span>`:
        '<span>Select a policy to see it on its own.</span>';
      if(t===1) {
        const j=repairs.generations.indexOf(g);
        const sv=this.$('#swap-value'),dv=this.$('#shift-value');
        const sd=this.$('#swap-description'),dd=this.$('#shift-description');
        if(j<0) {
          sv.textContent='No record';
          dv.textContent='No record';
          sd.textContent=dd.textContent='No repair record for the founder cohort.';
          live.push(sd.textContent);
        } else {
          sv.innerHTML=`${repairs.median_swaps[j]} <span class="range">${repairs.swaps_q1[j]} to ${repairs.swaps_q3[j]}</span>`;
          dv.textContent=num(repairs.median_max_per_locus_displacement[j]);
          sd.textContent=`Generation ${g} · Median and quartiles for P3b`;
          dd.textContent=g===exception.generation ?
            `Generation ${g} median · Replicate ${exception.replicate} reached ${exception.max_displacement_that_generation}.` :
            `Generation ${g} · Median for P3b`;
          live.push(`Swaps, median ${repairs.median_swaps[j]}, lower quartile ${repairs.swaps_q1[j]}, upper quartile ${repairs.swaps_q3[j]}. Median maximum displacement ${dv.textContent}.`);
        }
      }
      this.$('[role=status]').textContent=`Generation ${g}. ${live.join(' ')}`;
      this.draw();
    }
    changePoint(p) {
      if(!Object.hasOwn(points,p) || this.scene!==2) return;
      this.chosen=p;
      this.$('#chosen').value=p;
      const d=points[p];
      const rows=[['Benefit',d.benefit_gain_q1,d.median_benefit_gain_founder_sd,d.benefit_gain_q3],
        ['Retention',d.he_retention_q1,d.median_he_retention,d.he_retention_q3]];
      this.$('.selected-values tbody').innerHTML=rows.map(([label,...vals])=>
        `<tr><th scope="row">${label}</th>${vals.map(v=>`<td>${num(v)}</td>`).join('')}</tr>`).join('');
      this.$('.compact-values tbody').innerHTML=['Lower quartile','Median','Upper quartile'].map((label,i)=>
        `<tr><th scope="row">${label}</th><td>${num(rows[0][i+1])}</td><td>${num(rows[1][i+1])}</td></tr>`).join('');
      this.$('[role=status]').textContent=names[p]+'. '+rows.map(([label,lo,m,hi])=>
        `${label}. Median ${m}, lower quartile ${lo}, upper quartile ${hi}.`).join(' ');
      this.draw();
    }
    draw() {
      const width=id=>Math.floor(this.$('#'+id).getBoundingClientRect().width);
      if(!this.isConnected || !this.$('.canvas') || !this.$('.canvas').clientWidth) return;
      if(this.scene===2) costChart(this,width('cost'));
      else {
        scoreChart(this,width('scores'));
        if(this.scene===1) ['swaps','displacement'].forEach(id=>repairChart(this,id,width(id)));
      }
    }
    clickItem(e) {
      this.hideTip();
      const el=e.target.closest('button,[data-gen],[data-pick]');
      if(!el || el.disabled) return;
      if(el.hasAttribute('data-gen')) return this.changeGeneration(Number(el.dataset.gen));
      if(el.hasAttribute('data-pick')) return this.changePoint(el.dataset.pick);
      switch(el.dataset.do) {
        case 'scene': this.showScene(Number(el.value)); break;
        case 'generation': this.changeGeneration(Number(el.value)); break;
        case 'prev': case 'next': {
          const gens=scores[this.scene].generations;
          const step=el.dataset.do==='prev'?-1:1;
          this.changeGeneration(gens[gens.indexOf(this.generation)+step]);
          if(el.disabled) this.$('.steps [aria-pressed=true]').focus({preventScroll:true});
          break;
        }
        case 'policy': case 'reset': {
          const prev=this.only[this.scene];
          this.only[this.scene]=el.value===prev || !el.value ? null : el.value;
          this.changeGeneration(this.generation);
          if(el.dataset.do==='reset') this.$(`.policy[value="${prev}"]`).focus({preventScroll:true});
          break;
        }
        case 'depth': this.view=Number(el.value); this.draw(); break;
        case 'theme': this.themeChoice=this.getAttribute('appearance')!=='dark'; this.applyTheme(); break;
        case 'notes': this.$('dialog').showModal(); this.$('dialog').scrollTop=0; break;
        case 'close': this.$('dialog').close(); break;
      }
    }
    keyDown(e) {
      if(e.key==='Escape') this.hideTip();
      const group=e.target.dataset.do;
      if(!['scene','generation','prev','next'].includes(group) || e.altKey || e.ctrlKey || e.metaKey) return;
      if(!['ArrowRight','ArrowLeft','Home','End'].includes(e.key)) return;
      e.preventDefault();
      const choosingScene=group==='scene';
      const list=choosingScene?this.all('.tab'):this.all('.steps button');
      const idx=list.findIndex(el=>el.getAttribute(choosingScene?'aria-selected':'aria-pressed')==='true');
      let to=e.key==='Home'?0:e.key==='End'?list.length-1:idx+(e.key==='ArrowRight'?1:-1);
      to=choosingScene?(to+list.length)%list.length:clamp(to,0,list.length-1);
      list[to].click();
      list[to].focus({preventScroll:true});
    }
    tooltip(e) {
      const target=e.target.closest('[data-tip]');
      if(e.pointerType==='touch' || !target) { this.hideTip(); return; }
      const {tip,policy:p,gen:g}=target.dataset;
      const box=this.$('.tooltip');
      let heading,body;
      if(tip==='score') {
        const source=scores[this.scene],i=source.generations.indexOf(+g),row=source[p];
        heading=`${names[p]} · Generation ${g}`;
        body=`Median ${row.median[i]}<br>Quartiles ${row.q1[i]} to ${row.q3[i]}`;
      } else if(tip==='point') {
        const d=points[p];
        heading=`${p} · ${names[p]}`;
        body=`Benefit ${num(d.median_benefit_gain_founder_sd)}<br>Quartiles ${num(d.benefit_gain_q1)} to ${num(d.benefit_gain_q3)}<br>Retention ${d.median_he_retention}<br>Quartiles ${d.he_retention_q1} to ${d.he_retention_q3}`;
      } else {
        const j=repairs.generations.indexOf(+g);
        heading=`Projected-cohort cap · Generation ${g}`;
        body=tip==='swaps'?`Median swaps ${repairs.median_swaps[j]}<br>Quartiles ${repairs.swaps_q1[j]} to ${repairs.swaps_q3[j]}`:
          `Median maximum displacement ${repairs.median_max_per_locus_displacement[j]}<br>Cap ${cap} · Guardrail bound ${limit}`;
      }
      box.innerHTML=`<strong>${heading}</strong>${body}`;
      box.hidden=false;
      const w=box.offsetWidth,h=box.offsetHeight;
      box.style.left=clamp(e.clientX+16+w>innerWidth-8?e.clientX-16-w:e.clientX+16,8,innerWidth-w-8)+'px';
      box.style.top=clamp(e.clientY-h-12<8?e.clientY+14:e.clientY-12-h,8,innerHeight-h-8)+'px';
    }
  }
  customElements.define('corg-three-policies',ThreePolicies);
})();

