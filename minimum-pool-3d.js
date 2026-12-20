/*
 * CORG • Three measurements of a synthetic genetic pool
 * Embed: <div><section class="minimumpool"></section></div>
 * Load this script once, with defer or after the section.
 * Optional data-appearance-control adds an independent theme switch.
 * Source: minimum-pool-data.json / SHA-256 c4df8ccebafede21b67e0ad4e9738fd3880e2dbf481a69e38f30b874e64e6791
 * Data are embedded verbatim. All observations have discrete indices.
 * The camera changes the projection of a row, never its measurements.
 */
(()=>{
'use strict';
const DATA={
 "header": {
  "study": "A minimum viable pool of 200 diploid founders, a frequency cap retaining 0.0707 of the uncapped benefit, and heterozygosity retention through a founder funnel: three pre-registered measurements of a synthetic genetic pool",
  "record": 25342306,
  "concept_doi": "10.5281/zenodo.24064108",
  "current_version_doi": "10.5281/zenodo.25342306",
  "note_on_ids": "The registry lists 25342306 as the current version record and 10.5281/zenodo.24064108 as the concept DOI. The Research page entry shows the concept DOI number, 24064108.",
  "what_this_file_is": "The numbers behind the four figures of the paper above, taken from the deposited result and verdict files of its three source studies. The paper itself introduces no new computation; every number here traces to a source study file named in data-notes.md.",
  "fields": "study_1_minimum_pool: fidelity statistic and locus loss by pool size N. study_2_frequency_cap: cohort mean score paths by policy and generation, and the capped rule repair record. study_3_founder_funnel: heterozygosity relative to the founder value by generation for the funnel and control arms, with the closed-form predictions."
 },
 "study_1_minimum_pool": {
  "study": "Study 1 (S1), amended tier, Amendment A-S1: minimum viable pool",
  "source_study_record": 23553155,
  "source_study_concept_doi": "10.5281/zenodo.23553155",
  "question": "How small can a governed synthetic pool be before a panel locus is lost?",
  "design": {
   "pool_sizes_diploid_founders": [
    50,
    100,
    200,
    400,
    800
   ],
   "generations": 6,
   "replicates_per_size": 30,
   "panel_loci": [
    "rs1805005",
    "rs1805006",
    "rs1805007",
    "rs1805008",
    "rs1805009"
   ]
  },
  "thresholds": {
   "fidelity_bar_T": 5.0,
   "sanity_level_T": 1.645,
   "locus_loss_ceiling_fraction": 0.1,
   "retention_min": 0.9
  },
  "by_pool_size": [
   {
    "N": 50,
    "T": 6.156335,
    "z_bar": 0.794779,
    "median_r_predictor_x": 0.67845,
    "median_he_retention_governed": 2.546767,
    "locus_loss_fraction_any": 0.933333,
    "locus_loss_replicates_any_of_30": 28,
    "fidelity_pass": true,
    "locus_loss_pass": false
   },
   {
    "N": 100,
    "T": 9.058704,
    "z_bar": 1.169474,
    "median_r_predictor_x": 0.745231,
    "median_he_retention_governed": 2.809727,
    "locus_loss_fraction_any": 0.5,
    "locus_loss_replicates_any_of_30": 15,
    "fidelity_pass": true,
    "locus_loss_pass": false
   },
   {
    "N": 200,
    "T": 8.151603,
    "z_bar": 1.052367,
    "median_r_predictor_x": 0.741734,
    "median_he_retention_governed": 3.082731,
    "locus_loss_fraction_any": 0.0,
    "locus_loss_replicates_any_of_30": 0,
    "fidelity_pass": true,
    "locus_loss_pass": true
   },
   {
    "N": 400,
    "T": 9.784967,
    "z_bar": 1.263234,
    "median_r_predictor_x": 0.825512,
    "median_he_retention_governed": 3.169419,
    "locus_loss_fraction_any": 0.0,
    "locus_loss_replicates_any_of_30": 0,
    "fidelity_pass": true,
    "locus_loss_pass": true
   },
   {
    "N": 800,
    "T": 12.058176,
    "z_bar": 1.556704,
    "median_r_predictor_x": 0.908497,
    "median_he_retention_governed": 3.217995,
    "locus_loss_fraction_any": 0.0,
    "locus_loss_replicates_any_of_30": 0,
    "fidelity_pass": true,
    "locus_loss_pass": true
   }
  ],
  "locus_loss_fraction_by_locus": {
   "50": {
    "rs1805005": 0.033333,
    "rs1805006": 0.633333,
    "rs1805007": 0.0,
    "rs1805008": 0.0,
    "rs1805009": 0.533333
   },
   "100": {
    "rs1805005": 0.033333,
    "rs1805006": 0.333333,
    "rs1805007": 0.0,
    "rs1805008": 0.0,
    "rs1805009": 0.166667
   },
   "200": {
    "rs1805005": 0.0,
    "rs1805006": 0.0,
    "rs1805007": 0.0,
    "rs1805008": 0.0,
    "rs1805009": 0.0
   },
   "400": {
    "rs1805005": 0.0,
    "rs1805006": 0.0,
    "rs1805007": 0.0,
    "rs1805008": 0.0,
    "rs1805009": 0.0
   },
   "800": {
    "rs1805005": 0.0,
    "rs1805006": 0.0,
    "rs1805007": 0.0,
    "rs1805008": 0.0,
    "rs1805009": 0.0
   }
  },
  "headline": {
   "minimum_viable_pool_diploid_founders": 200,
   "reading": "The fidelity statistic clears its bar at every size. The locus loss fraction is 0.9333 at N = 50 and 0.5000 at N = 100, both above the 0.10 ceiling, and 0 at N = 200 and above. The loss component sets the minimum at N = 200."
  }
 },
 "study_2_frequency_cap": {
  "study": "Study 2 (S2), amended tier, Amendment A-S2: the projected-cohort frequency cap (rule P3b)",
  "source_study_record": 23553645,
  "source_study_concept_doi": "10.5281/zenodo.23553645",
  "question": "What does a per-generation frequency cap cost, measured as the share of the uncapped benefit the capped rule keeps?",
  "design": {
   "founders": 400,
   "cohort_generations": 6,
   "replicates": 30,
   "cap_per_generation": 0.02,
   "guardrail_max_displacement": 0.05,
   "guardrail_retention_min": 0.95,
   "policies": {
    "P0": "random control",
    "P1": "greedy genetic rule",
    "P2": "genetic best, uncapped",
    "P3b": "capped projected-cohort rule"
   }
  },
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
   "note": "Generation 0 is the founder cohort, set to the median founder mean score, exactly as the deposited figure script draws it.",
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
   "cap_met_fraction_of_replicate_generations": 0.994444,
   "cap_met_replicates_all_generations_of_30": 29
  },
  "headline": {
   "capped_benefit_founder_sd": 0.277408,
   "fraction_of_uncapped_benefit_retained": 0.070661,
   "diversity_retention_p3b": 1.304539,
   "reading": "The capped rule keeps 0.0707 of the uncapped benefit (0.2774 of 3.9259 founder standard deviations) and meets the cap in 179 of 180 replicate-generations."
  }
 },
 "study_3_founder_funnel": {
  "study": "Study 3 (S4): the founder funnel",
  "source_study_record": 23554548,
  "source_study_concept_doi": "10.5281/zenodo.23554548",
  "question": "What does a two-generation contraction to 40 founders cost in heterozygosity, and how much of it comes back when the pool is restored to 400?",
  "design": {
   "founders": 400,
   "generations": 10,
   "replicates": 30,
   "funnel_sizes_by_generation": [
    40,
    40,
    400,
    400,
    400,
    400,
    400,
    400,
    400,
    400
   ],
   "control_sizes_by_generation": [
    400,
    400,
    400,
    400,
    400,
    400,
    400,
    400,
    400,
    400
   ]
  },
  "generations": [
   0,
   1,
   2,
   3,
   4,
   5,
   6,
   7,
   8,
   9,
   10
  ],
  "he_ratio_trajectories": {
   "funnel": {
    "he_ratio_median": [
     1.0,
     1.008566,
     0.931296,
     0.912341,
     0.953947,
     0.962204,
     0.960246,
     0.942324,
     0.926705,
     0.894031,
     0.845013
    ],
    "he_ratio_q1": [
     1.0,
     0.951114,
     0.839099,
     0.805694,
     0.833805,
     0.847728,
     0.810701,
     0.835585,
     0.797648,
     0.826015,
     0.795728
    ],
    "he_ratio_q3": [
     1.0,
     1.093087,
     1.135594,
     1.070341,
     1.080342,
     1.047568,
     1.047426,
     1.039704,
     1.120191,
     1.106471,
     1.118231
    ],
    "final_ratio_median": 0.845013,
    "final_ratio_mean": 0.968598
   },
   "control": {
    "he_ratio_median": [
     1.0,
     1.007172,
     1.000418,
     0.979192,
     0.992413,
     0.988918,
     1.019097,
     0.9945,
     0.985449,
     1.001801,
     0.994166
    ],
    "he_ratio_q1": [
     1.0,
     0.945486,
     0.939911,
     0.928911,
     0.924149,
     0.930324,
     0.922233,
     0.913539,
     0.887168,
     0.836181,
     0.86173
    ],
    "he_ratio_q3": [
     1.0,
     1.032451,
     1.047111,
     1.073793,
     1.073912,
     1.083573,
     1.088101,
     1.101331,
     1.120933,
     1.155222,
     1.197613
    ],
    "final_ratio_median": 0.994166,
    "final_ratio_mean": 1.015729
   }
  },
  "closed_form_prediction": {
   "funnel": [
    1.0,
    0.9875,
    0.975156,
    0.973937,
    0.97272,
    0.971504,
    0.97029,
    0.969077,
    0.967865,
    0.966656,
    0.965447
   ],
   "control": [
    1.0,
    0.99875,
    0.997502,
    0.996255,
    0.995009,
    0.993766,
    0.992523,
    0.991283,
    0.990044,
    0.988806,
    0.98757
   ],
   "definition": "Product over generations of (1 - 1/(2N)) for each arm, starting at 1.0 in the founder generation."
  },
  "rare_allele_loss_fraction_by_locus": {
   "funnel": {
    "rs1805006": 0.5666666666666667,
    "rs1805009": 0.4666666666666667
   },
   "control": {
    "rs1805006": 0.23333333333333334,
    "rs1805009": 0.1
   }
  },
  "headline": {
   "funnel_final_ratio_median": 0.845013,
   "funnel_final_ratio_mean": 0.968598,
   "closed_form_final_funnel": 0.965447,
   "closed_form_final_control": 0.98757,
   "reading": "On the median the funnel ends at 0.845 of the founder heterozygosity, below the closed-form prediction of 0.9654. On the replicate mean, the statistic of the amended criterion, it ends at 0.9686, close to the prediction. Both readings are the study\u2019s own and both are carried here."
  }
 }
};
const A=DATA.study_1_minimum_pool,B=DATA.study_2_frequency_cap,C=DATA.study_3_founder_funnel;
const T=B.score_trajectories_by_generation, H=C.he_ratio_trajectories, F=C.closed_form_prediction, R=B.p3b_repair_by_generation;
const rows=[A.by_pool_size.map(r=>r.N),T.generations,C.generations];
const labels=['Minimum pool','Frequency cap','Founder funnel'];
const rules=['P0','P2','P3b'], names=['Random','Genetic best','Capped'], colors=['c','a','b'];
const sizes=k=>[C.design.founders,...C.design[k+'_sizes_by_generation']];
const people=[sizes('funnel'),sizes('control')];
const first=A.headline.minimum_viable_pool_diploid_founders;
const capChecks=B.headline.reading.match(/in (\d+ of \d+) replicate-generations/)[1];
const final=C.generations.length-1,last=T.generations.length-1;
const defaults=[rows[0].indexOf(first),last,final],fc=A.thresholds.fidelity_bar_T,limit=A.thresholds.locus_loss_ceiling_fraction;
const runs=A.design.replicates_per_size, retained=B.headline.fraction_of_uncapped_benefit_retained.toFixed(4);
// Place the anonymous beads by equal increments of geometric perimeter.
 // This is confined to each measured row. No point between rows is added.
 function ringAngles(rx,ry,yaw,n){
  const resolution=720,da=Math.PI*2/resolution,dist=[0],out=[];
  for(let i=1;i<=resolution;i++){
   const phi=da*(i-.5);
   dist.push(dist[i-1]+Math.hypot(rx*Math.sin(phi),ry*Math.cos(phi))*da);
  }
  for(let i=0;i<n;i++){
   const u=((.5+(i+.5)/n+yaw/(2*Math.PI))%1+1)%1;
   let lo=0,hi=resolution;
   while(lo<hi){const m=(lo+hi)>>1;if(dist[m]<u*dist[resolution])lo=m+1;else hi=m}
   out.push(lo*da);
  }
  return out;
 }
 const PI=Math.PI,round=x=>Math.round(x*100)/100,fix=(x,n=4)=>x.toFixed(n),clip=(n,a,b)=>Math.min(b,Math.max(a,n));
const css=`.corg-mp{
 --mp-bg:var(--bg,#fff);--mp-ink:var(--ink,#101112);--mp-sub:var(--sub,#555d67);--mp-rule:var(--line,#cdd2d9);
 --mp-a:var(--blue,#154ee6);--mp-b:#ac4805;--mp-c:#536170;--mp-wash:rgba(77,107,168,.075);
 --mp-sans:plexsans,"IBM Plex Sans",system-ui,-apple-system,Arial,sans-serif;
 --mp-mono:plexmono,"IBM Plex Mono",ui-monospace,"SFMono-Regular",Consolas,monospace;
 display:block;position:relative;width:100%;max-width:850px;min-width:0;margin:0 auto;padding:0;border:none;
 box-sizing:border-box;isolation:isolate;container:corg-plot / inline-size;
 background:var(--mp-bg);color:var(--mp-ink);color-scheme:light;font:400 16px/1.42 var(--mp-sans);
 font-variant-numeric:tabular-nums;text-align:left;letter-spacing:normal;text-transform:none
}
@media(prefers-color-scheme:dark){
 .corg-mp{--mp-bg:var(--bg,#101112);--mp-ink:var(--ink,#f4f4f4);--mp-sub:var(--sub,#bac2ce);--mp-rule:var(--line,#404650);
 --mp-a:var(--blue,#86a9ff);--mp-b:#f5a563;--mp-c:#c4cbd6;--mp-wash:#9eb3de17;color-scheme:dark}
}
html.js:not(.dark) .corg-mp,[data-theme=light] .corg-mp,.corg-mp[data-theme=light]{
 --mp-bg:var(--bg,#fff);--mp-ink:var(--ink,#101112);--mp-sub:var(--sub,#555d67);--mp-rule:var(--line,#cdd2d9);
 --mp-a:var(--blue,#154ee6);--mp-b:#ac4805;--mp-c:#536170;--mp-wash:rgba(77,107,168,.075);color-scheme:light
}
html.dark .corg-mp,.dark .corg-mp,[data-theme=dark] .corg-mp,.corg-mp[data-theme=dark],html:has(#theme:checked) .corg-mp{
 --mp-bg:var(--bg,#101112);--mp-ink:var(--ink,#f4f4f4);--mp-sub:var(--sub,#bac2ce);--mp-rule:var(--line,#404650);
 --mp-a:var(--blue,#86a9ff);--mp-b:#f5a563;--mp-c:#c4cbd6;--mp-wash:#9eb3de17;color-scheme:dark
}
.corg-mp *,.corg-mp *::after,.corg-mp *::before{box-sizing:border-box}
.corg-mp [hidden]{display:none!important}
.corg-mp .mp-heading,.corg-mp .mp-strip,.corg-mp .mp-tools,.corg-mp .mp-read,.corg-mp .mp-key,
.corg-mp .mp-step,.corg-mp .mp-group,.corg-mp .mp-topline,.corg-mp .mp-source{display:flex;align-items:center}
.corg-mp .mp-heading,.corg-mp .mp-strip,.corg-mp .mp-tools,.corg-mp .mp-read,.corg-mp .mp-source{justify-content:space-between}
.corg-mp .mp-heading{gap:10px;margin:0 0 14px}
.corg-mp .mp-heading h2{padding:0;margin:0;font:600 clamp(21px,3.9cqi,29px)/1.12 var(--mp-sans);
 letter-spacing:-.036em;text-align:left;text-transform:none;color:inherit}
.corg-mp .mp-topline{gap:15px;color:var(--mp-sub);font:400 13px/1.3 var(--mp-mono)}
.corg-mp select,.corg-mp button{position:relative;display:inline-flex;align-items:center;justify-content:center;
 border:1px solid var(--mp-rule);border-radius:3px;padding:7px 11px;margin:0;color:var(--mp-ink);
 font:400 14px/1.2 var(--mp-mono);text-transform:none;letter-spacing:0;white-space:nowrap;
 min-width:0;min-height:39px;box-shadow:none;background:var(--mp-bg);cursor:pointer;touch-action:manipulation;user-select:none}
.corg-mp button:hover,.corg-mp select:hover{border-color:var(--mp-sub);z-index:1;text-decoration:none}
.corg-mp :is(button,select,.mp-scene,summary,.mp-scroll):focus-visible{outline:2px solid var(--mp-a);outline-offset:2px;z-index:4}
.corg-mp button[aria-pressed=true]{background:var(--mp-wash);font-weight:600}
.corg-mp button:disabled{border-color:var(--mp-rule);color:var(--mp-sub);opacity:.47;cursor:default;z-index:auto}
.corg-mp .mp-theme{padding:0 6px;min-height:32px;width:34px;color:var(--mp-sub)}
.corg-mp .mp-theme svg{width:17px;height:17px;display:block}
.corg-mp .mp-group{gap:0;margin:0}
.corg-mp .mp-group>*{border-radius:0}
.corg-mp .mp-group>*+*{margin-left:-1px}
.corg-mp .mp-group>:first-child{border-radius:3px 0 0 3px}
.corg-mp .mp-group>:last-child{border-radius:0 3px 3px 0}
.corg-mp .mp-tabs{width:100%}
.corg-mp .mp-tabs button{flex:1;min-height:43px;font:500 16px/1.18 var(--mp-sans)}
.corg-mp .mp-tabs button[aria-selected=true]{font-weight:600;background:var(--mp-wash);color:var(--mp-a);z-index:1;box-shadow:inset 0 -2px var(--mp-a)}
.corg-mp .mp-strip{flex-wrap:wrap;gap:8px 14px;margin:14px 0 6px;min-height:40px}
.corg-mp .mp-step{gap:10px;min-width:0}
.corg-mp .mp-step label,.corg-mp .mp-lab{font:400 13px/1.25 var(--mp-mono);color:var(--mp-sub);margin:0;padding:0;letter-spacing:0;text-transform:none}
.corg-mp .mp-pick select{display:block;font:500 16px/1.2 var(--mp-mono);width:76px;appearance:auto;padding:4px 8px;text-align:center}
.corg-mp .mp-pick button{width:39px;font:400 21px/1 var(--mp-sans);padding:2px}
.corg-mp .mp-key{gap:9px 18px;font:500 13px/1.25 var(--mp-mono);flex-wrap:wrap}
.corg-mp .mp-key span,.corg-mp .mp-key button{display:inline-flex;align-items:center;gap:6px}
.corg-mp .mp-a{color:var(--mp-a)}.corg-mp .mp-b{color:var(--mp-b)}.corg-mp .mp-c{color:var(--mp-c)}
.corg-mp .mp-dot::before{content:"";display:inline-block;border-radius:50%;width:9px;height:9px;background:currentColor;flex-shrink:0}
.corg-mp .mp-ring::before{content:"";display:inline-block;width:9px;height:9px;transform:rotate(45deg);border:1.6px solid currentColor;flex-shrink:0}
.corg-mp .mp-key .mp-symbol{font-weight:400;color:var(--mp-sub)}
.corg-mp .mp-key button,.corg-mp .mp-reading button,.corg-mp .mp-tools button{font-size:13px}
.corg-mp .mp-key button:not([aria-pressed=true]){font-weight:400}
.corg-mp .mp-key .mp-policy button{font-size:13px}
.corg-mp .mp-key .mp-policy button[aria-pressed=true]{box-shadow:inset 0 -2px currentColor}
.corg-mp .mp-second{margin:9px 0 0;min-height:20px;gap:8px;justify-content:space-between;font:400 12.5px/1.4 var(--mp-mono);color:var(--mp-sub)}
.corg-mp .mp-scene{position:relative;touch-action:pan-y pinch-zoom;cursor:grab;-webkit-user-select:none;user-select:none;
 margin:0;display:block;width:100%;height:clamp(323px,48svh,472px);min-width:0;outline-offset:0}
.corg-mp .mp-scene:active{cursor:grabbing}
.corg-mp .mp-scene svg{display:block;width:100%;max-width:none;height:100%;max-height:none;pointer-events:none;overflow:visible}
.corg-mp .mp-scene text{font-family:var(--mp-mono);fill:currentColor;stroke:none;letter-spacing:0;line-height:1;pointer-events:none}
.corg-mp .mp-read{border-top:1px solid var(--mp-rule);border-bottom:1px solid var(--mp-rule);gap:4px 14px;flex-wrap:wrap;
 min-height:38px;padding:8px 0;font:400 13.5px/1.36 var(--mp-mono)}
.corg-mp .mp-read strong{font-weight:600}
.corg-mp .mp-tools{flex-wrap:wrap;gap:8px 10px;margin:13px 0}
.corg-mp .mp-hint{color:var(--mp-sub);font:400 14px/1.4 var(--mp-sans)}
.corg-mp p.mp-note{font:400 16px/1.43 var(--mp-sans);color:var(--mp-ink);letter-spacing:0;max-width:none;margin:0;padding:0;text-align:left}
.corg-mp p.mp-note b{font-weight:600}
.corg-mp .mp-source{margin-top:10px;gap:6px 15px;flex-wrap:wrap}
.corg-mp details{margin:0;padding:0;border:0;max-width:100%;min-width:0;color:var(--mp-sub);font:400 14px/1.5 var(--mp-sans)}
.corg-mp details[open]{flex:1 1 100%}
.corg-mp details summary{cursor:pointer;color:var(--mp-sub);display:list-item;font:inherit;letter-spacing:0;margin:0;padding:0;width:fit-content}
.corg-mp details summary::before,.corg-mp details summary::after{content:none}
.corg-mp details p{font:inherit;color:inherit;line-height:1.5;margin:8px 0;max-width:none;letter-spacing:0}
.corg-mp .mp-scroll{overflow-x:auto;margin:8px 0 14px}
.corg-mp .mp-guide table{width:100%;color:var(--mp-ink);border-collapse:collapse;font:400 13px/1.45 var(--mp-mono);margin:0}
.corg-mp .mp-guide th,.corg-mp .mp-guide td{border-block:1px solid var(--mp-rule);padding:6px 9px;text-align:right;white-space:nowrap}
.corg-mp .mp-guide th:first-child,.corg-mp .mp-guide td:first-child{text-align:left}
.corg-mp .mp-guide th{font-weight:500}.corg-mp .mp-guide caption{text-align:left;padding:4px 0 7px}
.corg-mp .mp-guide thead th{color:var(--mp-sub);border-top:0;font-weight:400}
.corg-mp .mp-guide tr[aria-current=true]{background:var(--mp-wash);font-weight:600}
.corg-mp .mp-credit{font:400 12px/1.35 var(--mp-mono);color:var(--mp-sub);letter-spacing:0;overflow-wrap:anywhere}
.corg-mp .mp-sr{clip-path:inset(50%);position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;white-space:nowrap}
.corg-mp .mp-print{display:none}
@container corg-plot (max-width:705px){
 .corg-mp .mp-hint{font-size:13px}.corg-mp .mp-tools button{padding-inline:10px}
 .corg-mp .mp-strip,.corg-mp .mp-key{gap:8px 11px}
 .corg-mp .mp-key .mp-policy button{padding-inline:8px}
 .corg-mp .mp-key .mp-lab{display:none}
 .corg-mp .mp-step{gap:7px}.corg-mp .mp-read{font-size:13px}
 .corg-mp .mp-second{font-size:12px}
 .corg-mp .mp-tabs button{font-size:15px}
}
@container corg-plot (max-width:590px){
 .corg-mp .mp-heading{margin-bottom:10px}
 .corg-mp .mp-topline{gap:7px}.corg-mp .mp-topline span{display:none}
 .corg-mp .mp-step{justify-content:space-between;flex:1 1 100%;width:100%}
 .corg-mp .mp-key{font-size:12px;justify-content:space-between;width:100%;gap:8px}
 .corg-mp .mp-choice{justify-content:center}
 .corg-mp .mp-choice .mp-group{display:flex;width:100%}
 .corg-mp .mp-choice .mp-group button{flex:1;font-size:12px;padding-inline:4px}
 .corg-mp .mp-strip{margin:9px 0 3px;gap:8px}
 .corg-mp .mp-hint{display:none}
 .corg-mp .mp-tools{margin:9px 0}
 .corg-mp .mp-tools .mp-group{width:100%}
 .corg-mp .mp-tools button{flex:1;min-height:40px;padding-inline:5px}
 .corg-mp .mp-tabs button{white-space:normal;font-size:14px;padding:7px 8px}
 .corg-mp .mp-read{gap:3px 8px;font-size:12px;padding:6px 0}
 .corg-mp p.mp-note{font-size:15px}
 .corg-mp .mp-scene{height:clamp(320px,46svh,455px)}
 .corg-mp .mp-second{margin-top:5px;font-size:11px}
 .corg-mp .mp-topline:not(:has(button:not([hidden]))){display:none}
}
@container corg-plot (max-width:400px){
 .corg-mp .mp-key{font-size:11.5px}.corg-mp .mp-read{font-size:11.75px}
 .corg-mp .mp-second{font-size:11px;gap:4px}
 .corg-mp .mp-tabs button{font-size:14px;min-height:44px;padding:5px 10px}
 .corg-mp .mp-heading h2{font-size:20px}
 .corg-mp .mp-credit{font-size:11px}
 .corg-mp .mp-key .mp-policy button{padding-inline:4px}
}
@container corg-plot (max-width:340px){
 .corg-mp .mp-tabs button{font-size:13px;padding:5px}.corg-mp .mp-read{font-size:11px}
 .corg-mp .mp-choice .mp-group button{font-size:11.5px}.corg-mp .mp-key{gap:6px;font-size:11px}
 .corg-mp .mp-heading h2{font-size:18px}
 .corg-mp .mp-tools button{font-size:12px;padding-inline:2px}
 .corg-mp .mp-second{font-size:10.7px}
}
@media (max-height:700px){
 .corg-mp .mp-scene{height:clamp(260px,45svh,320px)}
 .corg-mp .mp-strip{margin-top:6px;gap:5px}.corg-mp .mp-heading{margin-bottom:6px}
 .corg-mp .mp-tools{margin:6px 0}.corg-mp .mp-tools button{min-height:34px}
 .corg-mp .mp-step button,.corg-mp .mp-step select,.corg-mp .mp-reading button,.corg-mp .mp-key button{min-height:35px}
}
@media (max-height:485px) and (orientation:landscape){
 .corg-mp .mp-heading{display:none}.corg-mp .mp-scene{height:clamp(228px,calc(100svh - 202px),330px)}
 .corg-mp .mp-tabs button{min-height:30px;padding-block:4px}.corg-mp .mp-strip{margin-block:3px}
 .corg-mp .mp-read{min-height:24px;padding-block:2px;font-size:11px}
}
@media print{
 .corg-mp{break-inside:avoid;print-color-adjust:exact;-webkit-print-color-adjust:exact}
 .corg-mp .mp-strip,.corg-mp .mp-tabs,.corg-mp .mp-tools,.corg-mp .mp-guide,.corg-mp .mp-theme{display:none}
 .corg-mp .mp-print{display:block;font:14px var(--mp-mono)}
 .corg-mp .mp-scene{height:425px}
}
@container corg-plot (max-width:590px){
 .corg-mp .mp-read{gap:3px 5px}
 .corg-mp .mp-key .mp-policy button:nth-child(2){flex:1.45}
 .corg-mp .mp-key .mp-policy button{gap:5px}
 .corg-mp .mp-key .mp-policy button::before{width:8px;height:8px}
 .corg-mp .mp-key.mp-second{flex-wrap:nowrap}
}
@container corg-plot (max-width:365px){
 .corg-mp .mp-tabs button{padding:5px 16px;min-height:44px}
 .corg-mp .mp-key{font-size:11px;gap:6px}
 .corg-mp .mp-key span{gap:4px}
 .corg-mp .mp-key .mp-stats{display:none}
 .corg-mp .mp-key .mp-symbol{font-size:10.5px}
 .corg-mp .mp-key .mp-policy button:nth-child(2){flex:1.5}
}
@container corg-plot (max-width:314px){
 .corg-mp .mp-key .mp-symbol{display:none}
 .corg-mp .mp-key.mp-second{font-size:10.5px}
 .corg-mp .mp-read{font-size:10.9px;gap:3px}
}
@container corg-plot (max-width:420px){
 .corg-mp .mp-key .mp-stats{display:none}
}
@media(max-height:485px) and (orientation:landscape){
 .corg-mp [role=tabpanel]{display:grid;grid-template-columns:minmax(0,1fr) auto;column-gap:8px;align-items:center}
 .corg-mp :is(.mp-strip,.mp-key.mp-second,.mp-scene,p.mp-note,.mp-source){grid-column:1/-1}
 .corg-mp .mp-scene{height:clamp(202px,calc(100svh - 133px),335px)}
 .corg-mp .mp-note{margin-top:6px}
 .corg-mp .mp-strip{margin:2px 0 0;min-height:32px;gap:3px;flex-wrap:nowrap}
 .corg-mp .mp-step{width:auto;flex:none;gap:5px}
 .corg-mp .mp-key.mp-choice,.corg-mp .mp-key.mp-choice .mp-group{flex:none;width:auto}
 .corg-mp .mp-key.mp-choice .mp-group button,.corg-mp .mp-key.mp-choice .mp-group button:nth-child(2){flex:none}
 .corg-mp .mp-key.mp-choice .mp-policy button{padding-inline:6px;font-size:11.5px}
 .corg-mp .mp-key{width:auto}
 .corg-mp .mp-key button,.corg-mp .mp-step select,.corg-mp .mp-step button,.corg-mp .mp-tools button{min-height:29px;padding:3px 7px;font-size:12px}
 .corg-mp .mp-key .mp-lab,.corg-mp .mp-hint{display:none}
 .corg-mp .mp-key.mp-second{margin:0;min-height:17px;font-size:11px}
 .corg-mp .mp-tools{margin:3px 0}
 .corg-mp .mp-read{font-size:11px;gap:3px}
 .corg-mp .mp-step select{font-size:16px;width:68px}
 .corg-mp .mp-step button{font-size:18px;width:30px}
 .corg-mp .mp-tools .mp-group button{min-height:27px;font-size:11.5px}
 @container corg-plot (max-width:570px){
  .corg-mp .mp-key span.mp-symbol,.corg-mp .mp-step label,.corg-mp .mp-key .mp-stats{display:none}
  .corg-mp .mp-key .mp-policy button{padding-inline:5px;font-size:11px;flex:auto}
 }
}
`;
const structure=`
 <div class="mp-heading">
  <h2>Three tests of a genetic pool</h2>
  <div class="mp-topline"><span data-el="runs"></span>
   <button data-action="theme" type="button" hidden class="mp-theme" aria-label="Dark appearance">
    <svg aria-hidden="true" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.5"><circle cx="10" cy="10" r="7.6"/><path fill="currentColor" stroke="none" d="M10 2.4a7.6 7.6 0 0 0 0 15.2Z"/></svg>
   </button>
  </div>
 </div>
 <div class="mp-group mp-tabs" role="tablist" aria-label="Study measurement">
  ${labels.map((l,i)=>'<button type="button" role="tab" data-tab="'+i+'">'+l+'</button>').join('')}
 </div>
 <div role="tabpanel" data-el="panel">
  <div class="mp-strip">
   <div class="mp-step">
    <label data-el="axis"></label>
    <div class="mp-group mp-pick">
      <button type="button" data-action="prev" aria-label="Previous recorded value">−</button>
      <select data-el="value"></select>
      <button type="button" data-action="next" aria-label="Next recorded value">+</button>
    </div>
   </div>
   <div class="mp-key" data-key="0">
    <span class="mp-a mp-dot">Kept all five</span><span class="mp-b mp-dot">Lost a variant</span><span class="mp-symbol">1 dot = 1 run</span>
   </div>
   <div class="mp-key mp-choice" data-key="1" hidden>
    <span class="mp-lab">Highlight</span>
    <div class="mp-group mp-policy" role="group" aria-label="Highlight a policy. Select it again to show all equally.">
    ${rules.map((k,i)=>'<button class="mp-dot mp-'+colors[i]+'" type="button" data-policy="'+k+'" aria-pressed="false">'+names[i]+'</button>').join('')}
    </div>
   </div>
   <div class="mp-key mp-choice" data-key="2" hidden>
    <span class="mp-lab">Reading</span>
    <div class="mp-group mp-reading" role="group" aria-label="Statistic across runs">
     <button type="button" data-action="median">Median</button><button type="button" data-action="mean">Mean at G${final}</button>
    </div>
   </div>
  </div>
  <div class="mp-key mp-second" data-el="explain"></div>
  <div class="mp-print"></div>
  <div class="mp-scene" tabindex="0" role="slider" aria-orientation="vertical">
    <svg aria-hidden="true" xmlns="http://www.w3.org/2000/svg"></svg>
  </div>
  <div class="mp-read" aria-live="polite" aria-atomic="true"></div>
  <div class="mp-tools">
   <div class="mp-group" role="group" aria-label="View and playback">
    <button data-action="rotate" type="button">Rotate</button>
    <button data-action="align" type="button">Align</button>
    <button data-action="play" type="button">Play</button>
    <button data-action="reset" type="button">Reset</button>
   </div>
   <span class="mp-hint">Drag to rotate. Select a row to inspect it.</span>
  </div>
  <p class="mp-note"></p>
  <div class="mp-source">
   <details class="mp-guide">
    <summary>How to read this picture and see the data</summary>
    <div data-el="text"></div>
    <div data-el="tables"></div>
    <p class="mp-credit" data-el="src"></p>
   </details>
   <span class="mp-credit">CORG · Simulation · DOI ${DATA.header.concept_doi}</span>
  </div>
  <span class="mp-sr" data-el="instructions">Up and down select a row. Left and right rotate the view. Home and End select the first and last rows. Recorded values are available in the data table below.</span>
 </div>`;
function ratio(which,i,mean){
 const h=H[which];
 return mean?(i===final?h.final_ratio_mean:null):h.he_ratio_median[i];
}
function table(title,heads,records,index=true){
 return '<div class="mp-scroll" tabindex="0" role="region" aria-label="'+title+'"><table><caption>'+title+'</caption><thead><tr>'+heads.map(v=>'<th scope="col">'+v+'</th>').join('')+'</tr></thead><tbody>'+
 records.map((row,i)=>'<tr'+(index?' data-row="'+i+'"':'')+'><th scope="row">'+row[0]+'</th>'+row.slice(1).map(v=>'<td>'+v+'</td>').join('')+'</tr>').join('')+'</tbody></table></div>';
}
function tables(tab){
 if(tab===0)return table('Pool size and loss after '+A.design.generations+' generations',
 ['Founders','Fidelity T(N)','Runs with loss','Fraction with loss'],
 A.by_pool_size.map(r=>[r.N,fix(r.T,6),r.locus_loss_replicates_any_of_30+' of '+runs,fix(r.locus_loss_fraction_any,6)]))+
 table('Fraction of runs losing each variant',['Founders',...A.design.panel_loci],
 rows[0].map(n=>[n,...A.design.panel_loci.map(l=>fix(A.locus_loss_fraction_by_locus[n][l],6))]));
 if(tab===1)return rules.map((k,j)=>table(names[j]+' · cohort mean score',['Generation','Lower quartile','Median','Upper quartile'],rows[1].map((g,i)=>[g,T[k].q1[i],T[k].median[i],T[k].q3[i]]))).join('')+
 table('Changes made by the capped rule',['Generation','Median swaps','Lower quartile','Upper quartile','Median maximum shift'],
 rows[1].map(g=>{const j=R.generations.indexOf(g);return [g,...(j===-1?['—','—','—','—']:[R.median_swaps[j],R.swaps_q1[j],R.swaps_q3[j],fix(R.median_max_per_locus_displacement[j],2)])]}));
 return ['funnel','control'].map((k,j)=>table((j?'Control':'Funnel')+' · heterozygosity relative to founders',['Generation','Pool size','Median','Mean','Prediction','Lower quartile','Upper quartile'],
 rows[2].map((g,i)=>[g,people[j][i],fix(ratio(k,i,false),6),i===final?fix(ratio(k,i,true),6):'—',fix(F[k][i],6),fix(H[k].he_ratio_q1[i],6),fix(H[k].he_ratio_q3[i],6)]))).join('');
}
const guides=[
 ['N is the number of diploid founders in the simulation. Each row is a separate test of pool size. Its width shows fidelity, T(N), a measure of how well the simulated changes in variant frequencies follow the study’s prediction. The dotted line marks the required minimum. Choose Align to straighten the dots.',
 'Each dot represents one of the '+runs+' runs at that size. The colors group the runs by whether any of the five variants was lost. Positions within the row carry no identity. A run can lose more than one variant, so the fractions for individual variants can overlap.',
 'The loss fraction is the share of runs that lost at least one variant. A smaller value is better. The short line across each loss scale marks the ceiling of '+fix(limit,2)+'. Zero observed losses cannot establish zero risk. The study did not test sizes between the five shown. These results apply to the amended test on the reference panel. They do not establish a general population size rule.'],
 ['G labels the generation, starting with the founders at G0. The center of each marker shows the median of the cohort mean scores across '+B.design.replicates+' runs. The horizontal range shows the lower and upper quartiles. Highlight a rule to inspect it. Select it again to restore all three.',
 'At generation 0 the three rules share the median founder mean score of '+B.founder_mean_score_median+', as in the original figure. No swaps or displacements are recorded for this starting point.',
 'The capped rule starts with the highest genetic scores and changes choices in the assembled cohort to limit shifts in variant frequency. The readout gives the median number of swaps and the median peak shift for this rule. For each run, the peak is the largest absolute change in frequency at a variant relative to the founders. A run can miss the cap when the median meets it.',
 'At generation '+last+', the capped and uncapped gains are each measured relative to random choice. Their ratio is the fraction retained. The gains were '+fix(B.headline.capped_benefit_founder_sd)+' and '+fix(B.policies_headline.P2.benefit_gain_over_P0_founder_sd)+' founder standard deviations. The score is a model quantity. It does not measure a clinical benefit.'],
 ['G labels the generation. Heterozygosity measures genetic variation. A ratio of 1 means the same variation as in the founders. The horizontal axis shows the ratio for each recorded generation. Filled dots show the selected statistic. Open diamonds mark the formula’s predictions at those generations.',
 'The funnel falls from '+C.design.founders+' to '+people[0][1]+' for two generations before returning to '+C.design.founders+' members. Ring width shows pool size. The control remains at '+C.design.founders+'. Each ring is a size marker. The study supplies no individual lines of descent for this picture.',
 'The prediction multiplies a factor of 1 − 1/(2N) for each generation, where N is the pool size in that generation. Each plotted prediction comes directly from the supplied series. No line estimates an intermediate value.',
 'The formula describes an average. The original comparison used the median and failed. The amended comparison used the mean and met its numerical criterion. The original conclusion stands. The mean is supplied only for generation '+final+' in each arm. A dash indicates an unavailable value.']
];
const instanceStyles='corg-minimum-pool-v1';
function mount(root){
 if(root.hasAttribute('data-mp-ready'))return;
 root.setAttribute('data-mp-ready','1');root.classList.add('corg-mp');
 let no=1;while(document.getElementById('corg-mp-'+no+'-panel'))no++;
 const id='corg-mp-'+no+'-';
 root.innerHTML=structure;
 const $=s=>root.querySelector(s), all=s=>[...root.querySelectorAll(s)], el=n=>$('[data-el="'+n+'"]'), action=k=>$('[data-action="'+k+'"]');
 const tabs=all('[data-tab]'),keys=all('[data-key]'),policies=all('[data-policy]');
 const scene=$('.mp-scene'),svg=$('.mp-scene svg'),pick=el('value'),explain=el('explain'),read=$('.mp-read'),note=$('.mp-note');
 const state={tab:0,at:[...defaults],arm:'',mean:false,angle:0,aligned:false};
 let current=null,drag=null,playing=0,frame=0,spin=0,observer=null,watch=null;
 const index=()=>state.at[state.tab],lastIndex=()=>rows[state.tab].length-1;
 const pressed=(b,y)=>b.setAttribute('aria-pressed',String(y));
 el('panel').id=id+'panel';pick.id=id+'steps';el('axis').htmlFor=pick.id;
 el('instructions').id=id+'instructions';scene.setAttribute('aria-describedby',el('instructions').id);
 const themeButton=action('theme');
 if(root.hasAttribute('data-appearance-control')){
  themeButton.hidden=false;
  const sync=()=>{const dark=getComputedStyle(root).colorScheme==='dark';pressed(themeButton,dark);themeButton.title=dark?'Use light appearance':'Use dark appearance'};
  themeButton.addEventListener('click',()=>{
   const next=getComputedStyle(root).colorScheme==='dark'?'light':'dark';
   if(document.documentElement.hasAttribute('data-corg-pool-preview'))document.documentElement.dataset.theme=next;
   root.dataset.theme=next;sync();
  });
  if(window.matchMedia){watch=window.matchMedia('(prefers-color-scheme: dark)');watch.addEventListener?.('change',sync)}
  sync()
 }
 function describe(){
  const tab=state.tab,i=index(),v=rows[tab][i];
  const line=(t,c='')=>'<span class="'+c+'">'+t+'</span>';
  let spoken='';
  if(tab===0){
   const r=A.by_pool_size[i],n=r.locus_loss_replicates_any_of_30,loss=fix(r.locus_loss_fraction_any),t=fix(r.T,3);
   read.innerHTML=line('<strong>N = '+r.N+'</strong>')+line('T(N) '+t+(r.fidelity_pass?' ≥ ':' < ')+fix(fc,1),'mp-a')+line('Loss '+loss+(r.locus_loss_pass?' ≤ ':' > ')+fix(limit,2),r.locus_loss_pass?'mp-a':'mp-b');
   spoken=v+' founders. Fidelity '+t+'. Loss fraction '+loss+'. '+n+' of '+runs+' runs lost a variant.';
   note.innerHTML='<b>With '+v+' founders, '+n+' of '+runs+' runs lost a variant</b> over '+A.design.generations+' generations. All five sizes met the fidelity requirement. Under the amended criteria, '+first+' was the smallest size tested that also met the loss limit for these five variants.';
  }else if(tab===1){
   const rep=R.generations.indexOf(v),arm=state.arm;
   const swaps=rep<0?'':R.median_swaps[rep],dis=rep<0?'':fix(R.median_max_per_locus_displacement[rep],2);
   read.innerHTML=line('<strong>G'+v+'</strong>')+(rep<0?line('Shared founder score '+B.founder_mean_score_median):line('Median swaps '+swaps)+line('Median peak '+dis));
   spoken='Generation '+v+'. '+names.map((n,j)=>n+' '+T[rules[j]].median[i]).join('. ')+(rep<0?'. Shared founder score.':'. Capped rule, median swaps '+swaps+', median maximum shift '+dis+'.');
   const comparison=rep<0?'All rules use the same median founder score of '+B.founder_mean_score_median+'.':
    arm?'At generation '+v+', the median for '+names[rules.indexOf(arm)].toLowerCase()+' was '+T[arm].median[i]+'. The middle half of the scores ranged from '+T[arm].q1[i]+' to '+T[arm].q3[i]+'.':
    'At generation '+v+', the median scores were '+T.P0.median[i]+' for random choice, '+T.P2.median[i]+' for genetic best and '+T.P3b.median[i]+' for the capped rule.';
   note.innerHTML='<b>The '+fix(B.design.cap_per_generation,2)+' cap kept '+retained+' of the uncapped score gain</b> over random choice at generation '+last+'. '+comparison+' The cap held in '+capChecks+' checks across runs and generations.';
  }else{
   const f=ratio('funnel',i,state.mean),c=ratio('control',i,state.mean),key=state.mean?'Mean':'Median',n=people[0][i],prior=H.funnel;
   read.innerHTML=line('<strong>G'+v+' model</strong>')+line('Funnel '+fix(F.funnel[i]),'mp-a')+line('Control '+fix(F.control[i]),'mp-b');
   const missing=f===null;
   spoken='Generation '+v+'. Funnel size '+n+'. Control size '+people[1][i]+'. '+(missing?'No observed means for this generation.':key+' for funnel '+fix(f)+', control '+fix(c)+'.')+' Predictions for funnel '+fix(F.funnel[i])+', control '+fix(F.control[i])+'.';
   note.innerHTML=(missing?'The file gives no mean for generation '+v+'. ':i===final?'':'At generation '+v+', the median was '+fix(f)+' in the funnel and '+fix(c)+' in the control. ')+
    '<b>At generation '+final+', the funnel median was '+fix(prior.final_ratio_median)+' and the mean was '+fix(prior.final_ratio_mean)+'.</b> The model predicted '+fix(F.funnel[final])+' for the funnel and '+fix(F.control[final])+' for the control. The median failed the original test. The mean met the amended criterion.';
  }
  pick.value=String(v);
  action('prev').disabled=i===0;action('next').disabled=i===lastIndex();
  scene.setAttribute('aria-valuenow',String(v));scene.setAttribute('aria-valuetext',spoken);
  all('tr[data-row]').forEach(e=>e.setAttribute('aria-current',String(Number(e.dataset.row)===i)));
  $('.mp-print').textContent=labels[tab]+' · '+el('axis').textContent+' '+v+(tab===2?' · '+(state.mean?'Mean':'Median'):'');
 }
 function setup(){
  const t=state.tab;
  const axis=t?'Generation':'Founders',v=rows[t];
  root.dataset.scene=String(t);
  tabs.forEach((b,i)=>{
    b.id=id+'tab'+i;b.setAttribute('aria-controls',id+'panel');b.setAttribute('aria-selected',String(i===t));
    b.tabIndex=i===t?0:-1;keys[i].hidden=i!==t
  });
  el('panel').setAttribute('aria-labelledby',tabs[t].id);
  el('runs').textContent='Simulation · '+(t===0?runs+' runs per size':t===1?B.design.replicates+' runs per rule':C.design.replicates+' runs per pool');
  el('axis').textContent=axis;
  scene.setAttribute('aria-label',labels[t]+' · '+axis);
  scene.setAttribute('aria-valuemin',String(v[0]));scene.setAttribute('aria-valuemax',String(v[v.length-1]));
  pick.replaceChildren(...v.map(n=>new Option(String(n),String(n))));
  el('tables').innerHTML=tables(t);
  el('text').innerHTML=guides[t].map(x=>'<p>'+x+'</p>').join('')+
   '<p>Tap a row or use the up and down keys to inspect it. Drag sideways or use the left and right keys to rotate. Align gives a straight view. Play advances one recorded step at a time.</p>';
  el('src').textContent='Source study · '+[A,B,C][t].source_study_concept_doi+'  /  Combined study · record '+DATA.header.record;
  refresh();
 }
 function refresh(){
  const t=state.tab;
  policies.forEach(b=>pressed(b,state.arm===b.dataset.policy));
  pressed(action('median'),!state.mean);pressed(action('mean'),state.mean);
  explain.innerHTML=t===0?'<span>Width shows fidelity</span><span>Loss ceiling '+fix(limit,2)+'</span>':
    t===1?'<span>Median of cohort means</span><span>Quartile range</span>':
    '<span class="mp-dot mp-a">Funnel</span><span class="mp-dot mp-b">Control ('+C.design.founders+')</span><span class="mp-ring">Prediction</span><span class="mp-stats">'+(state.mean?'Mean at G'+final:'Median')+'</span>';
  describe();render();
 }
 // Orthographic projection. X remains on the measurement scale. Camera motion
 // changes depth, foreshortening and the ordering of grouped markers only.
 function render(){
  const w=scene.clientWidth,h=scene.clientHeight,t=state.tab,vals=rows[t],active=index();
  if(!w||!h)return;
  const mobile=w<525,tiny=w<342,med=w<690,aligned=state.aligned;
  const fs=Math.min(h<213?10.5:h<245?11.5:14,tiny?11:mobile?11.7:med?12.2:13.2), hs=tiny?10.4:mobile?11:med?11.5:12.5;
  const top=h<298?39:mobile?44:49,bottom=4,dy=(h-top-bottom)/vals.length,cy=i=>top+dy*(i+.5);
  current={w,h,top,dy};
  const a=state.angle, cos=Math.cos(a),sin=Math.sin(a);
  const axes=[],grid=[],marks=[],nums=[],defs=[];
  const col=key=>'var(--mp-'+key+')';
  const N=round, ink=col('ink'),muted=col('sub'),rule=col('rule'),bg=col('bg'),blue=col('a'),amber=col('b');
  const line=(x,y,X,Y,c=rule,l=1,extra='')=>'<line x1="'+N(x)+'" y1="'+N(y)+'" x2="'+N(X)+'" y2="'+N(Y)+'" stroke="'+c+'" stroke-width="'+l+'" '+extra+'/>';
  const rect=(x,y,W,H,c,extra='')=>'<rect x="'+N(x)+'" y="'+N(y)+'" width="'+N(W)+'" height="'+N(H)+'" fill="'+c+'" '+extra+'/>';
  const ellipse=(x,y,rx,ry,attr)=>'<ellipse cx="'+N(x)+'" cy="'+N(y)+'" rx="'+N(rx)+'" ry="'+N(ry)+'" '+attr+'/>';
  const txt=(x,y,s,k=muted,anc='middle',size=hs,bold=false,attr='')=>'<text x="'+N(x)+'" y="'+N(y)+'" text-anchor="'+anc+'" font-size="'+size+'" font-weight="'+(bold?'600':'400')+'" color="'+k+'" '+attr+'>'+s+'</text>';
  const num=(i,x,y,s,c=ink,anc='middle',size=fs,extra='')=>txt(x,y+size*.333,s,c,anc,size,i===active,extra);
  const title=(x,s,c=muted,anc='middle',ys=0)=>axes.push(txt(x,top*.32+ys,s,c,anc,hs));
  const ticks=(min,max,values,left,right,priority=null,format=String)=>{
   const x=v=>left+(right-left)*(v-min)/(max-min);
   for(const tick of values){
    const key=tick===priority;
    grid.push(line(x(tick),top-2,x(tick),h-bottom, key?ink:rule,key?1.2:.8,key?'stroke-dasharray="4 3" opacity=".72"':'stroke-dasharray="2 4" opacity=".85"'));
    axes.push(txt(x(tick),top-9,format(tick),key?ink:muted,'middle',hs,key))
   }
   return x
  };
  for(let k of colors){
   const c=col(k);
   defs.push('<radialGradient id="'+id+k+'-sphere" cx=".32" cy=".23" r=".8"><stop offset="0" stop-color="#fff"/><stop offset=".26" stop-color="'+c+'" stop-opacity=".63"/><stop offset=".65" stop-color="'+c+'"/><stop offset="1" stop-color="'+c+'"/></radialGradient>');
   defs.push('<linearGradient id="'+id+k+'-sleeve" x2="0%" y2="100%"><stop offset="0" stop-color="'+c+'" stop-opacity=".64"/><stop offset=".31" stop-color="'+c+'" stop-opacity=".14"/><stop offset=".65" stop-color="'+c+'" stop-opacity=".23"/><stop offset="1" stop-color="'+c+'" stop-opacity=".63"/></linearGradient>');
  }
  const dot=(x,y,r,k,extra='')=>'<circle cx="'+N(x)+'" cy="'+N(y)+'" r="'+N(r)+'" fill="'+(aligned?col(k):'url(#'+id+k+'-sphere)')+'" stroke="'+col(k)+'" stroke-width=".55" '+extra+'/>';
  const diamond=(x,y,r,k,extra='')=>'<path d="M'+N(x)+' '+N(y-r)+'l'+N(r)+' '+N(r)+' -'+N(r)+' '+N(r)+' -'+N(r)+' -'+N(r)+'Z" fill="'+bg+'" stroke="'+col(k)+'" stroke-width="1.6" '+extra+'/>';
  const interval=(l,r,y,k,radius)=>{
    const b=Math.min(radius,(r-l)*.5);
    if(!b)return '';
    return rect(l,y-radius,r-l,radius*2,'url(#'+id+k+'-sleeve)','rx="'+N(b)+'"')+
      line(l,y-radius,l,y+radius,col(k),1.2)+line(r,y-radius,r,y+radius,col(k),1.2)
  };
  const focus=()=>rect(0,cy(active)-dy*.494,w,dy*.988,col('wash'),'rx="3"')+
    rect(0,cy(active)-dy*.32,2.2,dy*.64,blue,'rx="1"');
  const baseline=(i,x1,x2)=>grid.push(line(x1,cy(i),x2,cy(i),rule,.85,'stroke-dasharray="2 4"'));
  if(t===0){
   // The diameter of every ring is T. Thirty anonymous markers encode the
   // measured loss count. In aligned view their horizontal spacing is uniform.
   const left=tiny?39:mobile?45:med?72:86,lossWidth=tiny?47:mobile?54:med?82:101;
   const lossRight=w-(tiny?1:6),lossLeft=lossRight-lossWidth,lossX=(lossLeft+lossRight)/2;
   const tX=lossLeft-(tiny?28:mobile?32:med?43:56),right=tX-(tiny?31:mobile?36:med?49:63);
   const upper=Math.ceil(Math.max(...A.by_pool_size.map(s=>s.T))),scale=ticks(0,upper,[0,fc,10],left,right,fc,v=>v===fc?fix(v,1):v);
   title(4,mobile?'N':'Founders',muted,'start',top*.42);
   title((left+right)/2,mobile?'Fidelity':'Fidelity statistic');title(tX,'T(N)',muted,'middle',top*.42);
   title(lossX,mobile?'Loss':med?'With loss':'Runs with loss',muted,'middle',top*.42);
   A.by_pool_size.forEach((row,i)=>{
    const y=cy(i),sel=i===active,end=scale(row.T),x0=(left+end)/2,r=(end-left)/2;
    const lost=row.locus_loss_replicates_any_of_30,lf=row.locus_loss_fraction_any;
    const tilt=aligned?0:Math.asin(Math.min(.75,dy*(.273+.061*sin)/r)),ry=r*Math.sin(tilt);
    const faded=sel?1:.89;
    const rad=Math.min(6.8,dy*.093,Math.max(1.9,(right-left)*.0175),2.13*(r+ry*.34)/runs)*(sel?1.05:1);
    const group=[];
    baseline(i,left,right);
    group.push('<g data-size="'+row.N+'" data-t="'+row.T+'" data-loss="'+lf+'">');
    if(!aligned){
      group.push(ellipse(x0,y,r,ry,'fill="'+blue+'" fill-opacity=".04" stroke="'+blue+'" stroke-opacity=".18"'));
      group.push(ellipse(x0,y,r,ry*.86,'fill="'+blue+'" fill-opacity=".045"'));
    }else group.push(line(left,y,end,y,blue,1.3,'opacity=".5"'));
    group.push(line(end,y-dy*.29,end,y+dy*.29,blue,1.35,'opacity=".7"'));
    const beads=[],angles=ringAngles(r,ry,a,runs);
    for(let j=0;j<runs;j++){
     const phi=angles[j];
     const depth=Math.sin(phi)*Math.cos(tilt);
     beads.push({x:aligned?left+(end-left)*(j+.5)/runs:x0+r*Math.cos(phi),y:aligned?y:y+ry*Math.sin(phi),depth:aligned?0:depth,k:j<lost?'b':'a'});
    }
    beads.sort((u,v)=>u.depth-v.depth);
    for(const b of beads){
     const radius=aligned?Math.min(rad,(end-left)/runs*.45):rad*(.91+.14*b.depth);
     group.push(dot(b.x,b.y,radius,b.k,'data-loss-run="'+(b.k==='b'?'1':'0')+'" opacity="'+N(faded*(.88+.12*b.depth))+'"'));
    }
    marks.push(group.join('')+'</g>');
    nums.push(num(i,7,y,row.N,sel?blue:ink,'start',fs+.7),num(i,tX,y,fix(row.T,3),ink));
    const lc=row.locus_loss_pass?blue:amber;
    const barY=y+Math.min(10,dy*.15),barH=mobile?4:5;
    nums.push(num(i,lossX,y-Math.min(6,dy*.11),lost+'/'+runs,lc),rect(lossLeft,barY,lossWidth,barH,rule,'rx="2"'),
      rect(lossLeft,barY,lossWidth*lf,barH,lc,'rx="1" data-loss-bar="'+lf+'"'),line(lossLeft+limit*lossWidth,barY-3,lossLeft+limit*lossWidth,barY+barH+3,ink,1.25));
   });
  }else if(t===1){
   // Each interval belongs to a single policy and generation. No points
   // between generations are reconstructed, even during playback.
   const narrow=w<550,left=mobile?36:55,cell=med?63:77;
   const selected=rules.indexOf(state.arm),shown=selected<0?2:selected;
   const right=narrow?w-(tiny?71:89):w-cell*3-16;
   const scores=rules.map(k=>T[k]),maximum=Math.ceil(Math.max(...scores.flatMap(p=>p.q3)));
   const x=ticks(0,maximum,Array.from({length:maximum+1},(_,i)=>i),left,right);
   title(4,mobile?'G':'Gen.',muted,'start',top*.42);title((left+right)/2,'Cohort mean score');
   const pos=j=>narrow?w-4:w-cell*(2.5-j);
   const colHeads=['Random','Best','Capped'];
   for(let j=0;j<3;j++)if(!narrow||j===shown)title(pos(j),colHeads[j],col(colors[j]),narrow?'end':'middle',top*.42);
   const rMax=Math.min(mobile?4.2:5.3,dy*.104);
   for(let i=0;i<vals.length;i++){
    const y=cy(i),v=vals[i];
    baseline(i,left,right);
    nums.push(num(i,6,y,'G'+v,i===active?blue:ink,'start'));
    const shift=aligned?0:Math.sin(a+.85);
    const lanes=[1,2,0].map((j,o)=>{
     const series=scores[j],k=colors[j];
     const phase=a+o*PI*2/3;
     // The three local rows have independent origins. Rotation leaves
     // the measured score (horizontal coordinate) unchanged.
     const depth=aligned?0:Math.cos(phase),y1=y+(o-1)*dy*.28+(aligned?0:Math.sin(phase)*dy*.064);
     return {j,k,depth,y1,median:series.median[i],lo:series.q1[i],hi:series.q3[i]};
    });
    // A recessed plane at each recorded row, with the three policies at different depths.
    if(!aligned){
     const top=y-dy*.394,bot=y+dy*.394,bend=shift*dy*.124;
     marks.push('<path d="M'+left+' '+top+'H'+(right-bend)+'L'+right+' '+bot+'H'+(left+bend)+'Z" fill="'+blue+'" fill-opacity=".022"/>')
    }
    for(const l of lanes.sort((a,b)=>a.depth-b.depth)){
     const on=selected<0||selected===l.j,k=l.k;
     const r=rMax*(aligned?1:1+l.depth*.17)*(i===active?1.07:.94);
     const X=x(l.median),Y=l.y1;
     let shape='<g data-generation="'+v+'" data-rule="'+rules[l.j]+'" data-score="'+l.median+'" data-q1="'+l.lo+'" data-q3="'+l.hi+'" opacity="'+(on?1:.36)+'">';
     shape+=line(left,Y,X,Y,col(k),Math.max(1,r*.57),'opacity=".25"');
     shape+=interval(x(l.lo),x(l.hi),Y,k,r*.91);
     shape+=dot(X,Y,r,k,'data-median="'+l.median+'"');
     marks.push(shape+'</g>');
     if(!narrow||shown===l.j)nums.push(num(i,pos(l.j),y,String(l.median),col(k),narrow?'end':'middle',fs,'opacity="'+(on?1:.68)+'"'));
    }
   }
  }else{
   const tight=w<525,left=tiny?102:mobile?119:med?160:195;
   const countW=tiny?46:mobile?52:med?60:74;
   const right=w-countW*2-(tiny?8:mobile?11:17);
   const means=state.mean;
   const main=ticks(.8,1.04,tight?[.8,.9,1]:[.8,.85,.9,.95,1],left,right,1,v=>fix(v,tight?1:2));
   const center=tiny?49:mobile?56:med?76:101,ringRadius=center-(tiny?32:mobile?34:med?44:51);
   title(3,mobile?'G':'Gen.',muted,'start',top*.42);
   title(center+(mobile?8:13),mobile?'Size':'Funnel size',muted,'middle',top*.42);
   title((left+right)/2,tight?'Diversity ratio':'Heterozygosity relative to founders');
   const xNum=j=>w-(1.5-j)*countW-(tiny?1:3);
   for(let j=0;j<2;j++)title(xNum(j),j?'Control':'Funnel',j?amber:blue,'middle',top*.42);
   for(let i=0;i<vals.length;i++){
    const y=cy(i),n=people[0][i],f=n/C.design.founders,rx=ringRadius*f,ry=Math.min(dy*.37,ringRadius*.29)*Math.sqrt(f);
    baseline(i,left,right);
    nums.push(num(i,6,y,'G'+vals[i],i===active?blue:ink,'start'));
    // Orthographic plan of the funnel. Ring width encodes the measured pool
    // schedule, with open space at the two contracted generations.
    const gW=aligned?0:Math.sin(a+.3),height=(aligned?.36:.6+.15*gW)*ry;
    let ring='<g data-generation="'+vals[i]+'" data-funnel-size="'+n+'" data-control-size="'+people[1][i]+'">';
    if(!aligned){
     ring+=ellipse(center,y+1,rx,height,'fill="url(#'+id+'a-sleeve)" stroke="'+blue+'" stroke-opacity=".6" stroke-width=".8"');
     const u=a*.92;
     ring+=ellipse(center+rx*.66*Math.cos(u),y+height*.66*Math.sin(u),rx*.23,Math.max(.35,height*.32),'fill="'+bg+'" fill-opacity=".55"')
    }else ring+=rect(center-rx,y-2,rx*2,4,blue,'rx="1" opacity=".65"');
    marks.push(ring+'</g>');
    // Numeric pool sizes remain in the scene at all widths.
    const nts=h<213?10.5:med?hs:fs-1;
    nums.push(num(i,center+ringRadius+(mobile?4:7),y,n,blue,'start',nts));
    for(let j=0;j<2;j++){
     const k=['funnel','control'][j],c=j?'b':'a',d=j?1:-1,expected=F[k][i],obs=ratio(k,i,means);
     const yy=y+d*dy*(aligned?.203:.196+.037*Math.sin(a+.53));
     const rad=Math.min(dy*.14,mobile?4.2:5.1),p=main(expected);
     const width=h<213?10.5:tiny?10.6:mobile?11.35:fs;
     marks.push('<g data-arm="'+k+'" data-generation="'+i+'" data-prediction="'+expected+'"'+(obs===null?'':' data-observed="'+obs+'"')+'>');
     marks.push(diamond(p,yy,rad*1.07,c,'data-forecast="'+expected+'"'));
     if(obs!==null){
      const x=main(obs),near=Math.abs(p-x)<rad*2.1;
      // With close values, lift the prediction outline and keep both x values true.
      if(near){
       marks.pop();
       const a1=yy+d*dy*.093,a2=yy-d*dy*.093;
       marks.push(diamond(p,a1,rad*.71,c,'data-forecast="'+expected+'"'),dot(x,a2,rad*.67,c,'data-ratio="'+obs+'"'));
      }else{
       marks.push(dot(x,yy,rad*(aligned?1:1+d*.12*cos),c,'data-ratio="'+obs+'"'))
      }
     }
     marks.push('</g>');
     nums.push(num(i,xNum(j),y,obs===null?'—':fix(obs),obs===null?muted:col(c),'middle',width))
    }
   }
  }
  svg.setAttribute('viewBox','0 0 '+w+' '+h);
  svg.innerHTML='<defs>'+defs.join('')+'</defs>'+focus()+grid.join('')+marks.join('')+axes.join('')+nums.join('');
  action('align').textContent=aligned?'3D view':'Align';
  action('align').title=aligned?'Return to the three-dimensional view':'View the values face on';
  pressed(action('align'),aligned);
 }
 function pause(){
  clearInterval(playing);playing=0;action('play').textContent='Play';pressed(action('play'),false)
 }
 function endTurn(){if(spin)cancelAnimationFrame(spin);spin=0}
 function choose(i,manual=true){
  if(manual)pause();
  state.at[state.tab]=clip(i,0,lastIndex());describe();render()
 }
 function turn(amount,ease=false){
  endTurn();
  state.aligned=false;
  const from=state.angle;
  if(!ease||window.matchMedia?.('(prefers-reduced-motion: reduce)').matches){
   state.angle=from+amount;render();return;
  }
  const began=performance.now();
  const redraw=time=>{
   if(!root.isConnected)return;
   const f=clip((time-began)/310,0,1);
   state.angle=from+amount*f;render();
   spin=f<1?requestAnimationFrame(redraw):0
  };
  spin=requestAnimationFrame(redraw);
 }
 function goTab(i){
  pause();endTurn();drag=null;state.tab=i;
  $('.mp-guide').open=false;
  setup()
 }
 tabs.forEach((tab,i)=>{
  tab.addEventListener('click',()=>goTab(i));
  tab.addEventListener('keydown',e=>{
   const j={ArrowLeft:(i+2)%3,ArrowRight:(i+1)%3,Home:0,End:2}[e.key];
   if(j!==undefined){e.preventDefault();goTab(j);tabs[j].focus()}
  })
 });
 policies.forEach(b=>b.addEventListener('click',()=>{
  state.arm=b.dataset.policy===state.arm?'':b.dataset.policy;refresh();
 }));
 pick.addEventListener('change',()=>{const i=rows[state.tab].indexOf(Number(pick.value));if(i>=0)choose(i)});
 action('prev').onclick=()=>choose(index()-1);action('next').onclick=()=>choose(index()+1);
 action('median').onclick=()=>{pause();state.mean=false;refresh()};
 action('mean').onclick=()=>{pause();state.mean=true;state.at[2]=final;refresh()};
 action('rotate').onclick=()=>turn(PI/3,true);
 action('align').onclick=()=>{endTurn();state.aligned=!state.aligned;render()};
 action('play').onclick=()=>{
  if(playing)return pause();
  if(index()===lastIndex())choose(0);
  action('play').textContent='Pause';pressed(action('play'),true);
  playing=setInterval(()=>{
   if(!root.isConnected||document.hidden){pause();return}
   choose(index()+1,false);
   if(index()===lastIndex())pause()
  },1250)
 };
 action('reset').onclick=()=>{
  pause();endTurn();drag=null;
  state.angle=0;state.aligned=false;state.at[state.tab]=defaults[state.tab];
  if(state.tab===1)state.arm='';
  if(state.tab===2)state.mean=false;
  refresh()
 };
 scene.addEventListener('keydown',e=>{
  switch(e.key){
   case 'ArrowDown':case 'PageDown':choose(index()+1);break;
   case 'ArrowUp':case 'PageUp':choose(index()-1);break;
   case 'Home':choose(0);break;case 'End':choose(lastIndex());break;
   case 'ArrowLeft':turn(-PI/10);break;case 'ArrowRight':turn(PI/10);break;
   case ' ':action('play').click();break;
   default:return
  }
  e.preventDefault()
 });
 scene.addEventListener('pointerdown',e=>{
  if(e.button!==0||!e.isPrimary||!current)return;
  endTurn();drag={id:e.pointerId,x:e.clientX,y:e.clientY,angle:state.angle,moved:false};
  scene.setPointerCapture?.(e.pointerId)
 });
 scene.addEventListener('pointermove',e=>{
  if(!drag||e.pointerId!==drag.id)return;
  const dx=e.clientX-drag.x;
  if(Math.abs(dx)>5)drag.moved=true;
  if(drag.moved){state.aligned=false;state.angle=drag.angle+dx*2*PI/Math.max(220,current.w*.8);render()}
 });
 scene.addEventListener('pointerup',e=>{
  if(!drag||e.pointerId!==drag.id)return;
  if(!drag.moved&&Math.hypot(e.clientX-drag.x,e.clientY-drag.y)<8){
   const r=scene.getBoundingClientRect(),i=Math.floor(((e.clientY-r.top)*current.h/r.height-current.top)/current.dy);
   if(i>=0&&i<=lastIndex())choose(i)
  }
  drag=null
 });
 for(const k of ['pointercancel','lostpointercapture'])scene.addEventListener(k,e=>{if(drag?.id===e.pointerId)drag=null});
 const resize=()=>{
  cancelAnimationFrame(frame);
  frame=requestAnimationFrame(()=>{
   if(!root.isConnected){pause();endTurn();observer?.disconnect();return}
   if(!current||scene.clientWidth!==current.w||scene.clientHeight!==current.h)render()
  })
 };
 setup();
 if(window.ResizeObserver){observer=new ResizeObserver(resize);observer.observe(scene)}
 else window.addEventListener('resize',resize);
 window.addEventListener('beforeprint',()=>{pause();endTurn();render()});
 window.addEventListener('afterprint',resize)
}
function start(){
 const roots=document.querySelectorAll('section.minimumpool,section.minimum-pool');
 if(!roots.length)return;
 if(!document.getElementById(instanceStyles)){
  const tag=document.createElement('style');
  tag.id=instanceStyles;tag.textContent=css;document.head.appendChild(tag)
 }
 roots.forEach(mount);
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start,{once:true});
else start();
})();
