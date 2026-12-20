/*
 * CORG Research · The dial
 * Place <section data-dial-study></section> before this deferred script.
 * Add data-standalone to show the page masthead and appearance control.
 * This file includes the complete dial-study-data.json object. All series
 * are indexed samples. There is no simulator, network request or tween.
 */
(() => {
  'use strict';
  const DATA = {
    "header": {
      "study": "The breeder's equation under governed selection: where the prediction holds and fails across selection-rule strength and observation noise in a synthetic genetic pool",
      "record": 25343125,
      "concept_doi": "10.5281/zenodo.23555154",
      "current_version_doi": "10.5281/zenodo.25343125",
      "note_on_ids": "The registry lists 25343125 as the current version record and 10.5281/zenodo.23555154 as the concept DOI.",
      "what_this_file_is": "The numbers behind the two figures and two tables of the paper above, taken from the study's own deposited result and conclusion files. The study is scenario S6 of the Biological Systems Modeling program. It has two tiers: the frozen tier, which tests the founder-anchored breeder's equation prediction, and the amended tier (Amendments A-S6 and A-S6b), which tests the variance-updated prediction. Both tiers are carried here.",
      "fields": "regime_map: design, thresholds, founder cohort medians, the nine grid cells with frozen and variance-updated predicted response, realized response, relative differences, consistency and drift labels, guard engagement, and final score, heterozygosity, and allele frequencies; and per-cell trajectories by generation (cumulative realized response with its interquartile band, cumulative frozen prediction, cumulative variance-updated prediction, selection differential, per-generation realized response, genetic score variance, and per-generation heritability)."
    },
    "regime_map": {
      "study": "Scenario S6: the dial. A regime map of breeder's equation fidelity across governance strength and observation noise.",
      "question": "Where does the breeder's equation prediction hold for governed selection, and where does it fail, across selection-rule strength and observation noise?",
      "design": {
        "founders_diploid": 400,
        "generations": 6,
        "replicates_per_cell": 30,
        "master_seed": 20261027,
        "governance_strength_lambda": [0.15, 0.55, 0.9],
        "observation_heritability_h2": [0.25, 0.5, 1.0],
        "noise_definition": "Fitness is evaluated on an observed score equal to the genetic panel score plus Gaussian noise. The noise standard deviation sigma is set from the founder cohort genetic score variance of the replicate: sigma squared equals Var_genetic times (1 minus h2) divided by h2. At h2 = 1.00, sigma is 0 and observation is noiseless. Lower h2 means more observation noise.",
        "selection_rule": "Parents are drawn with probability proportional to 1 plus lambda times the observed score.",
        "panel_loci": ["rs1805005", "rs1805006", "rs1805007", "rs1805008", "rs1805009"],
        "panel_source_frequencies": [0.117413, 0.009804, 0.074081, 0.077184, 0.018239],
        "panel_weights": [1.0, 2.0, 2.0, 2.0, 2.0],
        "founder_cohort_medians": {
          "mean_genetic_score": 0.9475,
          "genetic_score_variance": 1.526719,
          "expected_heterozygosity": 0.107564
        }
      },
      "thresholds": {
        "relative_tolerance_for_equation_consistency": 0.15,
        "drift_dominated_definition": "A cell is drift-dominated when the interquartile range of final mean genetic scores across replicates exceeds the median final gain."
      },
      "by_cell": [
        {
          "lambda": 0.15,
          "h2": 0.25,
          "sigma_median": 2.140127,
          "frozen_predicted_cumulative_response_median": 1.237694,
          "variance_updated_predicted_cumulative_response_median": 1.634918,
          "realized_cumulative_response_median": 1.5375,
          "relative_difference_frozen": 0.24223,
          "relative_difference_variance_updated": 0.059586,
          "equation_consistent_frozen": false,
          "equation_consistent_variance_updated": true,
          "excluded_from_consistency": false,
          "iqr_of_final_mean_genetic_score": 0.5375,
          "drift_dominated": false,
          "guard_engagement_replicate_generations": 28,
          "guard_engagement_of_replicate_generations": 180,
          "median_final_mean_genetic_score": 2.51,
          "median_final_expected_heterozygosity": 0.234524,
          "median_final_allele_frequencies": [0.220625, 0.028125, 0.215625, 0.22625, 0.048125]
        },
        {
          "lambda": 0.15,
          "h2": 0.5,
          "sigma_median": 1.235603,
          "frozen_predicted_cumulative_response_median": 1.340801,
          "variance_updated_predicted_cumulative_response_median": 1.560767,
          "realized_cumulative_response_median": 1.55875,
          "relative_difference_frozen": 0.162552,
          "relative_difference_variance_updated": 0.001292,
          "equation_consistent_frozen": false,
          "equation_consistent_variance_updated": true,
          "excluded_from_consistency": false,
          "iqr_of_final_mean_genetic_score": 0.4,
          "drift_dominated": false,
          "guard_engagement_replicate_generations": 0,
          "guard_engagement_of_replicate_generations": 180,
          "median_final_mean_genetic_score": 2.48375,
          "median_final_expected_heterozygosity": 0.22638,
          "median_final_allele_frequencies": [0.201875, 0.025625, 0.22125, 0.235, 0.046875]
        },
        {
          "lambda": 0.15,
          "h2": 1.0,
          "sigma_median": 0.0,
          "frozen_predicted_cumulative_response_median": 1.620625,
          "variance_updated_predicted_cumulative_response_median": 1.620625,
          "realized_cumulative_response_median": 1.5825,
          "relative_difference_frozen": 0.023525,
          "relative_difference_variance_updated": 0.023525,
          "equation_consistent_frozen": true,
          "equation_consistent_variance_updated": true,
          "excluded_from_consistency": false,
          "iqr_of_final_mean_genetic_score": 0.378125,
          "drift_dominated": false,
          "guard_engagement_replicate_generations": 0,
          "guard_engagement_of_replicate_generations": 180,
          "median_final_mean_genetic_score": 2.5875,
          "median_final_expected_heterozygosity": 0.230528,
          "median_final_allele_frequencies": [0.20375, 0.030625, 0.210625, 0.241875, 0.050625]
        },
        {
          "lambda": 0.55,
          "h2": 0.25,
          "sigma_median": 2.140127,
          "frozen_predicted_cumulative_response_median": 1.455893,
          "variance_updated_predicted_cumulative_response_median": 1.972306,
          "realized_cumulative_response_median": 2.00875,
          "relative_difference_frozen": 0.379738,
          "relative_difference_variance_updated": 0.018478,
          "equation_consistent_frozen": false,
          "equation_consistent_variance_updated": true,
          "excluded_from_consistency": false,
          "iqr_of_final_mean_genetic_score": 0.5,
          "drift_dominated": false,
          "guard_engagement_replicate_generations": 180,
          "guard_engagement_of_replicate_generations": 180,
          "median_final_mean_genetic_score": 2.95375,
          "median_final_expected_heterozygosity": 0.256581,
          "median_final_allele_frequencies": [0.233125, 0.030625, 0.2575, 0.28, 0.0575]
        },
        {
          "lambda": 0.55,
          "h2": 0.5,
          "sigma_median": 1.235603,
          "frozen_predicted_cumulative_response_median": 2.460957,
          "variance_updated_predicted_cumulative_response_median": 2.983635,
          "realized_cumulative_response_median": 3.08125,
          "relative_difference_frozen": 0.252054,
          "relative_difference_variance_updated": 0.032717,
          "equation_consistent_frozen": false,
          "equation_consistent_variance_updated": true,
          "excluded_from_consistency": false,
          "iqr_of_final_mean_genetic_score": 0.744375,
          "drift_dominated": false,
          "guard_engagement_replicate_generations": 177,
          "guard_engagement_of_replicate_generations": 180,
          "median_final_mean_genetic_score": 3.98875,
          "median_final_expected_heterozygosity": 0.315011,
          "median_final_allele_frequencies": [0.25, 0.0425, 0.373125, 0.375625, 0.094375]
        },
        {
          "lambda": 0.55,
          "h2": 1.0,
          "sigma_median": 0.0,
          "frozen_predicted_cumulative_response_median": 3.84125,
          "variance_updated_predicted_cumulative_response_median": 3.84125,
          "realized_cumulative_response_median": 3.7225,
          "relative_difference_frozen": 0.030914,
          "relative_difference_variance_updated": 0.030914,
          "equation_consistent_frozen": true,
          "equation_consistent_variance_updated": true,
          "excluded_from_consistency": false,
          "iqr_of_final_mean_genetic_score": 0.569375,
          "drift_dominated": false,
          "guard_engagement_replicate_generations": 0,
          "guard_engagement_of_replicate_generations": 180,
          "median_final_mean_genetic_score": 4.66125,
          "median_final_expected_heterozygosity": 0.330913,
          "median_final_allele_frequencies": [0.295, 0.056875, 0.4175, 0.41875, 0.091875]
        },
        {
          "lambda": 0.9,
          "h2": 0.25,
          "sigma_median": 2.140127,
          "frozen_predicted_cumulative_response_median": 1.411628,
          "variance_updated_predicted_cumulative_response_median": 1.931358,
          "realized_cumulative_response_median": 2.00125,
          "relative_difference_frozen": 0.417689,
          "relative_difference_variance_updated": 0.036188,
          "equation_consistent_frozen": false,
          "equation_consistent_variance_updated": true,
          "excluded_from_consistency": false,
          "iqr_of_final_mean_genetic_score": 0.405,
          "drift_dominated": false,
          "guard_engagement_replicate_generations": 180,
          "guard_engagement_of_replicate_generations": 180,
          "median_final_mean_genetic_score": 2.94625,
          "median_final_expected_heterozygosity": 0.258692,
          "median_final_allele_frequencies": [0.25, 0.031875, 0.24125, 0.255625, 0.048125]
        },
        {
          "lambda": 0.9,
          "h2": 0.5,
          "sigma_median": 1.235603,
          "frozen_predicted_cumulative_response_median": 2.419422,
          "variance_updated_predicted_cumulative_response_median": 2.994343,
          "realized_cumulative_response_median": 3.03375,
          "relative_difference_frozen": 0.253915,
          "relative_difference_variance_updated": 0.01316,
          "equation_consistent_frozen": false,
          "equation_consistent_variance_updated": true,
          "excluded_from_consistency": false,
          "iqr_of_final_mean_genetic_score": 0.543125,
          "drift_dominated": false,
          "guard_engagement_replicate_generations": 180,
          "guard_engagement_of_replicate_generations": 180,
          "median_final_mean_genetic_score": 3.9625,
          "median_final_expected_heterozygosity": 0.307747,
          "median_final_allele_frequencies": [0.250625, 0.054375, 0.365, 0.373125, 0.090625]
        },
        {
          "lambda": 0.9,
          "h2": 1.0,
          "sigma_median": 0.0,
          "frozen_predicted_cumulative_response_median": 4.223125,
          "variance_updated_predicted_cumulative_response_median": 4.223125,
          "realized_cumulative_response_median": 4.22125,
          "relative_difference_frozen": 0.000444,
          "relative_difference_variance_updated": 0.000444,
          "equation_consistent_frozen": true,
          "equation_consistent_variance_updated": true,
          "excluded_from_consistency": false,
          "iqr_of_final_mean_genetic_score": 0.75875,
          "drift_dominated": false,
          "guard_engagement_replicate_generations": 0,
          "guard_engagement_of_replicate_generations": 180,
          "median_final_mean_genetic_score": 5.1025,
          "median_final_expected_heterozygosity": 0.353208,
          "median_final_allele_frequencies": [0.29625, 0.071875, 0.491875, 0.476875, 0.12875]
        }
      ],
      "trajectories_by_cell": {
        "lam0.15_h20.25": {
          "lambda": 0.15,
          "h2": 0.25,
          "generations": [0, 1, 2, 3, 4, 5, 6],
          "cumulative_realized_response_median": [0.0, 0.185, 0.46625, 0.695, 0.98125, 1.25375, 1.5375],
          "cumulative_realized_response_q1": [0.0, 0.130625, 0.348125, 0.605, 0.858125, 1.1025, 1.41875],
          "cumulative_realized_response_q3": [0.0, 0.234375, 0.520625, 0.84875, 1.12625, 1.525, 1.955625],
          "cumulative_frozen_predicted_response_median": [0.0, 0.200123, 0.397071, 0.602055, 0.804818, 1.004485, 1.237694],
          "cumulative_variance_updated_predicted_response_median": [0.0, 0.200123, 0.426142, 0.703622, 0.97965, 1.300301, 1.634918],
          "median_selection_differential_S_by_generation": [0.800492, 0.828195, 0.798909, 0.836136, 0.81747, 0.864381],
          "median_realized_response_R_by_generation": [0.185, 0.2525, 0.28375, 0.28875, 0.3025, 0.3325],
          "median_genetic_score_variance_by_generation": [1.526719, 1.765822, 2.129347, 2.436934, 2.770975, 2.991719],
          "median_per_generation_heritability_by_generation": [0.25, 0.280553, 0.322186, 0.351625, 0.370182, 0.385478],
          "note_on_generations": "Selection differential, realized response, genetic score variance, and per-generation heritability are indexed by generation 1 to 6. The cumulative series are indexed by generation 0 to 6 and start at 0."
        },
        "lam0.15_h20.50": {
          "lambda": 0.15,
          "h2": 0.5,
          "generations": [0, 1, 2, 3, 4, 5, 6],
          "cumulative_realized_response_median": [0.0, 0.19625, 0.43375, 0.70625, 0.9575, 1.25, 1.55875],
          "cumulative_realized_response_q1": [0.0, 0.17, 0.385, 0.60125, 0.87, 1.13875, 1.4425],
          "cumulative_realized_response_q3": [0.0, 0.235, 0.524375, 0.8025, 1.03875, 1.4075, 1.78125],
          "cumulative_frozen_predicted_response_median": [0.0, 0.202504, 0.41887, 0.639309, 0.874377, 1.109952, 1.340801],
          "cumulative_variance_updated_predicted_response_median": [0.0, 0.202504, 0.440441, 0.703286, 0.981908, 1.254568, 1.560767],
          "median_selection_differential_S_by_generation": [0.405007, 0.443087, 0.434079, 0.4624, 0.468254, 0.480692],
          "median_realized_response_R_by_generation": [0.19625, 0.23125, 0.26125, 0.27125, 0.27875, 0.31875],
          "median_genetic_score_variance_by_generation": [1.526719, 1.773269, 2.119847, 2.457784, 2.660387, 2.841497],
          "median_per_generation_heritability_by_generation": [0.5, 0.543085, 0.579728, 0.618193, 0.639602, 0.651273],
          "note_on_generations": "Selection differential, realized response, genetic score variance, and per-generation heritability are indexed by generation 1 to 6. The cumulative series are indexed by generation 0 to 6 and start at 0."
        },
        "lam0.15_h21.00": {
          "lambda": 0.15,
          "h2": 1.0,
          "generations": [0, 1, 2, 3, 4, 5, 6],
          "cumulative_realized_response_median": [0.0, 0.1575, 0.40125, 0.68625, 0.94625, 1.32875, 1.5825],
          "cumulative_realized_response_q1": [0.0, 0.123125, 0.318125, 0.55125, 0.85625, 1.175, 1.463125],
          "cumulative_realized_response_q3": [0.0, 0.2375, 0.53, 0.773125, 1.089375, 1.433125, 1.8225],
          "cumulative_frozen_predicted_response_median": [0.0, 0.19375, 0.436875, 0.69625, 1.014375, 1.334375, 1.620625],
          "cumulative_variance_updated_predicted_response_median": [0.0, 0.19375, 0.436875, 0.69625, 1.014375, 1.334375, 1.620625],
          "median_selection_differential_S_by_generation": [0.19375, 0.238125, 0.27, 0.2875, 0.325, 0.31375],
          "median_realized_response_R_by_generation": [0.1575, 0.22875, 0.26375, 0.27625, 0.355, 0.30875],
          "median_genetic_score_variance_by_generation": [1.526719, 1.786544, 2.104609, 2.431375, 2.663919, 3.114438],
          "median_per_generation_heritability_by_generation": [1.0, 1.0, 1.0, 1.0, 1.0, 1.0],
          "note_on_generations": "Selection differential, realized response, genetic score variance, and per-generation heritability are indexed by generation 1 to 6. The cumulative series are indexed by generation 0 to 6 and start at 0."
        },
        "lam0.55_h20.25": {
          "lambda": 0.55,
          "h2": 0.25,
          "generations": [0, 1, 2, 3, 4, 5, 6],
          "cumulative_realized_response_median": [0.0, 0.245, 0.5275, 0.84375, 1.16625, 1.59125, 2.00875],
          "cumulative_realized_response_q1": [0.0, 0.205625, 0.47, 0.74, 1.011875, 1.33125, 1.74875],
          "cumulative_realized_response_q3": [0.0, 0.28875, 0.57625, 0.97625, 1.34125, 1.7825, 2.2325],
          "cumulative_frozen_predicted_response_median": [0.0, 0.212987, 0.454506, 0.695592, 0.94377, 1.194866, 1.455893],
          "cumulative_variance_updated_predicted_response_median": [0.0, 0.212987, 0.483522, 0.815417, 1.153397, 1.549485, 1.972306],
          "median_selection_differential_S_by_generation": [0.851947, 0.938311, 0.958397, 0.942894, 0.978879, 1.002274],
          "median_realized_response_R_by_generation": [0.245, 0.27125, 0.2925, 0.32875, 0.39125, 0.405],
          "median_genetic_score_variance_by_generation": [1.526719, 1.890997, 2.233959, 2.700888, 2.947422, 3.124119],
          "median_per_generation_heritability_by_generation": [0.25, 0.299242, 0.329265, 0.364257, 0.386413, 0.398586],
          "note_on_generations": "Selection differential, realized response, genetic score variance, and per-generation heritability are indexed by generation 1 to 6. The cumulative series are indexed by generation 0 to 6 and start at 0."
        },
        "lam0.55_h20.50": {
          "lambda": 0.55,
          "h2": 0.5,
          "generations": [0, 1, 2, 3, 4, 5, 6],
          "cumulative_realized_response_median": [0.0, 0.37875, 0.83, 1.35875, 1.9525, 2.5225, 3.08125],
          "cumulative_realized_response_q1": [0.0, 0.325625, 0.72125, 1.275625, 1.77, 2.26, 2.825625],
          "cumulative_realized_response_q3": [0.0, 0.411875, 0.958125, 1.504375, 2.08125, 2.833125, 3.499375],
          "cumulative_frozen_predicted_response_median": [0.0, 0.343962, 0.739649, 1.149415, 1.565771, 2.015601, 2.460957],
          "cumulative_variance_updated_predicted_response_median": [0.0, 0.343962, 0.802781, 1.284907, 1.843936, 2.44667, 2.983635],
          "median_selection_differential_S_by_generation": [0.687924, 0.78679, 0.810576, 0.820621, 0.905245, 0.834212],
          "median_realized_response_R_by_generation": [0.37875, 0.45375, 0.53875, 0.55125, 0.6175, 0.605],
          "median_genetic_score_variance_by_generation": [1.526719, 1.993447, 2.522422, 2.924359, 3.159088, 3.265875],
          "median_per_generation_heritability_by_generation": [0.5, 0.565812, 0.625068, 0.668383, 0.687089, 0.691873],
          "note_on_generations": "Selection differential, realized response, genetic score variance, and per-generation heritability are indexed by generation 1 to 6. The cumulative series are indexed by generation 0 to 6 and start at 0."
        },
        "lam0.55_h21.00": {
          "lambda": 0.55,
          "h2": 1.0,
          "generations": [0, 1, 2, 3, 4, 5, 6],
          "cumulative_realized_response_median": [0.0, 0.55375, 1.20125, 1.925, 2.5925, 3.27, 3.7225],
          "cumulative_realized_response_q1": [0.0, 0.483125, 1.08, 1.71375, 2.345, 2.955, 3.5275],
          "cumulative_realized_response_q3": [0.0, 0.5975, 1.29, 2.04375, 2.7775, 3.4175, 4.076875],
          "cumulative_frozen_predicted_response_median": [0.0, 0.546875, 1.20375, 1.91, 2.640625, 3.281875, 3.84125],
          "cumulative_variance_updated_predicted_response_median": [0.0, 0.546875, 1.20375, 1.91, 2.640625, 3.281875, 3.84125],
          "median_selection_differential_S_by_generation": [0.546875, 0.668125, 0.69625, 0.683125, 0.65125, 0.53625],
          "median_realized_response_R_by_generation": [0.55375, 0.65375, 0.675, 0.67125, 0.65625, 0.545],
          "median_genetic_score_variance_by_generation": [1.526719, 2.161934, 2.818697, 3.258559, 3.320338, 3.273659],
          "median_per_generation_heritability_by_generation": [1.0, 1.0, 1.0, 1.0, 1.0, 1.0],
          "note_on_generations": "Selection differential, realized response, genetic score variance, and per-generation heritability are indexed by generation 1 to 6. The cumulative series are indexed by generation 0 to 6 and start at 0."
        },
        "lam0.90_h20.25": {
          "lambda": 0.9,
          "h2": 0.25,
          "generations": [0, 1, 2, 3, 4, 5, 6],
          "cumulative_realized_response_median": [0.0, 0.205, 0.50625, 0.7975, 1.19125, 1.5625, 2.00125],
          "cumulative_realized_response_q1": [0.0, 0.17625, 0.4175, 0.701875, 0.9875, 1.374375, 1.68125],
          "cumulative_realized_response_q3": [0.0, 0.256875, 0.583125, 0.943125, 1.291875, 1.7025, 2.1325],
          "cumulative_frozen_predicted_response_median": [0.0, 0.212413, 0.454523, 0.674566, 0.918751, 1.176291, 1.411628],
          "cumulative_variance_updated_predicted_response_median": [0.0, 0.212413, 0.484647, 0.78608, 1.130065, 1.515454, 1.931358],
          "median_selection_differential_S_by_generation": [0.849651, 0.942522, 0.960186, 0.945612, 0.973244, 1.003613],
          "median_realized_response_R_by_generation": [0.205, 0.2525, 0.305, 0.315, 0.3625, 0.41],
          "median_genetic_score_variance_by_generation": [1.526719, 1.880634, 2.229575, 2.634297, 2.896384, 3.452922],
          "median_per_generation_heritability_by_generation": [0.25, 0.284241, 0.325582, 0.366978, 0.394422, 0.426937],
          "note_on_generations": "Selection differential, realized response, genetic score variance, and per-generation heritability are indexed by generation 1 to 6. The cumulative series are indexed by generation 0 to 6 and start at 0."
        },
        "lam0.90_h20.50": {
          "lambda": 0.9,
          "h2": 0.5,
          "generations": [0, 1, 2, 3, 4, 5, 6],
          "cumulative_realized_response_median": [0.0, 0.36875, 0.775, 1.24875, 1.83625, 2.385, 3.03375],
          "cumulative_realized_response_q1": [0.0, 0.33625, 0.693125, 1.149375, 1.675625, 2.175625, 2.724375],
          "cumulative_realized_response_q3": [0.0, 0.399375, 0.906875, 1.4025, 1.96875, 2.671875, 3.26875],
          "cumulative_frozen_predicted_response_median": [0.0, 0.364791, 0.744466, 1.159735, 1.558416, 1.992371, 2.419422],
          "cumulative_variance_updated_predicted_response_median": [0.0, 0.364791, 0.787772, 1.307661, 1.817469, 2.404027, 2.994343],
          "median_selection_differential_S_by_generation": [0.729581, 0.767583, 0.775925, 0.825138, 0.823278, 0.812224],
          "median_realized_response_R_by_generation": [0.36875, 0.42, 0.48375, 0.53625, 0.59125, 0.53875],
          "median_genetic_score_variance_by_generation": [1.526719, 2.017688, 2.449997, 2.759734, 3.155122, 3.269219],
          "median_per_generation_heritability_by_generation": [0.5, 0.563681, 0.608461, 0.647646, 0.67451, 0.68742],
          "note_on_generations": "Selection differential, realized response, genetic score variance, and per-generation heritability are indexed by generation 1 to 6. The cumulative series are indexed by generation 0 to 6 and start at 0."
        },
        "lam0.90_h21.00": {
          "lambda": 0.9,
          "h2": 1.0,
          "generations": [0, 1, 2, 3, 4, 5, 6],
          "cumulative_realized_response_median": [0.0, 0.7425, 1.56125, 2.37875, 3.1425, 3.62125, 4.22125],
          "cumulative_realized_response_q1": [0.0, 0.675, 1.445625, 2.271875, 2.959375, 3.454375, 3.890625],
          "cumulative_realized_response_q3": [0.0, 0.825, 1.7075, 2.526875, 3.335, 4.0525, 4.624375],
          "cumulative_frozen_predicted_response_median": [0.0, 0.7225, 1.566875, 2.435, 3.099375, 3.6575, 4.223125],
          "cumulative_variance_updated_predicted_response_median": [0.0, 0.7225, 1.566875, 2.435, 3.099375, 3.6575, 4.223125],
          "median_selection_differential_S_by_generation": [0.7225, 0.841875, 0.848125, 0.74125, 0.56625, 0.529375],
          "median_realized_response_R_by_generation": [0.7425, 0.83375, 0.80375, 0.73375, 0.58125, 0.51125],
          "median_genetic_score_variance_by_generation": [1.526719, 2.386819, 2.990734, 3.138047, 3.135134, 3.128],
          "median_per_generation_heritability_by_generation": [1.0, 1.0, 1.0, 1.0, 1.0, 1.0],
          "note_on_generations": "Selection differential, realized response, genetic score variance, and per-generation heritability are indexed by generation 1 to 6. The cumulative series are indexed by generation 0 to 6 and start at 0."
        }
      },
      "headline": {
        "frozen_tier": "In the noiseless column (h2 = 1.00) the realized response matches the founder-anchored prediction to within 0.0 to 3.1 percent at every governance strength, and all three cells are equation-consistent. In every noisy cell the realized response exceeds the prediction, by 16.3 to 41.8 percent, and no noisy cell is equation-consistent. No cell is drift-dominated and no cell was excluded.",
        "variance_updated_tier": "Under the variance-updated prediction, which replaces the founder-anchored h2 with the per-generation heritability from the cohort genetic score variance, all nine cells are equation-consistent, with relative differences of 0.0 to 6.0 percent. The noisy cells reconcile to within 0.1 to 6.0 percent.",
        "reading": "The founder-anchored prediction holds only where observation is noiseless. Where observation is noisy it understates the response, and tracking heritability as it moves with the cohort variance restores the prediction across the whole grid."
      }
    }
  };

  const study = DATA.regime_map;
  const design = study.design;
  const rows = design.governance_strength_lambda;
  const cols = design.observation_heritability_h2;
  const cells = study.by_cell;
  const paths = Object.values(study.trajectories_by_cell);
  const generations = paths[0].generations;
  const limit = study.thresholds.relative_tolerance_for_equation_consistency;
  const maxDiff = Math.max(...cells.flatMap(c =>
    [c.relative_difference_frozen, c.relative_difference_variance_updated]));
  const cellAt = (r, c) => cells.find(d => d.lambda === rows[r] && d.h2 === cols[c]);
  const seriesFor = cell => paths.find(d => d.lambda === cell.lambda && d.h2 === cell.h2);
  const fixed = n => n.toFixed(2);
  const number = n => String(n);
  // The supplied differences have at most six decimal places. Shifting
  // the decimal point preserves every digit, including values below 1%.
  function pct(n) {
    const [whole, fraction = ''] = String(n).split('.');
    const digits = fraction.padEnd(2, '0');
    const rest = digits.slice(2).replace(/0+$/, '');
    return String(Number(whole + digits.slice(0, 2))) + (rest ? '.' + rest : '') + '%';
  }
  const tiers = [
    { key: 'frozen', label: 'Founder-anchored', cls: 'founder',
      prediction: 'frozen_predicted_cumulative_response_median',
      track: 'cumulative_frozen_predicted_response_median' },
    { key: 'variance_updated', label: 'Variance-updated', cls: 'updated',
      prediction: 'variance_updated_predicted_cumulative_response_median',
      track: 'cumulative_variance_updated_predicted_response_median' }
  ];
  const readings = [
    ['Selection differential', 'median_selection_differential_S_by_generation'],
    ['Realized response', 'median_realized_response_R_by_generation'],
    ['Genetic score variance', 'median_genetic_score_variance_by_generation'],
    ['Heritability', 'median_per_generation_heritability_by_generation']
  ];
  const css = `
    :host { display:block; width:100%; min-width:0; font-size:16px; text-align:left }
    *,:before,:after { box-sizing:border-box }
    [hidden] { display:none !important }
    .study {
      --sans:plexsans,"IBM Plex Sans",Inter,system-ui,-apple-system,"Segoe UI",Arial,sans-serif;
      --mono:plexmono,"IBM Plex Mono","SFMono-Regular",Consolas,"Liberation Mono",monospace;
      --bg:#fff; --ink:#101622; --sub:#525d6c; --rule:#d2d9e2; --fine:#e2e7ee;
      --blue:#154ee6; --orange:#ad4a06; --copper:#d7641c;
      --rail:#e7ebf1; --well:#f5f7fa; --soft:#edf3ff; --shade:#2160e820;
      --handle:#fff; --ink2:#303e50;
      color-scheme:light; container:dial / inline-size;
      font:400 16px/1.4 var(--sans); font-variant-numeric:tabular-nums;
      letter-spacing:0; text-transform:none; text-align:left; background:var(--bg);
      color:var(--ink); width:100%; min-width:0; isolation:isolate;
      -webkit-font-smoothing:antialiased; -webkit-text-size-adjust:100%;
    }
    .study[data-mode=dark] {
      --bg:#101112; --ink:#f4f5f8; --sub:#b1bbc9; --rule:#38414d; --fine:#2b333d;
      --blue:#8eafff; --orange:#ffad73; --copper:#f5a563;
      --rail:#303640; --well:#191c21; --soft:#182644; --shade:#87aeff3a;
      --handle:#2a323f; --ink2:#e1e6ef;
      color-scheme:dark;
    }
    h1,h2,h3,p,ol,dl,dt,dd,figure,figcaption { margin:0; padding:0; font:inherit }
    b,strong { font-weight:600 }
    svg { display:block; overflow:visible; flex:none }
    button { margin:0; min-width:0; padding:0; background:none; color:inherit; border:0;
      border-radius:0; appearance:none; font:inherit; letter-spacing:inherit; text-align:inherit;
      cursor:pointer; -webkit-tap-highlight-color:transparent; touch-action:manipulation }
    button:focus-visible,summary:focus-visible { outline:3px solid var(--blue); outline-offset:3px;
      z-index:4; position:relative }
    button:disabled { opacity:.34; cursor:default }
    .sr { position:absolute; inline-size:1px; block-size:1px; padding:0; overflow:hidden;
      clip-path:inset(50%); white-space:nowrap; border:0; margin:-1px }
    .mast,.brand,.mark,.tabs,.nav,.tab,.how,.control,.dial-label,.slots,
    .legend,.tag,.map-key,.pair,.result-title,.outcome,.reading,.guard,.by-step,
    .plot-head,.stepper,.meta,.note,.plot-key,.step-btn,.study-info,.appearance {
      display:flex; align-items:center
    }
    .mast,.nav,.map-key,.pair,.result-title,.reading,.guard,.by-step,.plot-head,
    .study-info { justify-content:space-between }
    .mast { margin-bottom:17px; gap:8px }
    .brand { gap:12px; font-size:14px; font-weight:600; line-height:1 }
    .mark { gap:8px; font-weight:700; letter-spacing:.015em; font-size:16px }
    .mark svg { color:var(--blue) }
    .brand-sub { border-left:1px solid var(--rule); padding:2px 0 2px 12px;
      font:500 12px/1.2 var(--mono); color:var(--sub); letter-spacing:.04em }
    .appearance { justify-content:center; width:36px; height:36px; border:1px solid var(--rule);
      color:var(--ink2); border-radius:50% }
    .appearance:hover,.step-btn:enabled:hover { background:var(--well); color:var(--blue); border-color:var(--blue) }
    h1,h2.title { font-size:clamp(26px,3.95cqi,43px); line-height:1.12; font-weight:600;
      letter-spacing:-.042em; text-wrap:balance }
    h2.title { font-size:clamp(23px,3.6cqi,32px) }
    .meta { font-size:15px; color:var(--sub); gap:4px 0; flex-wrap:wrap; margin-top:9px }
    .meta span+span:before { content:'·'; padding:0 10px; color:var(--sub) }
    .nav { margin-top:21px; border-bottom:1px solid var(--rule); gap:8px }
    .tabs { gap:26px; min-width:0 }
    .tab,.how { gap:8px; min-height:48px; line-height:1.2 }
    .tab { color:var(--sub); position:relative; font-size:16px; font-weight:500; padding:10px 1px 12px }
    .tab[aria-selected=true] { color:var(--blue); font-weight:600 }
    .tab[aria-selected=true]:after { position:absolute; content:''; bottom:-1px; left:0; right:0;
      background:var(--blue); height:3px; border-radius:2px 2px 0 0 }
    .how { color:var(--sub); font-size:14px; padding:6px 0 8px 6px }
    .tab:hover,.how:hover,.how[aria-expanded=true] { color:var(--blue) }
    .guide { display:grid; grid-template-columns:1fr 1fr; gap:14px 30px;
      background:var(--well); padding:18px 20px; border-bottom:1px solid var(--rule);
      font-size:14px; color:var(--sub); line-height:1.5 }
    .guide b { color:var(--ink) }
    .controls { display:grid; grid-template-columns:1fr 1fr; padding:20px 0;
      border-bottom:1px solid var(--rule); align-items:stretch }
    .control { gap:clamp(10px,1.55cqi,20px); justify-content:space-between; min-width:0 }
    .control:first-child { padding-right:clamp(14px,2.6cqi,33px) }
    .control+.control { border-left:1px solid var(--rule); padding-left:clamp(14px,2.6cqi,33px) }
    .dial-label { gap:11px; min-width:0 }
    .dial-icon { display:grid; place-items:center; width:48px; height:48px; flex:none; border-radius:50%;
      position:relative; touch-action:none; cursor:grab; user-select:none }
    .dial-icon:active { cursor:grabbing }
    .dial-icon svg { width:100%; height:100% }
    .dial-heading { text-wrap:balance; font-size:15px; font-weight:600; letter-spacing:-.012em; line-height:1.28 }
    .dial-heading em { color:var(--sub); font-style:normal; font-weight:400; white-space:nowrap }
    .dial-note { text-wrap:pretty; font-size:13px; color:var(--sub); margin-top:4px; line-height:1.3 }
    .slots { flex:none; border-radius:6px; background:var(--well); border:1px solid var(--rule); padding:3px }
    .slot { font:500 15px/1 var(--mono); height:35px; min-width:clamp(51px,5.55cqi,64px);
      text-align:center; color:var(--sub); border-radius:4px }
    .slot:hover { color:var(--blue); background:var(--soft) }
    .slot[aria-checked=true] { background:var(--blue); color:var(--bg); font-weight:600 }
    .slot:focus-visible { outline-offset:2px }
    .scene { display:grid; grid-template-columns:minmax(0,1.73fr) minmax(320px,1fr);
      gap:clamp(18px,2.9cqi,38px); margin:24px 0 21px; align-items:stretch }
    .figure { min-width:0; display:flex; flex-direction:column }
    .view-head { font-size:19px; font-weight:600; line-height:1.25; letter-spacing:-.026em }
    .map-key { gap:10px; flex-wrap:wrap; min-height:26px }
    .legend,.plot-key { font-size:13px; font-weight:500; gap:8px 16px; flex-wrap:wrap }
    .tag { gap:6px; line-height:1.28; white-space:nowrap }
    .founder { color:var(--orange) }
    .updated { color:var(--blue) }
    .tag svg { flex:none }
    .map-area { display:grid; grid-template-columns:24px 52px minmax(0,1fr);
      grid-template-rows:repeat(3,1fr) auto auto; margin-top:16px; flex:1 }
    .y-label { writing-mode:vertical-rl; transform:rotate(180deg); align-self:center;
      justify-self:start; grid-row:1/4; grid-column:1; text-align:center }
    .x-label,.y-label,.gen-label { font-size:14px; font-weight:500; line-height:1.2;
      color:var(--ink2) }
    .ylabel { grid-column:2; align-self:center; text-align:right; margin-right:14px }
    .ylabel,.x-numbers,.g-number { font:500 14px/1.15 var(--mono); color:var(--sub) }
    .axis-on { color:var(--blue); font-weight:700 }
    .matrix { grid-row:1/4; grid-column:3; display:grid; grid-template-columns:repeat(3,minmax(0,1fr));
      gap:8px; grid-template-rows:repeat(3,1fr) }
    .cell { background:var(--well); border-radius:8px; position:relative; display:flex;
      flex-direction:column; gap:7px; justify-content:center; align-items:center;
      padding:11px 4px; box-shadow:inset 0 0 0 1px var(--fine) }
    .cell:hover { background:var(--soft); box-shadow:inset 0 0 0 1px var(--blue) }
    .cell[aria-checked=true] { background:var(--soft); box-shadow:inset 0 0 0 2px var(--blue) }
    .cell[aria-checked=true]:after { content:''; position:absolute; top:8px; right:8px;
      width:7px; height:7px; border-radius:50%; background:var(--blue) }
    .gauge { display:block; width:clamp(91px,10.9cqi,127px); max-width:86%; height:auto; overflow:visible }
    .pair { justify-content:center; gap:clamp(6px,1.05cqi,14px); font:600 clamp(11px,1.18cqi,13px)/1.1 var(--mono) }
    .x-numbers { grid-column:3; grid-row:4; display:grid; grid-template-columns:repeat(3,1fr); gap:8px;
      text-align:center; margin-top:12px }
    .x-label { grid-row:5; grid-column:3; justify-self:center; padding-top:7px }
    .panel { border-left:1px solid var(--rule); padding-left:clamp(18px,2.9cqi,38px);
      display:flex; flex-direction:column; min-width:0 }
    .panel-intro { color:var(--sub); font-size:14px; margin-top:4px }
    .actual { justify-content:space-between; display:flex; align-items:baseline; gap:8px;
      padding:16px 0 13px; font-size:16px; font-weight:500 }
    .actual strong { font:500 clamp(27px,3.1cqi,36px)/1 var(--mono); letter-spacing:-.04em }
    .result { flex:1; padding:14px 0; border-top:1px solid var(--fine); display:flex;
      flex-direction:column; justify-content:center }
    .result-title { flex-wrap:wrap; gap:6px; margin-bottom:7px; font-size:15px; font-weight:600 }
    .outcome { font-size:13px; font-weight:500; gap:4px; color:var(--ink2) }
    .reading,.guard { gap:8px; font-size:14px; color:var(--sub); line-height:1.45 }
    .reading+.reading { margin-top:4px }
    .reading dd { font:500 16px/1.35 var(--mono); color:var(--ink); letter-spacing:-.02em; white-space:nowrap }
    .guard-box { border-top:1px solid var(--fine); padding-top:14px }
    .guard { font-size:15px; font-weight:600; color:var(--ink); flex-wrap:wrap }
    .guard dd { font:600 17px/1.4 var(--mono); white-space:nowrap }
    .guard dd span { color:var(--sub); font-size:14px; font-weight:400 }
    .guard-text { color:var(--sub); font-size:13px; line-height:1.4; margin-top:3px }
    .note { gap:12px; align-items:flex-start; font-size:15px; border-top:1px solid var(--rule);
      padding:16px 0 2px; color:var(--ink2); line-height:1.52 }
    .note svg { margin-top:3px; color:var(--blue) }
    .study-info { gap:4px 18px; flex-wrap:wrap; margin-top:19px;
      font:400 12px/1.45 var(--mono); color:var(--sub); overflow-wrap:anywhere }

    /* Every generation has its own column. Only the vertical coordinate encodes response. */
    .stepper { gap:9px }
    .step-btn { width:34px; height:34px; justify-content:center; border:1px solid var(--rule);
      border-radius:5px; color:var(--ink2) }
    .step-label { font:500 14px/1.35 var(--mono); color:var(--ink2); white-space:nowrap }
    .plot-key { gap:8px 15px; margin:14px 0 2px; font-size:13px }
    .chart { min-height:286px; flex:1; position:relative; display:flex;
      flex-direction:column; margin:14px 0 0 56px }
    .plot { display:grid; position:relative; flex:1; isolation:isolate }
    .guides { position:absolute; inset:14px 0 14px; pointer-events:none; z-index:-1 }
    .guide-line { border-top:1px solid var(--fine); position:absolute; width:100%; left:0 }
    .guide-line:first-child { border-color:var(--rule) }
    .guide-line span { position:absolute; font:400 13px/1 var(--mono); text-align:right;
      width:35px; left:-46px; top:0; transform:translateY(-50%); color:var(--sub) }
    .slice { position:relative; height:100%; display:block; width:100%; border-radius:6px;
      padding:0; isolation:isolate }
    .slice:hover { box-shadow:inset 0 0 0 1px var(--rule) }
    .slice[aria-checked=true]:before { display:block; content:''; position:absolute;
      inset:0 3px; background:var(--shade); border-radius:6px; z-index:-1 }
    .samples { position:absolute; inset:14px 0 14px; pointer-events:none }
    .band { position:absolute; left:50%; transform:translateX(-50%); width:min(43%,32px);
      background:var(--shade); border-top:1px solid var(--sub); border-bottom:1px solid var(--sub) }
    .pt { position:absolute; left:50%; transform:translate(-50%,50%) }
    .pt.real { display:block; width:13px; height:13px; border:2px solid var(--bg);
      background:var(--ink); border-radius:50% }
    .pt.founder { left:calc(50% - min(29%,23px)); color:var(--copper) }
    .pt.updated { left:calc(50% + min(29%,23px)) }
    .g-number { display:flex; align-items:center; justify-content:center; position:absolute;
      left:50%; top:calc(100% + 4px); transform:translateX(-50%); width:34px;
      height:31px; border-radius:4px; pointer-events:auto }
    .slice[aria-checked=true] .g-number { background:var(--blue); color:var(--bg); font-weight:600 }
    .slice:focus-visible .g-number { outline:2px solid var(--blue); outline-offset:2px }
    .gen-label { text-align:center; padding-top:45px }
    .by-step { margin:0 0 12px }
    .generation-panel .reading { padding:3px 0 }
    .generation-panel .reading+.reading { margin-top:3px }
    .generation-panel .reading dt { display:flex; gap:7px; align-items:center }
    .generation-panel .reading dt svg { flex:none }
    .generation-panel .quartiles { align-items:baseline; flex-wrap:wrap; gap:3px 6px;
      margin-top:5px; padding-top:9px; border-top:1px dashed var(--rule) }
    .generation-panel .quartiles dd { font-size:14px }
    .generation-panel .secondary { margin-top:17px; padding-top:16px; border-top:1px solid var(--rule) }
    .generation-panel .secondary h3 { font-size:16px; margin-bottom:9px; font-weight:600 }
    .baseline { margin-top:9px; color:var(--sub); font-size:13px }
    .plot-caption { color:var(--sub); font-size:13px; text-align:center; margin:10px 0 0 }
    .map-scale { display:flex; justify-content:space-between; gap:6px 18px; color:var(--sub);
      font-size:13px; line-height:1.3; margin-top:9px; flex-wrap:wrap }
    .scale-limit { display:flex; gap:6px; align-items:center }
    .scale-limit:before { content:''; display:block; height:12px; width:2px;
      background:var(--ink2); transform:rotate(-22deg); margin-left:2px }
    @container dial (max-width: 1010px) {
      .control { gap:10px }
      .dial-label { gap:7px }
      .dial-icon { width:41px; height:41px }
      .slot { min-width:48px; font-size:14px }
      .cell { padding:11px 2px }
      .pair { gap:7px; font-size:11px }
      .legend { gap:8px 12px }
      .result-title { font-size:14px }
      .map-area { grid-template-columns:20px 49px minmax(0,1fr) }
      .ylabel { margin-right:10px }
      .matrix,.x-numbers { gap:6px }
      .scene { gap:21px }
      .panel { padding-left:21px }
    }
    @container dial (min-width: 740px) and (max-width: 909px) {
      .control { flex-wrap:wrap; column-gap:8px; align-content:space-between }
      .dial-label { width:100%; gap:12px }
      .slots { width:100% }
      .slot { flex:1 }
      .controls { padding:15px 0 }
      .scene { grid-template-columns:minmax(0,1fr) 292px; gap:16px; margin-top:20px }
      .panel { padding-left:16px }
      .pair { flex-direction:column; font-size:12px; gap:3px }
      .map-key { flex-direction:column; align-items:flex-start; gap:6px }
      .map-scale { gap:5px 10px; font-size:12px }
      .view-head { font-size:18px }
      .result-title { gap:4px }
      .result-title .tag { gap:4px }
      .plot-head { flex-wrap:wrap; gap:9px }
    }
    @container dial (max-width:739px) {
      .mast { margin-bottom:12px }
      .meta { font-size:14px }
      .nav { margin-top:13px }
      .tabs { gap:18px }
      .tab { font-size:15px }
      .controls { padding:14px 0 }
      .control { flex-direction:column; align-items:stretch }
      .dial-label { gap:9px }
      .slot { flex:1; min-width:0 }
      .scene { grid-template-columns:minmax(0,1fr); gap:22px; margin:19px 0 16px }
      .panel { padding:17px 0 0; border:0; border-top:1px solid var(--rule) }
      .map-summary { display:grid; grid-template-columns:1fr 1fr; gap:0 24px; align-items:start }
      .panel-heading,.actual,.guard-box { grid-column:1 / -1 }
      .result { width:100% }
      .result-title { min-height:40px; flex-direction:column; align-items:flex-start; gap:3px }
      .actual { padding:12px 0 }
      .actual strong { font-size:25px }
      .gauge { width:clamp(84px,18cqi,117px) }
      .cell { padding-block:11px }
      .pair { font-size:clamp(11px,1.9cqi,13px) }
      .reading { font-size:14px }
      .reading dd { font-size:15px }
      .plot-key { gap:8px 15px }
      .generation-panel { display:grid; grid-template-columns:1fr 1fr; gap:22px }
      .generation-panel .secondary { padding:0; border:0; margin:0 }
      .generation-panel .secondary h3 { font-size:18px; line-height:1.25; margin-bottom:12px }
      .note { font-size:14px; gap:9px; padding-top:13px }
      .study-info { margin-top:12px }
      .guide { grid-template-columns:1fr; gap:10px; padding:14px }
    }
    @container dial (max-width:575px) {
      .brand { gap:9px }
      .brand-sub { font-size:11px; padding-left:9px }
      .mark { font-size:15px }
      .meta { font-size:13px }
      .meta span:first-child { width:100% }
      .meta span:nth-child(2):before { content:none }
      .meta span+span:before { padding:0 6px }
      .nav { gap:6px }
      .how span { display:none }
      .how { padding:0 1px 0 6px; min-width:30px; justify-content:center }
      .how svg { width:19px; height:19px }
      .tabs { gap:15px }
      .tab { gap:6px; font-size:14px; min-height:43px }
      .control { gap:8px }
      .control:first-child { padding-right:10px }
      .control+.control { padding-left:10px }
      .dial-icon { display:none }
      .dial-heading { font-size:14px }
      .dial-note { font-size:12px }
      .slots { padding:2px }
      .slot { font-size:13px }
      .map-key { gap:7px; align-items:flex-start; flex-direction:column }
      .map-area { grid-template-columns:18px 39px minmax(0,1fr); margin-top:12px }
      .map-scale { font-size:12px; gap:5px 12px; margin-top:7px }
      .ylabel,.x-numbers { font-size:12px }
      .ylabel { margin-right:7px }
      .y-label,.x-label,.gen-label { font-size:13px }
      .cell { padding:10px 2px; gap:6px }
      .cell[aria-checked=true]:after { top:6px; right:6px; height:5px; width:5px }
      .pair { flex-direction:column; font-size:12px; gap:3px }
      .gauge { width:clamp(62px,17.5cqi,92px); max-width:85% }
      .view-head { font-size:18px }
      .map-summary,.generation-panel { display:flex; align-items:stretch }
      .result-title { flex-direction:row; min-height:0; align-items:center; font-size:15px }
      .result { padding:13px 0 }
      .plot-head { flex-wrap:wrap; gap:9px }
      .step-label { font-size:13px }
      .stepper { gap:6px }
      .plot-key { display:grid; grid-template-columns:auto auto; justify-content:start; gap:7px 15px }
      .chart { margin-left:39px; min-height:248px; margin-top:10px }
      .guide-line span { left:-42px }
      .generation-panel { gap:15px }
      .generation-panel .secondary { border-top:1px solid var(--rule); padding-top:14px }
      .generation-panel .secondary h3 { font-size:16px; margin-bottom:9px }
      .pt.real { width:10px; height:10px; border-width:1.5px }
      .pt svg { width:10px; height:10px }
      .g-number { width:30px }
      .study-info { font-size:11px }
    }
    @container dial (max-width:425px) {
      .tab svg { display:none }
      .tab { font-size:clamp(12px,3.8cqi,14px) }
      .tabs { gap:12px; align-items:stretch }
      .dial-heading { font-size:13px }
      .dial-note { font-size:12px }
      .control:first-child { padding-right:7px }
      .control+.control { padding-left:7px }
      .slot { font-size:clamp(11px,3.45cqi,13px); height:35px }
      .matrix,.x-numbers { gap:5px }
      .legend,.plot-key { font-size:12px }
      .map-scale { font-size:12px }
      .pair { font-size:clamp(10px,3.3cqi,12px) }
      .plot-head .view-head { font-size:16px }
      .step-btn { width:31px; height:32px }
      .step-label { font:500 12px var(--mono) }
      .g-number { width:26px }
    }
    @container dial (max-width:345px) {
      .meta { font-size:12px }
      .dial-heading { font-size:12px }
      .result-title { font-size:14px }
      .legend,.plot-key { gap:6px 8px; font-size:11.5px }
      .gauge { max-width:80% }
      .cell[aria-checked=true]:after { display:none }
      .map-area { grid-template-columns:16px 34px minmax(0,1fr) }
      .ylabel { margin-right:4px }
      .plot-head { display:block }
      .stepper { justify-content:space-between; margin-top:10px }
      .pt svg { width:8px; height:8px }
      .pt.real { width:8px; height:8px }
    }
    .response-axis { position:absolute; left:-56px; top:calc(50% - 30px);
      transform:translateY(-50%) rotate(180deg); writing-mode:vertical-rl; white-space:nowrap;
      font-size:14px; font-weight:500; line-height:1.1; color:var(--ink2) }
    .slice + .slice:after { content:''; position:absolute; inset:14px auto 14px 0;
      width:1px; background:var(--fine); opacity:.65 }
    .generation-panel .reading dt > svg { color:var(--ink) }
    .plot-caption { padding:0 8px; text-wrap:balance }
    @container dial (min-width:910px) {
      .chart { min-height:332px }
    }
    @container dial (min-width:740px) and (max-width:909px) {
      .plot-key { display:grid; grid-template-columns:auto auto; justify-content:start; gap:8px 22px }
      .plot-head .view-head { font-size:17px }
      .generation-panel .reading dd { font-size:15px }
      .generation-panel .quartiles dd { font-size:14px }
    }
    @container dial (max-width:575px) {
      .response-axis { left:-39px; font-size:13px }
      .plot-caption { font-size:12px; margin-top:8px }
      .generation-panel .reading dd { font-size:15px }
      .generation-panel .quartiles dd { font-size:14px }
      .pt.founder { left:22% }
      .pt.updated { left:78% }
      .band { width:42% }
    }
    @container dial (max-width:380px) {
      .plot-head .view-head { font-size:15px }
      .plot-head { gap:6px }
      .stepper { gap:3px }
    }
    @media (max-height:820px) {
      @container dial (min-width:740px) {
        .mast { margin-bottom:7px }
        h1 { font-size:clamp(29px,3.6cqi,38px) }
        .meta { margin-top:6px }
        .nav { margin-top:10px }
        .tab,.how { min-height:41px }
        .controls { padding:12px 0 }
        .scene { margin:16px 0 14px }
        .map-area { margin-top:12px }
        .map-scale { margin-top:6px }
        .gauge { width:clamp(81px,9.4cqi,104px) }
        .cell { padding-block:8px; gap:5px }
        .chart { min-height:280px }
        .result { padding:11px 0 }
        .note { padding-top:11px }
        .study-info { margin-top:13px }
      }
    }
    @media (forced-colors:active) {
      .slot[aria-checked=true],.cell[aria-checked=true],.slice[aria-checked=true],.tab[aria-selected=true] {
        outline:2px solid Highlight; outline-offset:-2px }
      .pt,.band { forced-color-adjust:none }
    }
    @media print {
      .appearance,.how,.step-btn { display:none }
      .study { -webkit-print-color-adjust:exact; print-color-adjust:exact }
      .scene { break-inside:avoid }
    }
  `;


  function icon(name, size = 18) {
    const shapes = {
      mark: '<g stroke-width="2.6"><path d="M19 5a9.7 9.7 0 1 0 0 14"/><path d="M15.8 8.1a5.3 5.3 0 1 0 0 7.8"/></g><circle cx="20" cy="12" r="2.1" fill="currentColor" stroke="none"/>' ,
      moon: '<path d="M20.8 14.1A9 9 0 0 1 9.9 3.2a9 9 0 1 0 10.9 10.9Z"/>',
      sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M4.9 4.9l1.4 1.4m11.4 11.4 1.4 1.4M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
      map: Array.from({length:9}, (_,i) => `<rect x="${2+i%3*7}" y="${2+Math.floor(i/3)*7}" width="5.4" height="5.4" rx="1" fill="currentColor" stroke="none"/>`).join(''),
      plot: '<path d="M3 3v18h18M7.5 13v4m5-7v4m5-9v4"/><path d="M7.5 15h.1M12.5 12h.1M17.5 7h.1" stroke-width="4"/>',
      info: '<circle cx="12" cy="12" r="9.3"/><path d="M12 11v5.6M12 7.3v.3" stroke-width="2.2"/>',
      tick: '<path d="m4 12 5.5 5.5L20 6.8" stroke-width="2.5"/>',
      cross: '<path d="M5 5l14 14M19 5 5 19" stroke-width="2.2"/>',
      prev: '<path d="m15 5-7 7 7 7"/>',
      next: '<path d="m9 5 7 7-7 7"/>',
      note: '<path d="M3 12h17m-6-6 6 6-6 6" stroke-width="2"/>',
      founder: '<path d="m12 1.3 10.7 10.7L12 22.7 1.3 12Z" fill="currentColor" stroke="none"/>',
      updated: '<rect x="3.4" y="3.4" width="17.2" height="17.2" rx="1" fill="currentColor" stroke="none"/>',
      real: '<circle cx="12" cy="12" r="8.5" fill="currentColor" stroke="none"/>',
      range: '<path d="M4 2h16v20H4Z" fill="var(--shade)" stroke="none"/><path d="M4 2h16M4 22h16" stroke="var(--sub)"/>'
    };
    return `<svg aria-hidden="true" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${shapes[name]}</svg>`;
  }
  function arcKey(tier) {
    const outer = tier.cls === 'founder';
    return `<svg width="20" height="13" viewBox="0 0 24 14" aria-hidden="true" fill="none" stroke-linecap="round" stroke-width="3.3">
      <path d="M2 12A10 10 0 0 1 22 12" stroke="${outer ? 'var(--copper)' : 'var(--rule)'}"/>
      <path d="M7 12A5 5 0 0 1 17 12" stroke="${outer ? 'var(--rule)' : 'var(--blue)'}"/>
    </svg>`;
  }
  function tierLabel(tier, onMap = true) {
    return `<span class="tag ${tier.cls}">${onMap ? arcKey(tier) : icon(tier.cls,15)}${tier.label}</span>`;
  }

  // The arcs are gauges for individual recorded magnitudes. Their common
  // origin is zero and the right endpoint is the largest recorded difference.
  // Nothing is evaluated at a setting between two cells.
  function gauge(cell) {
    const position = (v, radius) => {
      const angle = Math.PI * (v / maxDiff);
      return [60 - radius*Math.cos(angle), 57 - radius*Math.sin(angle)];
    };
    const arc = (radius, value, color, width) =>
      `<path d="M${60-radius} 57 A${radius} ${radius} 0 0 1 ${position(value,radius).join(' ')}" stroke="${color}" stroke-width="${width}" stroke-linecap="round" fill="none"/>`;
    const ring = (value,radius,color) =>
      arc(radius,maxDiff,'var(--rail)',10) + arc(radius,value,color,10) +
      `<circle cx="${position(value,radius)[0]}" cy="${position(value,radius)[1]}" r="2.05" fill="var(--bg)"/>`;
    const tick = `M${position(limit,27).join(' ')} L${position(limit,58).join(' ')}`;
    return `<svg aria-hidden="true" class="gauge" viewBox="0 0 120 64">
      ${ring(cell.relative_difference_frozen,50,'var(--copper)')}
      ${ring(cell.relative_difference_variance_updated,35,'var(--blue)')}
      <path d="${tick}" stroke="var(--bg)" stroke-width="4.5" stroke-linecap="round"/>
      <path d="${tick}" stroke="var(--ink2)" stroke-width="2" stroke-linecap="round"/>
    </svg>`;
  }

  function dialFace(values, selected) {
    const angle = i => (i - (values.length - 1)/2) * 66;
    return `<svg viewBox="0 0 56 56" fill="none" aria-hidden="true">
      <circle cx="28" cy="29" r="19" fill="var(--well)" stroke="var(--rule)"/>
      <circle cx="28" cy="30" r="15.5" fill="var(--rule)"/>
      <circle cx="28" cy="28.4" r="15.5" fill="var(--handle)" stroke="var(--rule)"/>
      ${values.map((_,i) => `<circle cx="28" cy="5" r="${i===selected ? 3.2 : 2.35}" transform="rotate(${angle(i)} 28 29)" fill="${i===selected?'var(--blue)':'var(--sub)'}"/>`).join('')}
      <path d="M28 29V17" transform="rotate(${angle(selected)} 28 29)" stroke="var(--blue)" stroke-width="3.4" stroke-linecap="round"/>
      <circle cx="28" cy="29" r="4" fill="var(--blue)"/>
    </svg>`;
  }
  function dialControl(id, values, label, symbol, hint) {
    return `<div class="control" id="${id}">
      <div class="dial-label">
        <span class="dial-icon" aria-hidden="true" title="Tap a stop or drag to change ${label.toLowerCase()}"></span>
        <div><div class="dial-heading" id="${id}-label">${label} <em>(${symbol})</em></div>
        <div class="dial-note" id="${id}-note">${hint}</div></div>
      </div>
      <div class="slots" role="radiogroup" aria-labelledby="${id}-label" aria-describedby="${id}-note">
        ${values.map((v,i)=>`<button class="slot" type="button" role="radio" data-index="${i}" value="${v}">${fixed(v)}</button>`).join('')}
      </div>
    </div>`;
  }
  function conclusionLabel(cell,tier) {
    return cell['equation_consistent_'+tier.key] ? 'Holds' : 'Outside limit';
  }
  function setting(cell) {
    return `Governance strength ${fixed(cell.lambda)}, observation heritability ${fixed(cell.h2)}`;
  }
  const rowOrder = rows.map((_,i) => i).reverse();
  function mapFigure() {
    return `<figure class="figure" aria-labelledby="map-title">
      <figcaption>
        <div class="map-key">
          <h3 class="view-head" id="map-title">Relative difference</h3>
          <div class="legend">${tiers.map(t=>tierLabel(t)).join('')}</div>
        </div>
        <div class="map-scale" id="map-scale">
          <span>Shorter arcs mean closer predictions.</span>
          <span class="scale-limit">${pct(limit)} limit</span>
        </div>
      </figcaption>
      <div class="map-area">
        <div class="y-label">Governance strength (λ)</div>
        ${rowOrder.map((r,i)=>`<span class="ylabel" data-row="${r}" style="grid-row:${i+1}">${fixed(rows[r])}</span>`).join('')}
        <div class="matrix" role="radiogroup" aria-label="Study settings by governance strength and observation heritability" aria-describedby="map-scale">
        ${rowOrder.map(r=>cols.map((h,c)=>{
          const cell = cellAt(r,c);
          const desc = tiers.map(t=>`${t.label} ${pct(cell['relative_difference_'+t.key])}, ${conclusionLabel(cell,t).toLowerCase()}`).join('. ');
          return `<button type="button" role="radio" class="cell" data-r="${r}" data-c="${c}"
            aria-label="${setting(cell)}. ${desc}.">
            ${gauge(cell)}
            <span class="pair">${tiers.map(t=>`<span class="${t.cls}">${pct(cell['relative_difference_'+t.key])}</span>`).join('')}</span>
          </button>`;
        }).join('')).join('')}
        </div>
        <div class="x-numbers">${cols.map((h,c)=>`<span data-col="${c}">${fixed(h)}</span>`).join('')}</div>
        <div class="x-label">Observation heritability (h²)</div>
      </div>
    </figure>`;
  }
  const readout = (label, value, extra='') =>
    `<div class="reading ${extra}"><dt>${label}</dt><dd>${value}</dd></div>`;
  function mapPanel(cell) {
    return `<div class="panel-heading">
        <h3 class="view-head">Cumulative response</h3>
        <p class="panel-intro">Medians at generation ${design.generations}</p>
      </div>
      <div class="actual"><span>Realized</span><strong>${number(cell.realized_cumulative_response_median)}</strong></div>
      ${tiers.map(t=>`<div class="result" data-method="${t.key}">
        <div class="result-title">${tierLabel(t)}
          <span class="outcome">${icon(cell['equation_consistent_'+t.key]?'tick':'cross',15)}${conclusionLabel(cell,t)}</span>
        </div>
        <dl>${readout('Predicted',number(cell[t.prediction]))}
          ${readout('Relative difference',pct(cell['relative_difference_'+t.key]))}</dl>
        </div>`).join('')}
      <div class="guard-box">
        <dl><div class="guard"><dt>Guard engaged</dt>
        <dd>${cell.guard_engagement_replicate_generations} <span>of</span> ${cell.guard_engagement_of_replicate_generations}</dd></div></dl>
        <p class="guard-text">Counted across ${design.replicates_per_cell} runs of ${design.generations} generations each.</p>
      </div>`;
  }
  function generationFigure() {
    return `<figure class="figure" aria-labelledby="plot-title">
      <figcaption>
        <div class="plot-head">
          <h3 class="view-head" id="plot-title">Predicted and realized</h3>
          <div class="stepper">
            <button type="button" class="step-btn" id="back" aria-label="Previous generation">${icon('prev',16)}</button>
            <span class="step-label"></span>
            <button type="button" class="step-btn" id="forward" aria-label="Next generation">${icon('next',16)}</button>
          </div>
        </div>
        <div class="plot-key">
          <span class="tag">${icon('real',15)}Realized</span>
          <span class="tag">${icon('range',15)}Interquartile band</span>
          ${tiers.map(t=>tierLabel(t,false)).join('')}
        </div>
      </figcaption>
      <div class="chart">
        <div class="response-axis">Cumulative response</div>
        <div class="plot" role="radiogroup" aria-label="Generation" style="grid-template-columns:repeat(${generations.length},1fr)">
          <div class="guides" aria-hidden="true"></div>
          ${generations.map(g=>`<button type="button" role="radio" class="slice" data-g="${g}">
            <span class="samples" aria-hidden="true"></span>
            <span class="g-number">${g}</span></button>`).join('')}
        </div>
        <div class="gen-label">Generation</div>
      </div>
      <div class="plot-caption">Choose a column or use the arrows to change generation.</div>
    </figure>`;
  }
  const cumulative = 'cumulative_realized_response_median';
  const lower = 'cumulative_realized_response_q1';
  const upper = 'cumulative_realized_response_q3';
  // The same vertical scale covers all recorded bands and points, so
  // changing a dial never rescales a response or changes the origin.
  const ceiling = Math.ceil(Math.max(...paths.flatMap(t =>
    [...t[upper], ...t[cumulative], ...tiers.flatMap(method=>t[method.track])])));
  const position = value => (100*value/ceiling) + '%';
  const ticks = Array.from({length:ceiling+1}, (_,i)=>i);
  // All three symbols in a column refer to the same integer generation.
  // Fixed horizontal slots keep exact ties visible. Heights are unmodified.
  function drawSamples(root, series) {
    root.querySelector('.guides').innerHTML = ticks.map(v =>
      `<div class="guide-line" style="bottom:${position(v)}"><span>${v}</span></div>`).join('');
    root.querySelectorAll('.slice').forEach((node, i)=>{
      const low = series[lower][i], high = series[upper][i], middle = series[cumulative][i];
      const tag = tiers.map(t=>`${t.label} ${series[t.track][i]}`).join('. ');
      node.setAttribute('aria-label',`Generation ${series.generations[i]}. Realized ${middle}. Interquartile band ${low} to ${high}. ${tag}.`);
      node.querySelector('.samples').innerHTML =
        `<span class="band" style="bottom:${position(low)};top:${position(ceiling-high)}" ${low===high?'hidden':''}></span>
         <span class="pt real" style="bottom:${position(middle)}"></span>` +
        tiers.map(t=>`<span class="pt ${t.cls}" style="bottom:${position(series[t.track][i])}">${icon(t.cls,15)}</span>`).join('');
    });
  }
  function generationPanel(series, index) {
    const g = series.generations[index];
    // These four arrays start at generation 1. The cumulative arrays start
    // at generation 0. Never infer a reading by differencing the medians.
    const single = readings.map(([label,key]) =>
      readout(label, index===0 ? '<span aria-hidden="true">No record</span><span class="sr">Unavailable</span>' : number(series[key][index-1]))).join('');
    return `<div>
      <div class="by-step"><h3 class="view-head">Through generation ${g}</h3></div>
      <dl>
        ${readout(icon('real',15)+'Realized',number(series[cumulative][index]))}
        ${tiers.map(t=>readout(tierLabel(t,false),number(series[t.track][index]))).join('')}
        ${readout('Interquartile band',`${series[lower][index]} to ${series[upper][index]}`,'quartiles')}
      </dl></div>
      <div class="secondary">
        <h3>Generation ${g} alone</h3>
        <dl>${single}</dl>
        ${index===0?`<p class="baseline">Per-generation readings start at generation ${series.generations[1]}.</p>`:''}
      </div>`;
  }


  function layout(standalone) {
    const head = standalone ? 'h1' : 'h2';
    const silent = fixed(cols[cols.length-1]);
    const held = cells.filter(cell=>cell.equation_consistent_variance_updated).length;
    return `<style>${css}</style>
      <div class="study">
        ${standalone ? `<div class="mast">
          <div class="brand"><span class="mark">${icon('mark',22)}CORG Research</span><span class="brand-sub">STUDY S6</span></div>
          <button type="button" class="appearance"></button>
        </div>` : ''}
        <${head} class="title">When does the breeder’s equation hold?</${head}>
        <div class="meta"><span>Synthetic genetic pool</span><span>${design.founders_diploid} founders</span><span>${design.replicates_per_cell} runs per setting</span><span>${design.generations} generations</span></div>
        <div class="nav">
          <div class="tabs" role="tablist" aria-label="Study view">
            <button type="button" id="map-tab" class="tab" role="tab" aria-controls="map">${icon('map')}Regime map</button>
            <button type="button" id="generation-tab" class="tab" role="tab" aria-controls="generation">${icon('plot')}Response by generation</button>
          </div>
          <button type="button" class="how" aria-label="How to read this picture" aria-expanded="false" aria-controls="guide">${icon('info',17)}<span>How to read</span></button>
        </div>
        <div id="guide" class="guide" hidden>
          <p><b>Choose a setting.</b> Select a row and column with the controls or choose a cell on the map. Higher governance strength gives the observed score more weight in parent selection. At h² = ${silent} the observed score has no added noise.</p>
          <p><b>Read the arcs.</b> The outer arc and first number show the founder-anchored difference. The inner arc and second number show the variance-updated difference. Both run from zero at the left to the largest recorded difference, ${pct(maxDiff)}, at the right. A prediction holds within the ${pct(limit)} limit.</p>
          <p><b>Compare predictions.</b> The founder-anchored prediction uses the starting heritability. The variance-updated prediction uses each generation’s heritability as the genetic score variance changes. The guard count covers every generation in each run at the chosen setting.</p>
          <p><b>Read the generations.</b> Each column shows the recorded medians on the same scale for all settings. The band spans the lower and upper quartiles of cumulative realized response. The markers sit side by side so matching values remain visible. The arrow keys move between settings or generations.</p>
        </div>
        <div class="controls">
          ${dialControl('lambda',rows,'Governance strength','λ','Higher values strengthen selection.')}
          ${dialControl('h2',cols,'Observation heritability','h²',`Lower values add noise. ${silent} has none.`)}
        </div>
        <div id="map" role="tabpanel" aria-labelledby="map-tab">
          <div class="scene">${mapFigure()}<div class="panel map-summary"></div></div>
          <div class="note">${icon('note',18)}<p>The founder-anchored prediction holds only without observation noise (h² = ${silent}). The variance-updated prediction holds in <b>${held} of ${cells.length} settings</b>.</p></div>
        </div>
        <div id="generation" role="tabpanel" aria-labelledby="generation-tab" hidden>
          <div class="scene">${generationFigure()}<div class="panel generation-panel"></div></div>
          <div class="note">${icon('note',18)}<p>The points show medians across ${design.replicates_per_cell} runs. Each band spans the lower and upper quartiles of the cumulative realized response.</p></div>
        </div>
        <div class="study-info"><span>The breeder’s equation under governed selection</span><span>Concept DOI ${DATA.header.concept_doi}</span></div>
        <div class="sr" role="status" aria-live="polite" aria-atomic="true"></div>
      </div>`;
  }

  function mount(host) {
    if (host.shadowRoot) return;
    const standalone = host.hasAttribute('data-standalone');
    const root = host.attachShadow({mode:'open'});
    root.innerHTML = layout(standalone);
    const find = selector => root.querySelector(selector);
    const all = selector => Array.from(root.querySelectorAll(selector));
    const shell = find('.study');
    const tabs = all('.tab');
    const mapButtons = all('.cell');
    const steps = all('.slice');
    const back = find('#back'), forward = find('#forward');
    const help = find('.how');
    const lambda = find('#lambda'), h2 = find('#h2');
    const lastIndex = generations.length - 1;
    const state = {r:Math.floor(rows.length/2), c:Math.floor(cols.length/2), i:lastIndex, view:'map'};
    let drawn = null;

    function syncTheme() {
      const preset = host.closest('[data-theme="light"],[data-theme="dark"],.dark,.light');
      const theme = preset?.getAttribute('data-theme') ||
        (preset?.classList.contains('dark') ? 'dark' :
        preset?.classList.contains('light') ? 'light' :
        document.querySelector('#theme:checked') ? 'dark' :
        document.documentElement.matches('.js:not(.dark)') ? 'light' :
        media.matches ? 'dark' : 'light');
      shell.dataset.mode = theme;
      if (standalone) {
        const button = find('.appearance');
        const label = `Switch to ${theme==='dark'?'light':'dark'} appearance`;
        button.setAttribute('aria-label', label);
        button.title = label;
        button.innerHTML = icon(theme==='dark'?'sun':'moon',18);
      }
    }
    const media = window.matchMedia('(prefers-color-scheme: dark)');
    const watch = new MutationObserver(syncTheme);
    for (let el=host; el; el=el.parentElement) {
      watch.observe(el,{attributes:true,attributeFilter:['class','data-theme']});
    }
    if (media.addEventListener) media.addEventListener('change',syncTheme);
    else media.addListener(syncTheme);
    document.querySelector('#theme')?.addEventListener('change',syncTheme);
    if (standalone) find('.appearance').addEventListener('click',()=>{
      document.documentElement.dataset.theme = shell.dataset.mode==='dark'?'light':'dark';
    });
    syncTheme();
    help.addEventListener('click',()=>{
      const guide = find('#guide');
      guide.hidden = !guide.hidden;
      help.setAttribute('aria-expanded',String(!guide.hidden));
    });
    root.addEventListener('keydown',e=>{
      if (e.key==='Escape' && !find('#guide').hidden) { help.click(); help.focus(); }
    });

    function chooseRadio(node,selected) {
      node.setAttribute('aria-checked',String(selected));
      node.tabIndex = selected ? 0 : -1;
    }
    function updateDial(control, values, index) {
      control.querySelectorAll('.slot').forEach((btn,k)=>chooseRadio(btn,k===index));
      control.querySelector('.dial-icon').innerHTML = dialFace(values,index);
    }
    function render() {
      const {r,c,i,view} = state;
      const cell = cellAt(r,c), series = seriesFor(cell);
      const onMap = view==='map';
      tabs.forEach(tab=>{
        const active = tab.getAttribute('aria-controls')===view;
        tab.tabIndex=active?0:-1;
        tab.setAttribute('aria-selected',String(active));
      });
      find('#map').hidden = !onMap;
      find('#generation').hidden = onMap;
      if (drawn!==cell) {
        updateDial(lambda,rows,r);
        updateDial(h2,cols,c);
        all('[data-row]').forEach(el=>el.classList.toggle('axis-on', Number(el.dataset.row)===r));
        all('[data-col]').forEach(el=>el.classList.toggle('axis-on', Number(el.dataset.col)===c));
        mapButtons.forEach(btn=>chooseRadio(btn,Number(btn.dataset.r)===r && Number(btn.dataset.c)===c));
        find('.map-summary').innerHTML = mapPanel(cell);
        drawSamples(root,series);
        drawn = cell;
      }
      steps.forEach((btn,k)=>chooseRadio(btn,k===i));
      back.disabled = i===0;
      forward.disabled = i===lastIndex;
      find('.step-label').textContent = 'Generation '+series.generations[i];
      find('.generation-panel').innerHTML = generationPanel(series,i);
      const readText = selector => Array.from(find(selector).querySelectorAll('h3,dt,dd,.result-title'))
        .map(el=>el.textContent.trim().replace(/\s+/g, ' ')).join('. ');
      find('[role=status]').textContent = setting(cell) + '. ' +
        (onMap ? 'Realized '+number(cell.realized_cumulative_response_median)+'. '+readText('.map-summary .result')+
          '. '+readText('.map-summary .result + .result')+'. '+readText('.guard-box') :
          readText('.generation-panel'));
    }
    const clamp = (index,size) => Math.min(size-1, Math.max(0,index));
    function selectCell(r,c,focus) {
      state.r = clamp(r,rows.length);
      state.c = clamp(c,cols.length);
      render();
      if (focus) find('.cell[aria-checked=true]').focus({preventScroll:true});
    }
    function goTo(i,focus) {
      state.i = clamp(i,generations.length);
      render();
      if (focus) steps[state.i].focus({preventScroll:true});
    }
    function keys(nodes,activate,wrap=false) {
      nodes.forEach((el,index)=>el.addEventListener('keydown',event=>{
        if (event.altKey || event.ctrlKey || event.metaKey) return;
        const next = {ArrowRight:index+1,ArrowDown:index+1,ArrowLeft:index-1,
          ArrowUp:index-1,Home:0,End:nodes.length-1}[event.key];
        if (next===undefined) return;
        event.preventDefault();
        const k = wrap ? (next+nodes.length)%nodes.length : clamp(next,nodes.length);
        activate(k);
        nodes[k].focus({preventScroll:true});
      }));
    }
    function switchTo(index) {
      state.view=tabs[index].getAttribute('aria-controls');
      render();
    }
    tabs.forEach((tab,i)=>tab.addEventListener('click',()=>switchTo(i)));
    keys(tabs,switchTo,true);
    mapButtons.forEach(btn=>{
      const r = Number(btn.dataset.r), c = Number(btn.dataset.c);
      btn.addEventListener('click',()=>selectCell(r,c,false));
      btn.addEventListener('keydown',event=>{
        if (event.altKey || event.ctrlKey || event.metaKey) return;
        const destination = {ArrowUp:[r+1,c],ArrowDown:[r-1,c],ArrowLeft:[r,c-1],
          ArrowRight:[r,c+1],Home:[rowOrder[0],0],End:[rowOrder[rowOrder.length-1],cols.length-1]}[event.key];
        if (!destination) return;
        event.preventDefault();
        selectCell(...destination,true);
      });
    });
    function connectDial(control,values,select) {
      const slots = Array.from(control.querySelectorAll('.slot'));
      slots.forEach((slot,k)=>slot.addEventListener('click',()=>select(k)));
      keys(slots,select);
      const handle = control.querySelector('.dial-icon');
      // A dial has exactly three physical stops. A pointer selects the
      // nearest stop. It never defines a fractional study parameter.
      const hit = e=>{
        const box = handle.getBoundingClientRect();
        const x = (e.clientX-box.left)/box.width;
        const k = clamp(Math.floor(x*values.length),values.length);
        if (slots[k].getAttribute('aria-checked')!=='true') select(k);
      };
      handle.addEventListener('pointerdown',e=>{
        if (!e.isPrimary || e.button!==0) return;
        handle.setPointerCapture(e.pointerId);
        hit(e);
      });
      handle.addEventListener('pointermove',e=>{ if(handle.hasPointerCapture(e.pointerId)) hit(e); });
    }
    connectDial(lambda,rows,r=>selectCell(r,state.c,false));
    connectDial(h2,cols,c=>selectCell(state.r,c,false));
    steps.forEach((btn,i)=>btn.addEventListener('click',()=>goTo(i,false)));
    keys(steps,i=>goTo(i,false));
    back.addEventListener('click',()=>goTo(state.i-1,state.i===1));
    forward.addEventListener('click',()=>goTo(state.i+1,state.i===lastIndex-1));
    render();
  }
  function start() {
    document.querySelectorAll('[data-dial-study],.dial-study,#dial-study').forEach(mount);
  }
  if (document.readyState==='loading') document.addEventListener('DOMContentLoaded',start,{once:true});
  else start();
})();

