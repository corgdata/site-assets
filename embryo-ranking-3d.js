/*
 * CORG Research | Embryo ranking
 * Place <corg-embryo-ranking></corg-embryo-ranking> where the figure should appear,
 * and include this file as a classic script. The "standalone" attribute adds the
 * page masthead. Set appearance="light" or "dark" to override the page theme.
 *
 * The object below is a verbatim copy of embryo-ranking-data.json. No other
 * inputs, imports, network requests, random sampling or fitted curves are used.
 */
(() => {
  'use strict';
  const tag = 'corg-embryo-ranking';
  if (customElements.get(tag)) return;
  const study = {
 "header": {
  "study": "Embryo ranking moved gene frequencies beyond random drift once one family in four used it",
  "record": 25343387,
  "concept_doi": "10.5281/zenodo.25093700",
  "current_version_doi": "10.5281/zenodo.25343387",
  "note_on_ids": "The current version record is 25343387 and its version DOI is 10.5281/zenodo.25343387. The concept DOI, unchanged across versions, is 10.5281/zenodo.25093700. Version 1 was first deposited on December 11, 2026 and the corrected version 2 on December 17, 2026.",
  "what_this_file_is": "The numbers behind the two figures and the full result table of the paper above, taken from the study's own run result and comparison result files. Every number here traces to a file named in data-notes.md.",
  "fields": "design: the cohort, panel, rankings, and levels of use that were run. control: the random choice control and the two limits derived from it. by_ranking_and_uptake: for each ranking at each level of use, the median displacement against the paired control with its quartiles, the allele loss count and the loss fraction by locus, the median trait mean shift with its quartiles, and the median expected heterozygosity retention, which the paper reports for description only. headline: the first level of use at which each ranking moved outside the drift envelope, and the trait shifts at full use."
 },
 "design": {
  "families": 200,
  "candidates_per_family": 4,
  "founders_per_replicate": 400,
  "generations": 20,
  "replicates_per_ranking_and_uptake": 30,
  "master_seed": 20261209,
  "panel_loci": [
   "rs1805005",
   "rs1805006",
   "rs1805007",
   "rs1805008",
   "rs1805009"
  ],
  "panel_weights": [
   1,
   2,
   2,
   2,
   2
  ],
  "panel_source_frequencies": [
   0.117413,
   0.009804,
   0.074081,
   0.077184,
   0.018239
  ],
  "panel_source": "Genome Aggregation Database (gnomAD) v4 genomes, non-Finnish European subgroup, as stated in the manuscript",
  "trait": "Synthetic weighted score: for each person, the sum over the five loci of the number of copies of the counted allele multiplied by that locus weight. It is not a named clinical trait.",
  "uptake_values": [
   0,
   0.02,
   0.05,
   0.1,
   0.25,
   0.5,
   1.0
  ],
  "uptake_definition": "The share of families in a generation that take the ranking branch; the rest take the random branch. The assignment was drawn again in each generation, so the number of families on the ranking branch varied around the share.",
  "rankings": {
   "genetic_best": {
    "label": "Highest genetic score",
    "correlation_with_genetic_score": 1.0
   },
   "pgs_height": {
    "label": "Height-like ranking",
    "correlation_with_genetic_score": 0.5,
    "basis": "24.8 percent of phenotypic variance explained, from the published report cited in the manuscript for height"
   },
   "pgs_cognitive": {
    "label": "Cognitive-like ranking",
    "correlation_with_genetic_score": 0.21,
    "basis": "4.3 percent of variance explained, from the published report cited in the manuscript for cognitive ability"
   },
   "control": {
    "label": "Random choice",
    "correlation_with_genetic_score": 0,
    "note": "Random choice is the control branch. At uptake 0 every ranking coincides with the control by construction."
   }
  },
  "realized_correlations_at_full_uptake": {
   "pgs_height": {
    "median": 0.5013,
    "range": [
     0.435,
     0.571
    ],
    "records_defined": 599,
    "records_total": 600,
    "target": 0.5
   },
   "pgs_cognitive": {
    "median": 0.2093,
    "range": [
     0.117,
     0.294
    ],
    "records_defined": 600,
    "records_total": 600,
    "target": 0.21
   },
   "note": "Pooled over 30 replicates by 20 generations at full uptake, from the per generation lists in sweep_results.json, as computed in the study record named in data-notes.md. One height-like record could not be computed because all candidate scores in that generation were equal."
  }
 },
 "control": {
  "label": "Random choice",
  "locus_lost_replicates_of_30": 27,
  "locus_lost_fraction": 0.9,
  "allele_loss_threshold_count": 29,
  "displacement_distribution": "Largest absolute per locus difference between final frequencies, over every ordered pair of two distinct control replicates",
  "ordered_pairs": 870,
  "drift_envelope_95th_percentile": 0.265,
  "median_he_retention": 0.9278149430349333,
  "per_locus_loss_fraction": {
   "rs1805005": 0.0,
   "rs1805006": 0.6666666666666666,
   "rs1805007": 0.06666666666666667,
   "rs1805008": 0.03333333333333333,
   "rs1805009": 0.6333333333333333
  }
 },
 "by_ranking_and_uptake": {
  "genetic_best": {
   "label": "Highest genetic score",
   "correlation_with_genetic_score": 1.0,
   "by_uptake": [
    {
     "uptake": 0.0,
     "displacement_median": 0.0,
     "displacement_q1": 0.0,
     "displacement_q3": 0.0,
     "displacement_status": "Inside",
     "loss_count_of_30": 27,
     "loss_fraction_any_locus": 0.9,
     "per_locus_loss_fraction": {
      "rs1805005": 0.0,
      "rs1805006": 0.6666666666666666,
      "rs1805007": 0.06666666666666667,
      "rs1805008": 0.03333333333333333,
      "rs1805009": 0.6333333333333333
     },
     "allele_loss_status": "Inside",
     "diversity_status": "Inside",
     "trait_mean_shift_median_founder_sd": 0.0,
     "trait_mean_shift_q1_founder_sd": 0.0,
     "trait_mean_shift_q3_founder_sd": 0.0,
     "median_he_retention_descriptive_only": 0.9278149430349333
    },
    {
     "uptake": 0.02,
     "displacement_median": 0.0475,
     "displacement_q1": 0.0325,
     "displacement_q3": 0.07,
     "displacement_status": "Inside",
     "loss_count_of_30": 27,
     "loss_fraction_any_locus": 0.9,
     "per_locus_loss_fraction": {
      "rs1805005": 0.0,
      "rs1805006": 0.6666666666666666,
      "rs1805007": 0.06666666666666667,
      "rs1805008": 0.03333333333333333,
      "rs1805009": 0.5666666666666667
     },
     "allele_loss_status": "Inside",
     "diversity_status": "Inside",
     "trait_mean_shift_median_founder_sd": 0.2152426172648101,
     "trait_mean_shift_q1_founder_sd": 0.10893835820372427,
     "trait_mean_shift_q3_founder_sd": 0.29171065452225187,
     "median_he_retention_descriptive_only": 1.2920786909991153
    },
    {
     "uptake": 0.05,
     "displacement_median": 0.10625000000000001,
     "displacement_q1": 0.07562500000000001,
     "displacement_q3": 0.13874999999999998,
     "displacement_status": "Inside",
     "loss_count_of_30": 23,
     "loss_fraction_any_locus": 0.7666666666666667,
     "per_locus_loss_fraction": {
      "rs1805005": 0.0,
      "rs1805006": 0.5666666666666667,
      "rs1805007": 0.06666666666666667,
      "rs1805008": 0.03333333333333333,
      "rs1805009": 0.43333333333333335
     },
     "allele_loss_status": "Inside",
     "diversity_status": "Inside",
     "trait_mean_shift_median_founder_sd": 0.5578827717146662,
     "trait_mean_shift_q1_founder_sd": 0.37950996054224,
     "trait_mean_shift_q3_founder_sd": 0.7295010149038654,
     "median_he_retention_descriptive_only": 1.5193395722818845
    },
    {
     "uptake": 0.1,
     "displacement_median": 0.21125,
     "displacement_q1": 0.17062499999999997,
     "displacement_q3": 0.254375,
     "displacement_status": "Inside",
     "loss_count_of_30": 19,
     "loss_fraction_any_locus": 0.6333333333333333,
     "per_locus_loss_fraction": {
      "rs1805005": 0.0,
      "rs1805006": 0.5,
      "rs1805007": 0.0,
      "rs1805008": 0.0,
      "rs1805009": 0.3333333333333333
     },
     "allele_loss_status": "Inside",
     "diversity_status": "Inside",
     "trait_mean_shift_median_founder_sd": 1.226166283505572,
     "trait_mean_shift_q1_founder_sd": 1.0670252841623147,
     "trait_mean_shift_q3_founder_sd": 1.3928113544290504,
     "median_he_retention_descriptive_only": 2.0720551693761795
    },
    {
     "uptake": 0.25,
     "displacement_median": 0.52875,
     "displacement_q1": 0.434375,
     "displacement_q3": 0.6600000000000001,
     "displacement_status": "Outside",
     "loss_count_of_30": 15,
     "loss_fraction_any_locus": 0.5,
     "per_locus_loss_fraction": {
      "rs1805005": 0.0,
      "rs1805006": 0.4,
      "rs1805007": 0.0,
      "rs1805008": 0.0,
      "rs1805009": 0.2
     },
     "allele_loss_status": "Inside",
     "diversity_status": "Outside",
     "trait_mean_shift_median_founder_sd": 3.462749739099604,
     "trait_mean_shift_q1_founder_sd": 3.1025594910123084,
     "trait_mean_shift_q3_founder_sd": 3.8034333314653725,
     "median_he_retention_descriptive_only": 2.7238761103938627
    },
    {
     "uptake": 0.5,
     "displacement_median": 0.89,
     "displacement_q1": 0.8300000000000001,
     "displacement_q3": 0.925,
     "displacement_status": "Outside",
     "loss_count_of_30": 23,
     "loss_fraction_any_locus": 0.7666666666666667,
     "per_locus_loss_fraction": {
      "rs1805005": 0.03333333333333333,
      "rs1805006": 0.5333333333333333,
      "rs1805007": 0.0,
      "rs1805008": 0.0,
      "rs1805009": 0.36666666666666664
     },
     "allele_loss_status": "Inside",
     "diversity_status": "Outside",
     "trait_mean_shift_median_founder_sd": 5.686186155918792,
     "trait_mean_shift_q1_founder_sd": 5.087751497970912,
     "trait_mean_shift_q3_founder_sd": 6.27405530855712,
     "median_he_retention_descriptive_only": 1.4207155366149817
    },
    {
     "uptake": 1.0,
     "displacement_median": 0.94,
     "displacement_q1": 0.905625,
     "displacement_q3": 0.988125,
     "displacement_status": "Outside",
     "loss_count_of_30": 30,
     "loss_fraction_any_locus": 1.0,
     "per_locus_loss_fraction": {
      "rs1805005": 0.7,
      "rs1805006": 0.7333333333333333,
      "rs1805007": 0.03333333333333333,
      "rs1805008": 0.03333333333333333,
      "rs1805009": 0.5
     },
     "allele_loss_status": "Outside",
     "diversity_status": "Outside",
     "trait_mean_shift_median_founder_sd": 6.02881210545496,
     "trait_mean_shift_q1_founder_sd": 5.602296321533417,
     "trait_mean_shift_q3_founder_sd": 6.847283361354233,
     "median_he_retention_descriptive_only": 0.0
    }
   ]
  },
  "pgs_height": {
   "label": "Height-like ranking",
   "correlation_with_genetic_score": 0.5,
   "by_uptake": [
    {
     "uptake": 0.0,
     "displacement_median": 0.0,
     "displacement_q1": 0.0,
     "displacement_q3": 0.0,
     "displacement_status": "Inside",
     "loss_count_of_30": 27,
     "loss_fraction_any_locus": 0.9,
     "per_locus_loss_fraction": {
      "rs1805005": 0.0,
      "rs1805006": 0.6666666666666666,
      "rs1805007": 0.06666666666666667,
      "rs1805008": 0.03333333333333333,
      "rs1805009": 0.6333333333333333
     },
     "allele_loss_status": "Inside",
     "diversity_status": "Inside",
     "trait_mean_shift_median_founder_sd": 0.0,
     "trait_mean_shift_q1_founder_sd": 0.0,
     "trait_mean_shift_q3_founder_sd": 0.0,
     "median_he_retention_descriptive_only": 0.9278149430349333
    },
    {
     "uptake": 0.02,
     "displacement_median": 0.027500000000000004,
     "displacement_q1": 0.015000000000000003,
     "displacement_q3": 0.048749999999999995,
     "displacement_status": "Inside",
     "loss_count_of_30": 26,
     "loss_fraction_any_locus": 0.8666666666666667,
     "per_locus_loss_fraction": {
      "rs1805005": 0.0,
      "rs1805006": 0.6666666666666666,
      "rs1805007": 0.06666666666666667,
      "rs1805008": 0.03333333333333333,
      "rs1805009": 0.5333333333333333
     },
     "allele_loss_status": "Inside",
     "diversity_status": "Inside",
     "trait_mean_shift_median_founder_sd": 0.08885503172360673,
     "trait_mean_shift_q1_founder_sd": 0.016812138292680672,
     "trait_mean_shift_q3_founder_sd": 0.19398994070160594,
     "median_he_retention_descriptive_only": 1.1123341127629949
    },
    {
     "uptake": 0.05,
     "displacement_median": 0.06250000000000001,
     "displacement_q1": 0.044999999999999984,
     "displacement_q3": 0.08000000000000002,
     "displacement_status": "Inside",
     "loss_count_of_30": 22,
     "loss_fraction_any_locus": 0.7333333333333333,
     "per_locus_loss_fraction": {
      "rs1805005": 0.0,
      "rs1805006": 0.5666666666666667,
      "rs1805007": 0.06666666666666667,
      "rs1805008": 0.06666666666666667,
      "rs1805009": 0.36666666666666664
     },
     "allele_loss_status": "Inside",
     "diversity_status": "Inside",
     "trait_mean_shift_median_founder_sd": 0.24295195235029587,
     "trait_mean_shift_q1_founder_sd": 0.12120506200619921,
     "trait_mean_shift_q3_founder_sd": 0.3707840088321758,
     "median_he_retention_descriptive_only": 1.2197150507476846
    },
    {
     "uptake": 0.1,
     "displacement_median": 0.10249999999999998,
     "displacement_q1": 0.07749999999999999,
     "displacement_q3": 0.16000000000000003,
     "displacement_status": "Inside",
     "loss_count_of_30": 21,
     "loss_fraction_any_locus": 0.7,
     "per_locus_loss_fraction": {
      "rs1805005": 0.0,
      "rs1805006": 0.6,
      "rs1805007": 0.03333333333333333,
      "rs1805008": 0.03333333333333333,
      "rs1805009": 0.3333333333333333
     },
     "allele_loss_status": "Inside",
     "diversity_status": "Inside",
     "trait_mean_shift_median_founder_sd": 0.4871879024619401,
     "trait_mean_shift_q1_founder_sd": 0.2992138560936377,
     "trait_mean_shift_q3_founder_sd": 0.7871215465147408,
     "median_he_retention_descriptive_only": 1.416351513940735
    },
    {
     "uptake": 0.25,
     "displacement_median": 0.275,
     "displacement_q1": 0.2575,
     "displacement_q3": 0.309375,
     "displacement_status": "Outside",
     "loss_count_of_30": 20,
     "loss_fraction_any_locus": 0.6666666666666666,
     "per_locus_loss_fraction": {
      "rs1805005": 0.0,
      "rs1805006": 0.5,
      "rs1805007": 0.0,
      "rs1805008": 0.0,
      "rs1805009": 0.26666666666666666
     },
     "allele_loss_status": "Inside",
     "diversity_status": "Outside",
     "trait_mean_shift_median_founder_sd": 1.6358332399279574,
     "trait_mean_shift_q1_founder_sd": 1.5475079019645337,
     "trait_mean_shift_q3_founder_sd": 1.7837488737726863,
     "median_he_retention_descriptive_only": 2.3316064951252984
    },
    {
     "uptake": 0.5,
     "displacement_median": 0.5237499999999999,
     "displacement_q1": 0.4,
     "displacement_q3": 0.609375,
     "displacement_status": "Outside",
     "loss_count_of_30": 13,
     "loss_fraction_any_locus": 0.43333333333333335,
     "per_locus_loss_fraction": {
      "rs1805005": 0.0,
      "rs1805006": 0.3333333333333333,
      "rs1805007": 0.0,
      "rs1805008": 0.0,
      "rs1805009": 0.1
     },
     "allele_loss_status": "Inside",
     "diversity_status": "Outside",
     "trait_mean_shift_median_founder_sd": 3.5697529149910605,
     "trait_mean_shift_q1_founder_sd": 3.1975680527222847,
     "trait_mean_shift_q3_founder_sd": 4.078805332804285,
     "median_he_retention_descriptive_only": 3.0467378072948312
    },
    {
     "uptake": 1.0,
     "displacement_median": 0.91125,
     "displacement_q1": 0.8656250000000001,
     "displacement_q3": 0.9381250000000001,
     "displacement_status": "Outside",
     "loss_count_of_30": 23,
     "loss_fraction_any_locus": 0.7666666666666667,
     "per_locus_loss_fraction": {
      "rs1805005": 0.2,
      "rs1805006": 0.6333333333333333,
      "rs1805007": 0.0,
      "rs1805008": 0.0,
      "rs1805009": 0.3
     },
     "allele_loss_status": "Inside",
     "diversity_status": "Outside",
     "trait_mean_shift_median_founder_sd": 5.913751616830311,
     "trait_mean_shift_q1_founder_sd": 5.397200845278759,
     "trait_mean_shift_q3_founder_sd": 6.488829419029548,
     "median_he_retention_descriptive_only": 0.8903342127595608
    }
   ]
  },
  "pgs_cognitive": {
   "label": "Cognitive-like ranking",
   "correlation_with_genetic_score": 0.21,
   "by_uptake": [
    {
     "uptake": 0.0,
     "displacement_median": 0.0,
     "displacement_q1": 0.0,
     "displacement_q3": 0.0,
     "displacement_status": "Inside",
     "loss_count_of_30": 27,
     "loss_fraction_any_locus": 0.9,
     "per_locus_loss_fraction": {
      "rs1805005": 0.0,
      "rs1805006": 0.6666666666666666,
      "rs1805007": 0.06666666666666667,
      "rs1805008": 0.03333333333333333,
      "rs1805009": 0.6333333333333333
     },
     "allele_loss_status": "Inside",
     "diversity_status": "Inside",
     "trait_mean_shift_median_founder_sd": 0.0,
     "trait_mean_shift_q1_founder_sd": 0.0,
     "trait_mean_shift_q3_founder_sd": 0.0,
     "median_he_retention_descriptive_only": 0.9278149430349333
    },
    {
     "uptake": 0.02,
     "displacement_median": 0.029999999999999995,
     "displacement_q1": 0.020000000000000004,
     "displacement_q3": 0.049999999999999996,
     "displacement_status": "Inside",
     "loss_count_of_30": 25,
     "loss_fraction_any_locus": 0.8333333333333334,
     "per_locus_loss_fraction": {
      "rs1805005": 0.0,
      "rs1805006": 0.6333333333333333,
      "rs1805007": 0.06666666666666667,
      "rs1805008": 0.03333333333333333,
      "rs1805009": 0.5
     },
     "allele_loss_status": "Inside",
     "diversity_status": "Inside",
     "trait_mean_shift_median_founder_sd": 0.047619384462485356,
     "trait_mean_shift_q1_founder_sd": -0.0030092162967656445,
     "trait_mean_shift_q3_founder_sd": 0.14294619648408757,
     "median_he_retention_descriptive_only": 1.0940124528944568
    },
    {
     "uptake": 0.05,
     "displacement_median": 0.045,
     "displacement_q1": 0.030625,
     "displacement_q3": 0.063125,
     "displacement_status": "Inside",
     "loss_count_of_30": 24,
     "loss_fraction_any_locus": 0.8,
     "per_locus_loss_fraction": {
      "rs1805005": 0.03333333333333333,
      "rs1805006": 0.6,
      "rs1805007": 0.06666666666666667,
      "rs1805008": 0.03333333333333333,
      "rs1805009": 0.4
     },
     "allele_loss_status": "Inside",
     "diversity_status": "Inside",
     "trait_mean_shift_median_founder_sd": 0.0928334622531517,
     "trait_mean_shift_q1_founder_sd": 0.02961723913039913,
     "trait_mean_shift_q3_founder_sd": 0.1823650103960373,
     "median_he_retention_descriptive_only": 1.025679165489089
    },
    {
     "uptake": 0.1,
     "displacement_median": 0.06875,
     "displacement_q1": 0.050625,
     "displacement_q3": 0.095,
     "displacement_status": "Inside",
     "loss_count_of_30": 25,
     "loss_fraction_any_locus": 0.8333333333333334,
     "per_locus_loss_fraction": {
      "rs1805005": 0.06666666666666667,
      "rs1805006": 0.6333333333333333,
      "rs1805007": 0.1,
      "rs1805008": 0.1,
      "rs1805009": 0.43333333333333335
     },
     "allele_loss_status": "Inside",
     "diversity_status": "Inside",
     "trait_mean_shift_median_founder_sd": 0.2770370384394196,
     "trait_mean_shift_q1_founder_sd": 0.03496591890028616,
     "trait_mean_shift_q3_founder_sd": 0.3990368607906528,
     "median_he_retention_descriptive_only": 1.250665280783447
    },
    {
     "uptake": 0.25,
     "displacement_median": 0.13,
     "displacement_q1": 0.10062499999999998,
     "displacement_q3": 0.1775,
     "displacement_status": "Inside",
     "loss_count_of_30": 24,
     "loss_fraction_any_locus": 0.8,
     "per_locus_loss_fraction": {
      "rs1805005": 0.0,
      "rs1805006": 0.6,
      "rs1805007": 0.03333333333333333,
      "rs1805008": 0.0,
      "rs1805009": 0.43333333333333335
     },
     "allele_loss_status": "Inside",
     "diversity_status": "Inside",
     "trait_mean_shift_median_founder_sd": 0.6423140811175372,
     "trait_mean_shift_q1_founder_sd": 0.38046851649341623,
     "trait_mean_shift_q3_founder_sd": 1.1222323066326543,
     "median_he_retention_descriptive_only": 1.722882363391793
    },
    {
     "uptake": 0.5,
     "displacement_median": 0.2225,
     "displacement_q1": 0.181875,
     "displacement_q3": 0.304375,
     "displacement_status": "Inside",
     "loss_count_of_30": 23,
     "loss_fraction_any_locus": 0.7666666666666667,
     "per_locus_loss_fraction": {
      "rs1805005": 0.0,
      "rs1805006": 0.6,
      "rs1805007": 0.0,
      "rs1805008": 0.0,
      "rs1805009": 0.3333333333333333
     },
     "allele_loss_status": "Inside",
     "diversity_status": "Inside",
     "trait_mean_shift_median_founder_sd": 1.4554462615461918,
     "trait_mean_shift_q1_founder_sd": 0.9597976975591026,
     "trait_mean_shift_q3_founder_sd": 1.7856853958877648,
     "median_he_retention_descriptive_only": 2.152164468346534
    },
    {
     "uptake": 1.0,
     "displacement_median": 0.455,
     "displacement_q1": 0.359375,
     "displacement_q3": 0.574375,
     "displacement_status": "Outside",
     "loss_count_of_30": 16,
     "loss_fraction_any_locus": 0.5333333333333333,
     "per_locus_loss_fraction": {
      "rs1805005": 0.0,
      "rs1805006": 0.4,
      "rs1805007": 0.0,
      "rs1805008": 0.0,
      "rs1805009": 0.16666666666666666
     },
     "allele_loss_status": "Inside",
     "diversity_status": "Outside",
     "trait_mean_shift_median_founder_sd": 2.954971330992121,
     "trait_mean_shift_q1_founder_sd": 2.279024898226593,
     "trait_mean_shift_q3_founder_sd": 3.2001804030565686,
     "median_he_retention_descriptive_only": 2.6952560599315896
    }
   ]
  }
 },
 "headline": {
  "drift_envelope_95th_percentile": 0.265,
  "allele_loss_threshold_count": 29,
  "first_uptake_outside_drift_envelope": {
   "genetic_best": 0.25,
   "pgs_height": 0.25,
   "pgs_cognitive": 1.0
  },
  "allele_loss_outside_only": {
   "ranking": "genetic_best",
   "uptake": 1.0,
   "loss_count": 30,
   "threshold_count": 29
  },
  "trait_mean_shift_median_at_full_uptake_founder_sd": {
   "genetic_best": 6.0288,
   "pgs_height": 5.9138,
   "pgs_cognitive": 2.955
  },
  "trait_mean_shift_median_at_uptake_0_10_founder_sd": {
   "genetic_best": 1.2262,
   "pgs_height": 0.4872,
   "pgs_cognitive": 0.277
  },
  "trait_mean_shift_median_at_uptake_0_25_founder_sd": {
   "genetic_best": 3.4627,
   "pgs_height": 1.6358,
   "pgs_cognitive": 0.6423
  },
  "reading": "Displacement stayed inside the drift envelope through uptake 0.10 for the highest genetic score ranking (median 0.211250) and the height-like ranking (0.102500), and moved outside from uptake 0.25 (0.528750 and 0.275000). The cognitive-like ranking stayed inside through uptake 0.50 (0.222500) and moved outside only at full uptake (0.455000). Allele loss was outside its limit only for the highest genetic score ranking at full uptake, in all 30 replicates against a threshold of 29."
 }
};

  const { design, control, headline, by_ranking_and_uptake: results } = study;
  const ids = Object.keys(results);
  const levels = design.uptake_values;
  const runs = design.replicates_per_ranking_and_uptake;
  const drift = control.drift_envelope_95th_percentile;
  const lossLimit = control.allele_loss_threshold_count;
  const rows = ids.map(id => levels.map(u => results[id].by_uptake.find(row => row.uptake === u)));
  const labels = ids.map(id => results[id].label);
  const names = ['Displacement', 'Trait mean shift'];
  const fields = [
    ['displacement_q1', 'displacement_median', 'displacement_q3'],
    ['trait_mean_shift_q1_founder_sd', 'trait_mean_shift_median_founder_sd', 'trait_mean_shift_q3_founder_sd']
  ];
  const units = 'founder standard deviations';
  const axisTitle = [
    'Gene frequency difference from the paired random-choice run',
    'Shift in mean synthetic score from the paired control (' + units + ')'
  ];
  const levelText = x => x === 0 ? '0' : x.toFixed(2);
  const share = x => (x * 100).toFixed(0) + '%';
  const fmt = (x, places = 6) => String(+x.toFixed(places)).replace('-', '−');
  const exact = x => String(x).replace('-', '−');
  const values = (row, scene) => fields[scene].map(key => row[key]);
  const num = (x, places) => `<span title="${exact(x)}">${fmt(x, places)}</span>`;
  const levelLabel = x => share(x) + ' of families';
  const byRank = id => headline.first_uptake_outside_drift_envelope[id];

  // Only the visual scale uses guide ticks. Each x slot is a category. Its marks
  // take their three y coordinates directly from that row, even at zero use.
  const scales = fields.map(([q1,,q3], s) => {
    const highest = Math.max(...rows.flat().map(r => r[q3]));
    const lowest = Math.min(...rows.flat().map(r => r[q1]));
    const step = s === 0 ? 0.2 : 1;
    const n = Math.ceil(highest / step);
    return { min: lowest, max: n * step, ticks: Array.from({length: n + 1}, (_, i) => i * step) };
  });

  const paths = {
    sun: '<circle cx="12" cy="12" r="4.1"/><path d="M12 1.7v2.2M12 20.1v2.2M1.7 12h2.2M20.1 12h2.2M4.7 4.7l1.6 1.6M17.7 17.7l1.6 1.6M4.7 19.3l1.6-1.6M17.7 6.3l1.6-1.6"/>',
    moon: '<path d="M20.6 14.6a9 9 0 0 1-11.2-11.2 9 9 0 1 0 11.2 11.2Z"/>',
    families: '<circle cx="9" cy="7" r="3.3"/><path d="M2.4 20v-1.8c0-3.1 2.5-5 6.6-5s6.5 1.9 6.5 5V20M15.4 4.1a3.2 3.2 0 0 1 0 6.2M17.6 13.7c2.9.8 4 2.3 4 4.9V20"/>',
    generations: '<path d="m12 2 10 5.2L12 12 2 7.2 12 2ZM2 12l10 5 10-5M2 16.8l10 5 10-5"/>',
    runs: '<path d="M20.3 10a8.5 8.5 0 0 0-14.2-4l-2 2.2M3.7 14a8.5 8.5 0 0 0 14.2 4l2-2.2M4 3v5.3h5.3M20 21v-5.3h-5.3"/>',
    interval: '<path d="M7 3h10m-5 0v18m-5 0h10" stroke-width="2"/>',
    median: '<circle cx="12" cy="12" r="5.8" fill="currentColor" stroke="none"/>',
    info: '<circle cx="12" cy="12" r="9.4"/><path d="M12 11v5.2M12 7.8v.2" stroke-width="2.1"/>',
    down: '<path d="m6 9 6 6 6-6"/>'
  };
  function icon(key, size = 18) {
    return `<svg width="${size}" height="${size}" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">${paths[key]}</svg>`;
  }
  function symbol(i) {
    return `<i class="symbol series-${i}" aria-hidden="true"></i>`;
  }
  const brand = `<svg aria-hidden="true" width="36" height="34" viewBox="0 0 38 36" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round">
    <path d="M2 13C7 4 12 4 18 16S30 32 36 23M2 19C8 8 12 10 18 22S30 34 35 29"/>
    <path d="M3 7C9 0 15 3 20 14S30 26 36 17M3 25C9 15 14 21 18 29M21 7C25 15 30 21 36 11"/>
  </svg>`;

  const css = `
    :host {
      display: block; container-type: inline-size; color-scheme: light dark;
      --font: -apple-system, BlinkMacSystemFont, "Segoe UI", Arial, sans-serif;
      --book: "Iowan Old Style", "Palatino Linotype", Georgia, "Times New Roman", serif;
      --code: "SFMono-Regular", Consolas, "Liberation Mono", monospace;
    }
    :host([hidden]), [hidden] { display: none !important; }
    * { box-sizing: border-box; }
    .figure {
      --ink: #142932; --body: #384e58; --soft: #546871; --line: #d9e1e0; --grid: #dfe6e5;
      --base: #fff; --inset: #f8faf9; --veil: #ecf1ef; --strong: #9aadaa;
      --rank0: #007b71; --rank1: #6d55bf; --rank2: #b24d14;
      --wash0: #e4f4ef; --wash1: #f1edfc; --wash2: #fff0e4;
      --limit: #536573; --focus: #0062ad;
      --outline: 0 3px 8px rgba(20,46,45,.025), 0 1px 2px rgba(20,46,45,.03);
      --radius: 16px; --pad: clamp(20px, 2.45cqw, 32px);
      color-scheme: light; color: var(--ink); font: 15px/1.4 var(--font);
      text-align: left; letter-spacing: normal; font-variant-numeric: tabular-nums;
      -webkit-font-smoothing: antialiased; text-rendering: optimizeLegibility;
    }
    .figure[data-mode="dark"] {
      color-scheme: dark;
      --ink: #eaf3f5; --body: #c1d1d6; --soft: #a2b7bf; --line: #32454d; --grid: #30434c;
      --base: #14212b; --inset: #172731; --veil: #223540; --strong: #637f89;
      --rank0: #5ed8bf; --rank1: #b8a2ff; --rank2: #ffa975;
      --wash0: #1b403e; --wash1: #322f4d; --wash2: #442f26;
      --limit: #c2d1d7; --focus: #8ed2ff;
      --outline: 0 4px 15px #0001;
    }
    .series-0 { --ink-rank: var(--rank0); --wash: var(--wash0); }
    .series-1 { --ink-rank: var(--rank1); --wash: var(--wash1); }
    .series-2 { --ink-rank: var(--rank2); --wash: var(--wash2); }
    h1, h2, h3, p, ul, dl, dt, dd, figure { margin: 0; padding: 0; }
    svg { display: block; flex: none; }
    button, summary {
      font: inherit; border: 0; padding: 0; background: none; color: inherit; text-align: inherit;
      cursor: pointer; touch-action: manipulation; -webkit-tap-highlight-color: transparent;
    }
    button:focus-visible, summary:focus-visible { outline: 3px solid var(--focus); outline-offset: 3px; }
    .sr {
      position: absolute; height: 1px; width: 1px; padding: 0; border: 0; margin: -1px;
      white-space: nowrap; overflow: hidden; clip-path: inset(50%);
    }
    .mast, .brand, .mode, .intro, .facts li, .switches, .tabs, .key, .key span,
    .rankings, .rank, .picked, .guide-row, .foot, .notes summary, .guide-label,
    .loss-line, .top-stat, .y-label { display: flex; align-items: center; }
    .mast {
      justify-content: space-between; padding: 21px 0 17px; border-bottom: 1px solid var(--line);
    }
    .brand { gap: 10px; }
    .brand svg { color: var(--rank0); }
    .brand b { font-size: 19px; line-height: 1; letter-spacing: .1em; font-weight: 750; }
    .brand span { font-size: 16px; color: var(--soft); margin-left: 4px; padding-left: 15px; border-left: 1px solid var(--strong); }
    .mode { padding: 3px; gap: 2px; border-radius: 24px; background: var(--veil); border: 1px solid var(--line); }
    .mode button { padding: 6px 12px; border-radius: 20px; color: var(--soft); }
    .mode button[aria-pressed="true"] { color: var(--ink); background: var(--base); box-shadow: 0 1px 4px #10282122; }
    .intro { justify-content: space-between; gap: 32px; padding: 29px 0 32px; }
    h1 { max-width: 22.8em; font: 400 clamp(34px, 3.82cqw, 47px)/1.08 var(--book); letter-spacing: -.033em; text-wrap: balance; }
    h1 em { color: var(--rank0); font-weight: 400; }
    .facts { display: grid; gap: 10px; flex: none; padding: 3px 4px 3px clamp(16px, 2.3cqw, 30px); border-left: 1px solid var(--line); list-style: none; }
    .facts li { gap: 10px; font-size: 14px; line-height: 1.4; color: var(--body); }
    .facts svg { color: var(--rank0); }
    .facts b { color: var(--ink); font-weight: 650; }
    .plate { background: var(--base); border: 1px solid var(--line); border-radius: var(--radius); box-shadow: var(--outline); }
    .switches { gap: 22px; justify-content: space-between; padding: 0 var(--pad); border-bottom: 1px solid var(--line); }
    .tabs { gap: 30px; }
    .tab {
      position: relative; font-size: 17px; font-weight: 600; letter-spacing: -.018em;
      color: var(--soft); padding: 19px 1px; white-space: nowrap;
    }
    .tab[aria-selected="true"] { color: var(--rank0); }
    .tab[aria-selected="true"]::after { content: ""; position: absolute; bottom: -1px; height: 3px; background: currentColor; left: 0; right: 0; border-radius: 2px 2px 0 0; }
    .key { flex-wrap: wrap; gap: 22px; color: var(--soft); font-size: 13px; }
    .key span { gap: 5px; }
    .key svg { color: var(--body); }
    .key .dash { width: 24px; border-top: 2px dashed var(--limit); margin-right: 3px; }
    .body { display: grid; grid-template-columns: minmax(0, 1fr) clamp(288px, 28.6cqw, 360px); }
    .plot-panel { padding: 23px var(--pad) 20px; min-width: 0; }
    .rankings { gap: 9px; }
    .rank {
      gap: 9px; justify-content: center; background: var(--base); color: var(--body); padding: 9px 14px;
      font-weight: 550; font-size: 14px; line-height: 1.35; border: 1px solid var(--line); border-radius: 8px;
    }
    .rank[aria-checked="true"] { color: var(--ink-rank); background: var(--wash); border-color: var(--ink-rank); font-weight: 650; }
    .symbol { display: inline-block; flex: none; background: var(--ink-rank); height: 10px; width: 10px; }
    .symbol.series-0 { border-radius: 50%; width: 11px; height: 11px; }
    .symbol.series-1 { transform: rotate(45deg); border-radius: 1px; }
    .symbol.series-2 { border-radius: 1.5px; }
    .y-label { color: var(--body); font-size: 14px; font-weight: 550; line-height: 1.35; margin: 24px 0 3px; }
    .chart { position: relative; --left: 37px; --right: 1px; }
    .plot { width: 100%; height: clamp(258px, 26.8cqw, 342px); overflow: visible; user-select: none; -webkit-user-select: none; }
    .plot text { font-family: var(--font); font-variant-numeric: tabular-nums; fill: var(--soft); font-size: 12.5px; }
    .plot .grid { stroke: var(--grid); }
    .plot .zero { stroke: var(--strong); stroke-width: 1.25; }
    .plot .stripe { fill: var(--wash); opacity: .74; }
    .plot .zone { fill: transparent; cursor: pointer; }
    .plot .mark { cursor: pointer; color: var(--ink-rank); }
    .plot .quartiles { stroke: currentColor; stroke-width: 2; stroke-linecap: round; fill: none; }
    .plot .point { fill: currentColor; stroke: var(--base); stroke-width: 1.15; }
    .plot .halo { stroke: currentColor; stroke-width: 1.55; fill: var(--base); }
    .plot .shadow { fill: currentColor; opacity: .14; }
    .plot .drift { stroke: var(--limit); stroke-width: 1.6; stroke-dasharray: 6 5; }
    .plot .line-label { fill: var(--limit); font-weight: 600; }
    .plot .hit { fill: transparent; }
    .plot .label-bg { fill: var(--base); stroke: var(--line); }
    .plot .value-bg { fill: var(--ink-rank); }
    .plot .value-label { fill: var(--base); font-weight: 650; font-size: 13px; }
    .level-picker { margin: 0 var(--right) 0 var(--left); display: grid; grid-template-columns: repeat(7, minmax(0, 1fr)); }
    .level {
      display: grid; place-items: center; min-width: 0; margin: 0 auto; border-radius: 7px;
      width: min(86%, 74px); line-height: 1; font-size: 14px; font-weight: 550; height: 34px;
      border: 1px solid var(--line); color: var(--body);
    }
    .level[aria-checked="true"] { color: var(--base); background: var(--ink-rank); border-color: var(--ink-rank); font-weight: 650; }
    .x-label { margin: 12px var(--right) 0 var(--left); line-height: 1.4; color: var(--body); font-weight: 550; font-size: 14px; text-align: center; }
    .tip {
      pointer-events: none; position: absolute; z-index: 2; box-shadow: 0 3px 20px #0719241c;
      background: var(--base); color: var(--ink); padding: 12px 14px; border: 1px solid var(--line);
      border-radius: 10px; font-size: 13px; width: min(239px, 100%); line-height: 1.45;
    }
    .tip .picked { margin-bottom: 2px; font-size: 13px; }
    .tip .tip-sub { margin-bottom: 7px; color: var(--soft); }
    .tip p { display: flex; justify-content: space-between; gap: 5px; }
    .tip p span { color: var(--body); }
    .detail { display: flex; flex-direction: column; padding: 26px var(--pad) 23px; border-left: 1px solid var(--line); background: var(--inset); }
    .picked { gap: 9px; font-weight: 650; font-size: 16px; letter-spacing: -.01em; }
    .at { font-size: 14px; margin-top: 4px; color: var(--soft); }
    .primary { margin: 22px 0 19px; }
    .metric { color: var(--body); font-size: 14px; font-weight: 500; }
    .reading { display: block; font-size: clamp(38px, 4.1cqw, 50px); letter-spacing: -.045em; line-height: 1.15; font-weight: 550; margin: 1px 0 5px; color: var(--ink-rank); }
    .reading.long { font-size: clamp(35px, 3.8cqw, 46px); }
    .meaning { color: var(--body); font-size: 14px; }
    .quartile-row { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; padding-bottom: 22px; }
    .quartile-row dt { color: var(--soft); font-size: 13px; }
    .quartile-row dd { color: var(--ink); font-size: 18px; margin-top: 4px; font-weight: 550; }
    .guide { border-top: 1px solid var(--line); margin-top: auto; padding-top: 20px; }
    .guide h3, .summary h3 { font-size: 14px; font-weight: 650; line-height: 1.4; color: var(--ink); }
    .guide-sub { font-size: 12.5px; line-height: 1.35; color: var(--soft); margin-top: 2px; }
    .guide-list { margin-top: 13px; display: grid; gap: 10px; }
    .guide-row { justify-content: space-between; color: var(--body); font-size: 14px; line-height: 1.35; gap: 6px; }
    .guide-label { gap: 10px; }
    .guide-row dd { font-weight: 650; color: var(--ink); }
    .summary { display: grid; align-items: stretch; grid-template-columns: 20% 51.4% 28.6%; border-top: 1px solid var(--line); padding: 21px 0 22px; }
    .summary > div { min-width: 0; padding: 0 var(--pad); }
    .summary > div + div { border-left: 1px solid var(--line); }
    .summary h3 { margin-bottom: 10px; text-wrap: balance; }
    .loss-line, .top-stat { gap: 8px; flex-wrap: wrap; }
    .summary strong { font-weight: 550; font-size: 24px; letter-spacing: -.025em; line-height: 1.2; }
    .summary small { font-size: 13px; color: var(--soft); }
    .loss-line strong span { font-size: 16px; font-weight: 400; letter-spacing: 0; color: var(--soft); }
    .loci { display: grid; grid-template-columns: repeat(5, 1fr); gap: 7px; }
    .loci dt { font-family: var(--code); font-size: 13px; color: var(--soft); }
    .loci dd { margin-top: 3px; font-size: 16px; font-weight: 550; }
    .loci .track { margin-top: 7px; height: 3px; background: var(--veil); width: 85%; border-radius: 3px; overflow: hidden; }
    .loci .track i { display: block; height: 100%; background: var(--ink-rank); }
    .foot { align-items: baseline; gap: 10px 25px; padding: 19px 1px 26px; justify-content: space-between; font-size: 13px; color: var(--soft); }
    .foot .source { flex: none; }
    .source span { font: 12.5px var(--code); color: var(--body); }
    .notes { min-width: 0; }
    .notes summary { gap: 8px; min-height: 25px; line-height: 1.4; list-style: none; width: fit-content; }
    .notes summary::-webkit-details-marker { display: none; }
    .notes[open] summary svg:last-child { transform: rotate(180deg); }
    .notes p { margin: 9px 0 0 25px; line-height: 1.6; color: var(--body); max-width: 79ch; }
    @media (hover: hover) {
      .mode button:hover, .tab:hover, .notes summary:hover { color: var(--rank0); }
      .rank:hover { border-color: var(--ink-rank); }
      .level:not([aria-checked="true"]):hover { border-color: var(--ink-rank); color: var(--ink-rank); background: var(--wash); }
      .mark:hover .point { stroke: currentColor; }
      .zone:hover { fill: var(--ink-rank); fill-opacity: .035; }
    }
    @container (max-width: 1070px) {
      .figure { --pad: 21px; }
      .facts li { font-size: 13px; }
      .rankings { gap: 6px; }
      .rank { padding: 9px 10px; gap: 8px; font-size: 13px; }
      .summary { grid-template-columns: 19% 51% 30%; }
      .loci dt { font-size: 12px; }
      .guide-row { font-size: 13px; }
      .summary h3, .guide h3 { font-size: 13.5px; }
      .key { gap: 12px; }
      .plot { height: 286px; }
      .top-stat, .loss-line { gap: 4px 9px; }
    }
    @container (max-width: 917px) {
      .intro { display: block; }
      h1 { max-width: none; font-size: clamp(31px, 4.7cqw, 41px); }
      .facts { margin-top: 17px; border: none; display: flex; flex-wrap: wrap; padding: 0; gap: 8px 21px; }
      .facts li { gap: 6px; }
      .facts svg { width: 16px; height: 16px; }
      .body { display: block; }
      .plot { height: clamp(260px, 39cqw, 350px); }
      .detail { border: none; border-top: 1px solid var(--line); display: grid; grid-template-columns: 1.12fr 1fr; align-items: center; padding: 22px var(--pad); gap: 17px; }
      .guide { padding: 0 0 0 var(--pad); border: 0; border-left: 1px solid var(--line); margin: 0; }
      .primary { margin: 12px 0; }
      .quartile-row { padding-bottom: 0; }
      .quartile-row dd { font-size: 16px; }
      .rank { padding: 10px 16px; font-size: 14px; }
      .tabs { gap: 20px; }
      .tab { font-size: 16px; }
      .key { font-size: 12.5px; }
      .summary { grid-template-columns: .9fr 1.2fr; padding: 19px var(--pad); row-gap: 18px; }
      .summary > div { padding: 0; }
      .summary > div.locus-group { grid-column: span 2; grid-row: 2; border: none; border-top: 1px solid var(--line); padding-top: 18px; }
      .summary > div.retention { padding-left: var(--pad); }
      .loci dt { font-size: 13px; }
      .foot { flex-wrap: wrap; }
    }
    @container (max-width: 735px) {
      .switches { display: block; padding: 0; border-bottom: 0; }
      .tabs { padding: 0 var(--pad); border-bottom: 1px solid var(--line); }
      .key { padding: 0 var(--pad); margin-top: 16px; gap: 8px 15px; }
      .key svg { width: 15px; }
      .rankings { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); }
      .rank { padding: 9px 6px; font-size: 13px; text-wrap: balance; height: 100%; }
      .plot-panel { padding-top: 16px; }
      .intro { padding: 23px 0; }
      .y-label { margin-top: 18px; }
      .guide-label { gap: 8px; }
      .guide-list { gap: 13px; }
      .metric, .meaning, .at { font-size: 13px; }
      .detail { grid-template-columns: 1fr 1fr; }
    }
    @container (max-width: 560px) {
      .figure { --pad: 14px; --radius: 13px; }
      .mast { padding: 14px 0; }
      .brand { gap: 7px; }
      .brand svg { width: 30px; height: 28px; }
      .brand b { font-size: 16px; }
      .brand span { font-size: 14px; padding-left: 12px; }
      h1 { font-size: clamp(27px, 7.2cqw, 34px); line-height: 1.1; text-wrap: pretty; }
      .facts { margin-top: 13px; row-gap: 5px; column-gap: 15px; }
      .facts li { font-size: 12.5px; }
      .facts li:first-child { width: 100%; }
      .intro { padding: 20px 0; }
      .tabs { gap: 22px; }
      .tab { padding: 15px 0; font-size: 15px; }
      .key { font-size: 12px; gap: 4px 12px; margin-top: 13px; }
      .key span { gap: 3px; }
      .key .dash { width: 16px; margin-right: 1px; }
      .rankings { gap: 5px; }
      .rank { padding: 8px 1px; text-align: center; flex-direction: column; gap: 6px; line-height: 1.23; font-size: 12.5px; font-weight: 550; }
      .rank .symbol { height: 9px; width: 9px; }
      .y-label, .x-label { font-size: 12.5px; }
      .y-label { margin: 15px 0 2px; }
      .x-label { margin: 10px 0 0; }
      .plot-panel { padding-top: 12px; padding-bottom: 15px; }
      .chart { --left: 24px; --right: 0px; }
      .plot { height: 256px; }
      .plot text { font-size: 11px; }
      .plot .value-label { font-size: 11px; }
      .plot .quartiles { stroke-width: 1.55; }
      .plot .point { stroke-width: .9; }
      .plot .halo { stroke-width: 1.2; }
      .level { height: 34px; width: calc(100% - 3px); font-size: 12.5px; border-radius: 6px; }
      .detail { display: block; padding: 18px var(--pad); }
      .selected { display: grid; grid-template-columns: minmax(0,1.25fr) minmax(0,1fr); column-gap: 12px; }
      .chosen { display: flex; align-items: baseline; justify-content: space-between; flex-wrap: wrap; gap: 3px 10px; grid-column: span 2; margin-bottom: 14px; }
      .picked { font-size: 14px; gap: 7px; }
      .at { margin: 0; }
      .primary { margin: 0; align-self: center; }
      .reading, .reading.long { font-size: clamp(26px,7.9cqw,36px); margin-top: 3px; }
      .quartile-row { display: grid; gap: 8px; grid-template-columns: 1fr; border-left: 1px solid var(--line); padding-left: var(--pad); }
      .quartile-row dt, .guide-sub, .meaning { font-size: 12px; }
      .quartile-row dd { margin-top: 0; }
      .guide { border: none; border-top: 1px solid var(--line); margin: 17px 0 0; padding: 15px 0 0; }
      .guide-list { gap: 8px; margin-top: 10px; }
      .summary { grid-template-columns: .82fr 1.3fr; align-items: start; }
      .summary h3 { font-size: 13px; margin-bottom: 7px; }
      .summary > div:first-child { padding-right: 8px; }
      .summary strong { font-size: 21px; }
      .summary small { font-size: 12px; }
      .loci { display: block; }
      .loci > div { display: grid; grid-template-columns: 85px 1fr 72px; column-gap: 12px; align-items: center; margin-top: 6px; }
      .loci .track { grid-column: 2; grid-row: 1; width: 100%; height: 4px; margin: 0; }
      .loci dd { grid-column: 3; text-align: right; font-size: 14px; margin-top: 0; }
      .foot { padding-top: 12px; font-size: 12.5px; }
      .source span { font-size: 12px; }
    }
    @container (max-width: 355px) {
      .figure { --pad: 10px; }
      .key { font-size: 11.5px; gap: 5px 8px; }
      .tabs { gap: 16px; }
      .tab { font-size: 14px; }
      .level { font-size: 11.5px; width: calc(100% - 2px); }
      .rank { font-size: 11.5px; }
      .summary h3 { font-size: 12.5px; }
      .x-label { font-size: 12px; }
    }
    @media (forced-colors: active) {
      .level[aria-checked="true"], .rank[aria-checked="true"], .tab[aria-selected="true"], .mode [aria-pressed="true"] { outline: 2px solid Highlight; outline-offset: -3px; }
      .plot .point, .symbol { forced-color-adjust: none; }
      .plot .quartiles, .plot .drift, .plot .halo { stroke: CanvasText; }
      .plot .value-bg { fill: CanvasText; }
      .plot .value-label { fill: Canvas; }
    }
    @media print {
      .mode, .tip { display: none; }
      .figure { print-color-adjust: exact; -webkit-print-color-adjust: exact; }
      .plate, .detail, .summary { break-inside: avoid; }
    }
  `;

  function pageHead() {
    const title = study.header.study.replace('one family in four', '<em>one family in four</em>');
    return `<header class="mast">
      <div class="brand">${brand}<b>CORG</b><span>Research</span></div>
      <div class="mode" role="group" aria-label="Appearance">
        <button type="button" data-mode="light" title="Light appearance" aria-label="Light appearance">${icon('sun', 18)}</button>
        <button type="button" data-mode="dark" title="Dark appearance" aria-label="Dark appearance">${icon('moon', 18)}</button>
      </div>
    </header>
    <div class="intro">
      <h1>${title}.</h1>
      <ul class="facts" aria-label="Simulation design">
        <li>${icon('families')}<span><b>${design.families}</b> families, <b>${design.candidates_per_family}</b> candidates each</span></li>
        <li>${icon('generations')}<span><b>${design.generations}</b> generations</span></li>
        <li>${icon('runs')}<span><b>${runs}</b> runs per setting</span></li>
      </ul>
    </div>`;
  }
  function radioGroup(label, items, key) {
    return `<div class="${key === 'rank' ? 'rankings' : 'level-picker'}" role="radiogroup" aria-label="${label}">
      ${items.map((item,i) => `<button type="button" class="${key}${key === 'rank' ? ' series-' + i : ''}" role="radio" data-index="${i}"
        aria-label="${key === 'rank' ? item : item + ', ' + levelLabel(levels[i])}">
        ${key === 'rank' ? symbol(i) : ''}<span>${item}</span>
      </button>`).join('')}
    </div>`;
  }

  function markup(standalone) {
    return `<style>${css}</style>
      <article class="figure" aria-label="${study.header.study}">
        ${standalone ? pageHead() : ''}
        <section class="plate" aria-label="Embryo ranking simulation">
          <div class="switches">
            <div class="tabs" role="tablist" aria-label="Study figure">
              ${names.map((text, i) => `<button type="button" class="tab" id="view-${i}" data-index="${i}" role="tab" aria-controls="scene">${text}</button>`).join('')}
            </div>
            <div class="key">
              <span>${icon('median', 17)} Median</span>
              <span>${icon('interval')} Quartiles</span>
              <span class="drift-key"><i class="dash"></i> Drift envelope</span>
            </div>
          </div>
          <div role="tabpanel" id="scene">
            <div class="body">
              <figure class="plot-panel">
                ${radioGroup('Ranking', labels, 'rank')}
                <figcaption class="y-label"></figcaption>
                <div class="chart">
                  <svg class="plot" role="img" xmlns="http://www.w3.org/2000/svg"></svg>
                  <div class="tip" aria-hidden="true" hidden></div>
                  ${radioGroup('Share of families using the ranking', levels.map(levelText), 'level')}
                  <p class="x-label">Share of families using the ranking</p>
                </div>
                <div class="sr table-host"></div>
              </figure>
              <aside class="detail" aria-label="Selected result and comparison">
                <div class="selected"></div>
                <div class="guide"></div>
              </aside>
            </div>
            <section class="summary"></section>
            <div class="sr live" role="status" aria-atomic="true"></div>
          </div>
        </section>
        <footer class="foot">
          <details class="notes">
            <summary>${icon('info',17)} How to read the simulation ${icon('down',15)}</summary>
            <p>Select a ranking and a share, or select a point. Each column is one share tested in the study. Markers show medians across ${runs} runs. The ends of each bar show the lower and upper quartiles. Labels use rounded values. The plot uses the full recorded precision.</p>
            <p>The simulation assigned families to ranking or random choice again each generation. The actual share varied around the selected level. At zero use, every ranking matches random choice. Each result is compared with its paired random-choice run.</p>
            <p>Displacement compares final gene frequencies with a paired random-choice run. The drift limit of ${drift} is the 95th percentile of differences across ${control.ordered_pairs} ordered pairs of distinct random-choice runs. The study compares the median with this limit.</p>
            <p>The study adds weighted allele counts at five sites to form a synthetic score. “Height-like” and “cognitive-like” describe how closely each ranking tracks this score. The trait panel shows changes in the score in units of the founders’ standard deviation.</p>
            <p>Allele loss counts runs that lost an allele at any site. The fraction at each site counts only that site. A run can lose alleles at more than one site. The study reports expected heterozygosity retention for description only.</p>
          </details>
          <div class="source">Concept DOI &nbsp;<span>${study.header.concept_doi}</span></div>
        </footer>
      </article>`;
  }

  // Every displayed comparison is read from the corresponding study field.
  // Rounding is for labels only. Use the unrounded medians for the full-use
  // column, since rounding a previously rounded headline would change 2.95.
  function comparison(scene) {
    const last = levels.indexOf(1);
    return `<h3>${scene ? 'Median shift at full use' : 'First share beyond the drift limit'}</h3>
      <p class="guide-sub">${scene ? 'In ' + units : 'Among the shares tested'}</p>
      <dl class="guide-list">${ids.map((id, r) => {
        const x = scene ? rows[r][last][fields[1][1]] : byRank(id);
        return `<div class="guide-row"><dt class="guide-label">${symbol(r)} ${labels[r]}</dt>
          <dd title="${exact(x)}">${scene ? x.toFixed(2) : levelText(x)}</dd></div>`;
      }).join('')}</dl>`;
  }

  function selection(row, r, s) {
    const [low, mid, high] = values(row,s);
    return `<div class="chosen">
        <h2 class="picked">${symbol(r)}${labels[r]}</h2>
        <p class="at">${levelLabel(row.uptake)}</p>
      </div>
      <div class="primary">
        <p class="metric">${s ? 'Median shift in mean score' : 'Median displacement'}</p>
        <strong class="reading${fmt(mid).length > 7 ? ' long' : ''}">${num(mid)}</strong>
        <p class="meaning">${s ? 'In ' + units : row.displacement_status + ' the drift envelope'}</p>
      </div>
      <dl class="quartile-row">
        <div><dt>Lower quartile</dt><dd>${num(low)}</dd></div>
        <div><dt>Upper quartile</dt><dd>${num(high)}</dd></div>
      </dl>`;
  }

  function summary(row) {
    return `<div>
        <h3>Runs with allele loss</h3>
        <div class="loss-line"><strong>${row.loss_count_of_30} <span>of</span> ${runs}</strong><small>Threshold ${lossLimit}</small></div>
      </div>
      <div class="locus-group">
        <h3>Loss fraction by locus</h3>
        <dl class="loci">${design.panel_loci.map(site => {
          const x = row.per_locus_loss_fraction[site];
          return `<div><dt>${site}</dt><dd>${num(x,4)}</dd><dd class="track" aria-hidden="true"><i style="width:${x*100}%"></i></dd></div>`;
        }).join('')}</dl>
      </div>
      <div class="retention">
        <h3>Median expected heterozygosity retention</h3>
        <div class="top-stat"><strong>${num(row.median_he_retention_descriptive_only)}</strong><small>For description only</small></div>
      </div>`;
  }

  function dataTable(s) {
    return `<table><caption>${axisTitle[s]}</caption><thead><tr>
      <th scope="col">Ranking</th><th scope="col">Share</th><th scope="col">Lower quartile</th>
      <th scope="col">Median</th><th scope="col">Upper quartile</th>
      ${s ? '' : '<th scope="col">Drift envelope</th>'}</tr></thead><tbody>
      ${rows.map((series,r) => series.map(row =>
        `<tr><th scope="row">${labels[r]}</th><td>${levelText(row.uptake)}</td>
        ${values(row,s).map(x => `<td>${exact(x)}</td>`).join('')}
        ${s ? '' : '<td>' + row.displacement_status + '</td>'}</tr>`).join('')).join('')}
      </tbody></table>`;
  }

  // Marker shape identifies the ranking even without the series colors.
  function glyph(r, y, size, cls) {
    if (r === 0) return `<circle class="${cls}" cx="0" cy="${y}" r="${size}"/>`;
    if (r === 1) {
      const d = size * 1.18;
      return `<path class="${cls}" d="M0 ${y - d}L${d} ${y}L0 ${y + d}L${-d} ${y}Z"/>`;
    }
    const d = size * .91;
    return `<rect class="${cls}" x="${-d}" y="${y - d}" width="${2*d}" height="${2*d}" rx="${size * .23}"/>`;
  }

  function plot(svg, scene, selected, index) {
    const { width: w, height: h } = svg.getBoundingClientRect();
    if (!(w > 0 && h > 0)) return;
    const style = getComputedStyle(svg);
    const left = parseFloat(style.getPropertyValue('--left'));
    const right = w - parseFloat(style.getPropertyValue('--right'));
    const slot = (right-left) / levels.length;
    const tight = slot < 62;
    const top = 18, base = h - 19;
    const { min, max, ticks } = scales[scene];
    const y = value => base - (value - min) * (base-top) / (max-min);
    const groupX = i => left + slot * (i + .5);
    const spread = Math.min(24, slot * .258);
    const radius = Math.min(5.75, spread * .30);
    const cap = Math.min(8.1, spread * .38);
    const ink = [];
    const primitives = [];
    svg.setAttribute('viewBox', `0 0 ${w} ${h}`);
    svg.setAttribute('aria-label', axisTitle[scene] + '. Three rankings at each of the seven tested shares. ' +
      'Markers show medians and bars show quartiles.' + (scene ? '' : ' Drift limit ' + drift + '.'));
    ink.push(`<rect class="stripe" x="${groupX(index) - .465*slot}" y="4" width="${.93*slot}" height="${h-8}" rx="${tight ? 6 : 9}"/>`);
    for (const tick of ticks) {
      const yy = y(tick);
      ink.push(`<line class="${tick === 0 ? 'zero' : 'grid'}" x1="${left}" x2="${right}" y1="${yy}" y2="${yy}"/>
        <text x="${left - (tight ? 6 : 10)}" y="${yy + 4}" text-anchor="end">${tick === 0 || scene ? tick : tick.toFixed(1)}</text>`);
    }
    if (scene === 0) {
      const at = y(drift);
      const compact = slot < 75;
      const label = compact ? String(drift) : 'Drift limit ' + drift;
      const width = compact ? 48 : 112;
      ink.push(`<line class="drift" x1="${left}" x2="${right}" y1="${at}" y2="${at}"/>
        <g transform="translate(${left+5},${at})">
          <rect class="label-bg" x="0" y="-11" width="${width}" height="22" rx="5"/>
          <text x="${width/2}" y="4" text-anchor="middle" class="line-label">${label}</text>
        </g>`);
    }
    levels.forEach((u, i) => {
      ink.push(`<rect class="zone" data-level="${i}" x="${groupX(i)-slot/2}" y="0" width="${slot}" height="${h}" rx="6"/>`);
      rows.forEach((series, r) => {
        const [low, mid, high] = values(series[i], scene);
        const x = groupX(i) + (r - 1) * spread;
        primitives.push({r, i, x, mid, center:y(mid), lower:y(low), upper:y(high)});
      });
    });
    for (const {r, i, x, mid, center, lower, upper} of primitives) {
      const active = r === selected && i === index;
      const markerSize = radius * (active ? 1.10 : 1);
      const ring = markerSize + Math.min(3.5, spread * .155);
      const hitWidth = Math.min(28, spread);
      const hitY = Math.min(upper - 4, center - 13);
      const hitBottom = Math.max(lower + 4, center + 13);
      const errorBar = `M${-cap} ${upper}H${cap}M0 ${upper}V${lower}M${-cap} ${lower}H${cap}`;
      ink.push(`<g class="mark series-${r}${active ? ' chosen-point' : ''}" data-rank="${r}" data-level="${i}" transform="translate(${x} 0)">
        ${active ? glyph(r,center,ring+Math.min(5,spread*.23),'shadow') + glyph(r,center,ring,'halo') : ''}
        <path class="quartiles" d="${errorBar}" />
        ${glyph(r,center,markerSize,'point')}
        <rect class="hit" x="${-hitWidth/2}" y="${hitY}" width="${hitWidth}" height="${hitBottom-hitY}"/>
      </g>`);
      // A number flag is optional. Omit it if it could hide another interval,
      // the reference line, an axis, or a neighboring point on narrow screens.
      if (active && slot > 70) {
        const label = fmt(mid);
        const boxWidth = Math.max(44, label.length * 7.6 + 16);
        const x0 = x - boxWidth / 2;
        const bottom = Math.min(upper - 9, center - ring - 9);
        const y0 = bottom - 25;
        const clear = primitives.every(p => p.i === i && p.r === r ||
          p.x < x0 - 10 || p.x > x0 + boxWidth + 10 || p.lower < y0 - 10 || p.upper > bottom + 9);
        if (y0 > 0 && x0 > left && x0+boxWidth < right && clear &&
            (scene || y(drift) < y0 - 5 || y(drift) > bottom + 8)) {
          ink.push(`<g class="callout series-${r}" transform="translate(${x} ${y0})" pointer-events="none">
            <rect class="value-bg" x="${-boxWidth/2}" width="${boxWidth}" height="25" rx="6"/>
            <path class="value-bg" d="M-5 24H5L0 29Z"/>
            <text class="value-label" x="0" y="17" text-anchor="middle">${label}</text>
          </g>`);
        }
      }
    }
    svg.innerHTML = ink.join('');
  }

  class EmbryoRanking extends HTMLElement {
    static get observedAttributes() { return ['appearance']; }
    constructor() {
      super();
      this.root = this.attachShadow({mode:'open'});
      this.scene = 0;
      this.rank = 0;
      this.level = levels.indexOf(byRank(ids[0]));
      this.media = window.matchMedia('(prefers-color-scheme: dark)');
      this.onScheme = () => this.setColors();
      this.onResize = () => { this.hideTip(); this.draw(); };
    }
    connectedCallback() {
      this.standalone = this.hasAttribute('standalone');
      this.root.innerHTML = markup(this.standalone);
      const one = selector => this.root.querySelector(selector);
      this.one = one;
      this.main = one('.figure');
      this.svg = one('.plot');
      this.tip = one('.tip');
      this.controls = {};
      for (const [key, selector] of [['scene','.tab'],['rank','.rank'],['level','.level']]) {
        const buttons = [...this.root.querySelectorAll(selector)];
        this.controls[key] = buttons;
        buttons.forEach((button,i) => {
          button.addEventListener('click', () => this.select(key, i));
          button.addEventListener('keydown', e => {
            const next = {ArrowRight:i+1, ArrowDown:i+1, ArrowLeft:i-1, ArrowUp:i-1, Home:0, End:buttons.length-1}[e.key];
            if (next === undefined || e.altKey || e.metaKey || e.ctrlKey) return;
            e.preventDefault();
            const j = (next + buttons.length) % buttons.length;
            this.select(key, j);
            buttons[j].focus({preventScroll:true});
          });
        });
      }
      for (const b of this.root.querySelectorAll('.mode button')) {
        b.addEventListener('click', () => this.setAttribute('appearance',b.dataset.mode));
      }
      this.media.addEventListener('change',this.onScheme);
      this.pageWatch = new MutationObserver(this.onScheme);
      this.pageWatch.observe(document.documentElement,{attributes:true,attributeFilter:['data-theme','class']});
      document.addEventListener('change',this.onScheme);
      this.setColors();
      this.svg.addEventListener('click', e => {
        const target = e.target.closest('[data-level]');
        if (!target) return;
        if (target.hasAttribute('data-rank')) this.rank = Number(target.dataset.rank);
        this.select('level', Number(target.dataset.level));
      });
      this.svg.addEventListener('pointermove', e => {
        const mark = e.target.closest('.mark');
        if (!mark || e.pointerType === 'touch') return this.hideTip();
        this.showTip(mark);
      });
      this.svg.addEventListener('pointerleave', () => this.hideTip());
      this.main.addEventListener('keydown', e => { if (e.key === 'Escape') this.hideTip(); });
      this.render(true);
      this.resize = new ResizeObserver(this.onResize);
      this.resize.observe(this.svg);
    }
    disconnectedCallback() {
      this.media.removeEventListener('change', this.onScheme);
      if (this.pageWatch) this.pageWatch.disconnect();
      document.removeEventListener('change',this.onScheme);
      if (this.resize) this.resize.disconnect();
    }
    attributeChangedCallback() { this.setColors(); }
    setColors() {
      if (!this.main) return;
      const attr = this.getAttribute('appearance');
      const mode = ['dark','light'].includes(attr) ? attr : (this.pageMode() || (this.media.matches ? 'dark' : 'light'));
      this.main.dataset.mode = mode;
      if (this.standalone) document.documentElement.dataset.appearance = mode;
      this.root.querySelectorAll('.mode button').forEach(b => b.setAttribute('aria-pressed',String(b.dataset.mode === mode)));
    }
    pageMode() {
      const doc = document.documentElement;
      if (doc.dataset.theme === 'dark') return 'dark';
      if (doc.dataset.theme === 'light') return 'light';
      const scoped = this.closest('[data-theme="dark"],[data-theme="light"]');
      if (scoped) return scoped.dataset.theme;
      if (doc.classList.contains('dark')) return 'dark';
      if (doc.classList.contains('light')) return 'light';
      const toggle = document.querySelector('#theme');
      if (toggle && toggle.type === 'checkbox') return toggle.checked ? 'dark' : 'light';
      return null;
    }
    select(key, position) {
      const previous = this.scene;
      this[key] = position;
      this.render(this.scene !== previous);
    }
    render(sceneChanged) {
      const {scene:s, rank:r, level:i, one} = this;
      const row = rows[r][i];
      this.hideTip();
      this.main.className = 'figure series-' + r;
      for (const [key,buttons] of Object.entries(this.controls)) {
        buttons.forEach((button,j) => {
          const active = j === this[key];
          button.setAttribute(key === 'scene' ? 'aria-selected' : 'aria-checked', String(active));
          button.tabIndex = active ? 0 : -1;
        });
      }
      if (sceneChanged) {
        one('#scene').setAttribute('aria-labelledby','view-' + s);
        one('.drift-key').hidden = !!s;
        one('.y-label').textContent = axisTitle[s];
        one('.guide').innerHTML = comparison(s);
        one('.table-host').innerHTML = dataTable(s);
      }
      one('.selected').innerHTML = selection(row,r,s);
      one('.summary').setAttribute('aria-label', labels[r] + ' at ' + levelLabel(row.uptake));
      one('.summary').innerHTML = summary(row);
      const [lo,md,hi] = values(row,s);
      one('.live').textContent = `${names[s]}. ${labels[r]}, ${levelLabel(row.uptake)}. Median ${fmt(md)}${s ? ' ' + units : '. ' + row.displacement_status + ' the drift envelope'}. Lower quartile ${fmt(lo)}. Upper quartile ${fmt(hi)}. Allele loss in ${row.loss_count_of_30} of ${runs} runs.`;
      this.draw();
    }
    draw() { plot(this.svg, this.scene, this.rank, this.level); }
    hideTip() {
      this.hovered = null;
      if (this.tip) this.tip.hidden = true;
    }
    showTip(mark) {
      if (mark === this.hovered) return;
      const r = +mark.dataset.rank, i = +mark.dataset.level;
      if (r === this.rank && i === this.level) return this.hideTip();
      this.hovered = mark;
      const row = rows[r][i];
      const [low,mid,high] = values(row,this.scene);
      const t = this.tip;
      t.innerHTML = `<div class="picked">${symbol(r)}${labels[r]}</div>
        <div class="tip-sub">${levelLabel(row.uptake)}</div>
        <p><span>Median</span><b>${fmt(mid)}</b></p>
        <p><span>Lower quartile</span>${fmt(low)}</p>
        <p><span>Upper quartile</span>${fmt(high)}</p>`;
      t.hidden = false;
      const b = mark.querySelector('.point').getBoundingClientRect();
      const rect = this.svg.getBoundingClientRect();
      const x = b.left + b.width / 2 - rect.left;
      const y = b.top + b.height / 2 - rect.top;
      const start = x + t.offsetWidth + 18 > rect.width ? x-t.offsetWidth-16 : x+16;
      t.style.left = Math.max(0,Math.min(start, rect.width-t.offsetWidth)) + 'px';
      t.style.top = Math.max(0,Math.min(y-t.offsetHeight/2,rect.height-t.offsetHeight)) + 'px';
    }
  }
  customElements.define(tag, EmbryoRanking);
})();
