/*
 * CORG Research | The governance cap
 * Place <div data-governance-cap></div> in the page and load this file with defer.
 * The optional data-standalone attribute adds the masthead and appearance switch.
 * All study values are copied from governance-cap-data.json, SHA-256
 * 16cb8b18f43dd83eb74c041b45b2c45e9401187d072d5a92332930c28461dbf3
 * Only the fields used below are included. No libraries, network calls or storage.
 */
(() => {
  'use strict';

  const data = {
    header: {"study":"The governance cap held only at full uptake and kept about one thirtieth of the ranking benefit in a governed simulation pool","concept_doi":"10.5281/zenodo.25254495"},
    design: {"families_per_cohort":200,"generations":40,"replicates_per_cell":30,"cap":{"rule":"projected-cohort","value_per_generation":0.02,"reference":"replicate founder frequencies","repair_scope":"Repair swaps are confined to families on the ranking branch. A random branch family's choice is never altered, so the governed share of a cohort is the uptake share."},"cap_holds_criterion":{"cap_met_rate_at_least":0.95,"median_residual_breach_at_most":0.005,"largest_residual_breach_at_most":0.02,"note":"Each value in the criterion is a value chosen for this study, with no published source."},"arms":[{"arm":"Genetic-best","arm_key":"genetic_best","uptakes_run":[0.1,0.25,0.5,1.0]},{"arm":"Height-like","arm_key":"pgs_height","uptakes_run":[0.1,0.25,0.5,1.0]},{"arm":"Cognitive-like","arm_key":"pgs_cognitive","uptakes_run":[0.1,1.0]}]},
    by_cell: [
      {"arm":"Genetic-best","arm_key":"genetic_best","uptake":0.1,"families_on_ranking_branch_per_cohort_of_200":20,"replicate_generations":1200,"cap_met_count":230,"cap_met_rate":0.1917,"residual_breach_median":0.0138,"residual_breach_largest":0.1,"cap_holds":false,"criterion_parts":{"cap_met_rate_at_least_0.95":false,"median_residual_breach_at_most_0.005":false,"largest_residual_breach_at_most_0.02":false},"swaps_per_generation_median":6.0,"stop_reason_counts":{"cap_met":230,"no_repair":970},"retained_fraction_reported_in_paper":0.0315},
      {"arm":"Genetic-best","arm_key":"genetic_best","uptake":0.25,"families_on_ranking_branch_per_cohort_of_200":50,"replicate_generations":1200,"cap_met_count":632,"cap_met_rate":0.5267,"residual_breach_median":0.0,"residual_breach_largest":0.0437,"cap_holds":false,"criterion_parts":{"cap_met_rate_at_least_0.95":false,"median_residual_breach_at_most_0.005":true,"largest_residual_breach_at_most_0.02":false},"swaps_per_generation_median":17.0,"stop_reason_counts":{"cap_met":632,"no_repair":568},"retained_fraction_reported_in_paper":0.0406},
      {"arm":"Genetic-best","arm_key":"genetic_best","uptake":0.5,"families_on_ranking_branch_per_cohort_of_200":100,"replicate_generations":1200,"cap_met_count":1010,"cap_met_rate":0.8417,"residual_breach_median":0.0,"residual_breach_largest":0.0163,"cap_holds":false,"criterion_parts":{"cap_met_rate_at_least_0.95":false,"median_residual_breach_at_most_0.005":true,"largest_residual_breach_at_most_0.02":true},"swaps_per_generation_median":38.0,"stop_reason_counts":{"cap_met":1010,"no_repair":190},"retained_fraction_reported_in_paper":0.03},
      {"arm":"Genetic-best","arm_key":"genetic_best","uptake":1.0,"families_on_ranking_branch_per_cohort_of_200":200,"replicate_generations":1200,"cap_met_count":1196,"cap_met_rate":0.9967,"residual_breach_median":0.0,"residual_breach_largest":0.0013,"cap_holds":true,"criterion_parts":{"cap_met_rate_at_least_0.95":true,"median_residual_breach_at_most_0.005":true,"largest_residual_breach_at_most_0.02":true},"swaps_per_generation_median":91.0,"stop_reason_counts":{"cap_met":1196,"no_repair":4},"retained_fraction_reported_in_paper":0.0364},
      {"arm":"Height-like","arm_key":"pgs_height","uptake":0.1,"families_on_ranking_branch_per_cohort_of_200":20,"replicate_generations":1200,"cap_met_count":274,"cap_met_rate":0.2283,"residual_breach_median":0.0125,"residual_breach_largest":0.09,"cap_holds":false,"criterion_parts":{"cap_met_rate_at_least_0.95":false,"median_residual_breach_at_most_0.005":false,"largest_residual_breach_at_most_0.02":false},"swaps_per_generation_median":4.0,"stop_reason_counts":{"cap_met":274,"no_repair":926},"retained_fraction_reported_in_paper":"not positive"},
      {"arm":"Height-like","arm_key":"pgs_height","uptake":0.25,"families_on_ranking_branch_per_cohort_of_200":50,"replicate_generations":1200,"cap_met_count":802,"cap_met_rate":0.6683,"residual_breach_median":0.0,"residual_breach_largest":0.0425,"cap_holds":false,"criterion_parts":{"cap_met_rate_at_least_0.95":false,"median_residual_breach_at_most_0.005":true,"largest_residual_breach_at_most_0.02":false},"swaps_per_generation_median":8.0,"stop_reason_counts":{"cap_met":802,"no_repair":398},"retained_fraction_reported_in_paper":0.0266},
      {"arm":"Height-like","arm_key":"pgs_height","uptake":0.5,"families_on_ranking_branch_per_cohort_of_200":100,"replicate_generations":1200,"cap_met_count":1112,"cap_met_rate":0.9267,"residual_breach_median":0.0,"residual_breach_largest":0.015,"cap_holds":false,"criterion_parts":{"cap_met_rate_at_least_0.95":false,"median_residual_breach_at_most_0.005":true,"largest_residual_breach_at_most_0.02":true},"swaps_per_generation_median":18.0,"stop_reason_counts":{"cap_met":1112,"no_repair":88},"retained_fraction_reported_in_paper":0.0284},
      {"arm":"Height-like","arm_key":"pgs_height","uptake":1.0,"families_on_ranking_branch_per_cohort_of_200":200,"replicate_generations":1200,"cap_met_count":1198,"cap_met_rate":0.9983,"residual_breach_median":0.0,"residual_breach_largest":0.0012,"cap_holds":true,"criterion_parts":{"cap_met_rate_at_least_0.95":true,"median_residual_breach_at_most_0.005":true,"largest_residual_breach_at_most_0.02":true},"swaps_per_generation_median":40.0,"stop_reason_counts":{"cap_met":1198,"no_repair":2},"retained_fraction_reported_in_paper":0.0326},
      {"arm":"Cognitive-like","arm_key":"pgs_cognitive","uptake":0.1,"families_on_ranking_branch_per_cohort_of_200":20,"replicate_generations":1200,"cap_met_count":255,"cap_met_rate":0.2125,"residual_breach_median":0.0125,"residual_breach_largest":0.09,"cap_holds":false,"criterion_parts":{"cap_met_rate_at_least_0.95":false,"median_residual_breach_at_most_0.005":false,"largest_residual_breach_at_most_0.02":false},"swaps_per_generation_median":3.0,"stop_reason_counts":{"cap_met":255,"no_repair":945},"retained_fraction_reported_in_paper":"not positive"},
      {"arm":"Cognitive-like","arm_key":"pgs_cognitive","uptake":1.0,"families_on_ranking_branch_per_cohort_of_200":200,"replicate_generations":1200,"cap_met_count":1195,"cap_met_rate":0.9958,"residual_breach_median":0.0,"residual_breach_largest":0.0013,"cap_holds":true,"criterion_parts":{"cap_met_rate_at_least_0.95":true,"median_residual_breach_at_most_0.005":true,"largest_residual_breach_at_most_0.02":true},"swaps_per_generation_median":15.0,"stop_reason_counts":{"cap_met":1195,"no_repair":5},"retained_fraction_reported_in_paper":0.0325}
    ],
    deposited_tier_comparison: {"generations":6,"retained_fraction":0.0707},
    by_generation: {
      "Genetic-best": {
        "0.10": [
          {"generation":1,"cap_met_rate_across_30_replicates":0.8,"residual_breach_median":-0.0012,"swaps_per_generation_median":1.0,"cohort_mean_score_median_capped":1.0,"cohort_mean_score_median_uncapped":1.015,"cohort_mean_score_median_control":0.9625},
          {"generation":2,"cap_met_rate_across_30_replicates":0.6,"residual_breach_median":-0.0,"swaps_per_generation_median":3.5,"cohort_mean_score_median_capped":1.03,"cohort_mean_score_median_uncapped":1.0875,"cohort_mean_score_median_control":0.9775},
          {"generation":3,"cap_met_rate_across_30_replicates":0.4,"residual_breach_median":0.0031,"swaps_per_generation_median":4.0,"cohort_mean_score_median_capped":1.085,"cohort_mean_score_median_uncapped":1.195,"cohort_mean_score_median_control":1.0},
          {"generation":4,"cap_met_rate_across_30_replicates":0.3667,"residual_breach_median":0.0069,"swaps_per_generation_median":5.0,"cohort_mean_score_median_capped":1.055,"cohort_mean_score_median_uncapped":1.22,"cohort_mean_score_median_control":0.9875},
          {"generation":5,"cap_met_rate_across_30_replicates":0.2333,"residual_breach_median":0.0094,"swaps_per_generation_median":7.5,"cohort_mean_score_median_capped":1.1075,"cohort_mean_score_median_uncapped":1.3125,"cohort_mean_score_median_control":0.995},
          {"generation":6,"cap_met_rate_across_30_replicates":0.2,"residual_breach_median":0.0088,"swaps_per_generation_median":5.0,"cohort_mean_score_median_capped":1.065,"cohort_mean_score_median_uncapped":1.325,"cohort_mean_score_median_control":0.9625},
          {"generation":7,"cap_met_rate_across_30_replicates":0.2333,"residual_breach_median":0.0119,"swaps_per_generation_median":5.0,"cohort_mean_score_median_capped":1.065,"cohort_mean_score_median_uncapped":1.44,"cohort_mean_score_median_control":0.9925},
          {"generation":8,"cap_met_rate_across_30_replicates":0.1667,"residual_breach_median":0.0112,"swaps_per_generation_median":6.5,"cohort_mean_score_median_capped":1.065,"cohort_mean_score_median_uncapped":1.5425,"cohort_mean_score_median_control":0.9775},
          {"generation":9,"cap_met_rate_across_30_replicates":0.2333,"residual_breach_median":0.0144,"swaps_per_generation_median":6.0,"cohort_mean_score_median_capped":1.02,"cohort_mean_score_median_uncapped":1.575,"cohort_mean_score_median_control":1.015},
          {"generation":10,"cap_met_rate_across_30_replicates":0.1667,"residual_breach_median":0.0106,"swaps_per_generation_median":4.0,"cohort_mean_score_median_capped":1.0475,"cohort_mean_score_median_uncapped":1.585,"cohort_mean_score_median_control":0.9375},
          {"generation":11,"cap_met_rate_across_30_replicates":0.2,"residual_breach_median":0.0137,"swaps_per_generation_median":7.0,"cohort_mean_score_median_capped":1.08,"cohort_mean_score_median_uncapped":1.69,"cohort_mean_score_median_control":0.96},
          {"generation":12,"cap_met_rate_across_30_replicates":0.1,"residual_breach_median":0.0138,"swaps_per_generation_median":5.5,"cohort_mean_score_median_capped":1.065,"cohort_mean_score_median_uncapped":1.8125,"cohort_mean_score_median_control":0.9575},
          {"generation":13,"cap_met_rate_across_30_replicates":0.1667,"residual_breach_median":0.0112,"swaps_per_generation_median":5.0,"cohort_mean_score_median_capped":1.0725,"cohort_mean_score_median_uncapped":1.945,"cohort_mean_score_median_control":0.895},
          {"generation":14,"cap_met_rate_across_30_replicates":0.1333,"residual_breach_median":0.0206,"swaps_per_generation_median":7.0,"cohort_mean_score_median_capped":1.1025,"cohort_mean_score_median_uncapped":2.0125,"cohort_mean_score_median_control":0.96},
          {"generation":15,"cap_met_rate_across_30_replicates":0.1,"residual_breach_median":0.0175,"swaps_per_generation_median":8.0,"cohort_mean_score_median_capped":1.115,"cohort_mean_score_median_uncapped":2.125,"cohort_mean_score_median_control":0.9725},
          {"generation":16,"cap_met_rate_across_30_replicates":0.2,"residual_breach_median":0.0106,"swaps_per_generation_median":7.0,"cohort_mean_score_median_capped":1.11,"cohort_mean_score_median_uncapped":2.175,"cohort_mean_score_median_control":0.935},
          {"generation":17,"cap_met_rate_across_30_replicates":0.2,"residual_breach_median":0.0106,"swaps_per_generation_median":6.0,"cohort_mean_score_median_capped":1.08,"cohort_mean_score_median_uncapped":2.3325,"cohort_mean_score_median_control":0.91},
          {"generation":18,"cap_met_rate_across_30_replicates":0.1667,"residual_breach_median":0.0163,"swaps_per_generation_median":5.0,"cohort_mean_score_median_capped":1.07,"cohort_mean_score_median_uncapped":2.4325,"cohort_mean_score_median_control":0.9625},
          {"generation":19,"cap_met_rate_across_30_replicates":0.1667,"residual_breach_median":0.02,"swaps_per_generation_median":7.5,"cohort_mean_score_median_capped":1.06,"cohort_mean_score_median_uncapped":2.63,"cohort_mean_score_median_control":0.9325},
          {"generation":20,"cap_met_rate_across_30_replicates":0.1333,"residual_breach_median":0.0181,"swaps_per_generation_median":6.5,"cohort_mean_score_median_capped":1.105,"cohort_mean_score_median_uncapped":2.61,"cohort_mean_score_median_control":0.9075},
          {"generation":21,"cap_met_rate_across_30_replicates":0.1333,"residual_breach_median":0.0162,"swaps_per_generation_median":8.0,"cohort_mean_score_median_capped":1.1225,"cohort_mean_score_median_uncapped":2.7525,"cohort_mean_score_median_control":0.9075},
          {"generation":22,"cap_met_rate_across_30_replicates":0.1,"residual_breach_median":0.0131,"swaps_per_generation_median":7.0,"cohort_mean_score_median_capped":1.1,"cohort_mean_score_median_uncapped":2.76,"cohort_mean_score_median_control":0.945},
          {"generation":23,"cap_met_rate_across_30_replicates":0.1,"residual_breach_median":0.0231,"swaps_per_generation_median":7.5,"cohort_mean_score_median_capped":1.1225,"cohort_mean_score_median_uncapped":2.865,"cohort_mean_score_median_control":0.9},
          {"generation":24,"cap_met_rate_across_30_replicates":0.0667,"residual_breach_median":0.0206,"swaps_per_generation_median":8.0,"cohort_mean_score_median_capped":1.1225,"cohort_mean_score_median_uncapped":2.98,"cohort_mean_score_median_control":0.9375},
          {"generation":25,"cap_met_rate_across_30_replicates":0.3,"residual_breach_median":0.0175,"swaps_per_generation_median":7.5,"cohort_mean_score_median_capped":1.0725,"cohort_mean_score_median_uncapped":3.13,"cohort_mean_score_median_control":1.005},
          {"generation":26,"cap_met_rate_across_30_replicates":0.1,"residual_breach_median":0.0194,"swaps_per_generation_median":7.0,"cohort_mean_score_median_capped":1.1625,"cohort_mean_score_median_uncapped":3.24,"cohort_mean_score_median_control":0.9725},
          {"generation":27,"cap_met_rate_across_30_replicates":0.1,"residual_breach_median":0.0225,"swaps_per_generation_median":8.0,"cohort_mean_score_median_capped":1.1475,"cohort_mean_score_median_uncapped":3.2675,"cohort_mean_score_median_control":1.02},
          {"generation":28,"cap_met_rate_across_30_replicates":0.0333,"residual_breach_median":0.0225,"swaps_per_generation_median":7.0,"cohort_mean_score_median_capped":1.1325,"cohort_mean_score_median_uncapped":3.305,"cohort_mean_score_median_control":1.0},
          {"generation":29,"cap_met_rate_across_30_replicates":0.0667,"residual_breach_median":0.0169,"swaps_per_generation_median":6.5,"cohort_mean_score_median_capped":1.1175,"cohort_mean_score_median_uncapped":3.43,"cohort_mean_score_median_control":0.98},
          {"generation":30,"cap_met_rate_across_30_replicates":0.1667,"residual_breach_median":0.0169,"swaps_per_generation_median":5.0,"cohort_mean_score_median_capped":1.11,"cohort_mean_score_median_uncapped":3.48,"cohort_mean_score_median_control":0.9525},
          {"generation":31,"cap_met_rate_across_30_replicates":0.2,"residual_breach_median":0.01,"swaps_per_generation_median":6.0,"cohort_mean_score_median_capped":1.0625,"cohort_mean_score_median_uncapped":3.705,"cohort_mean_score_median_control":0.915},
          {"generation":32,"cap_met_rate_across_30_replicates":0.2,"residual_breach_median":0.0138,"swaps_per_generation_median":5.5,"cohort_mean_score_median_capped":1.0775,"cohort_mean_score_median_uncapped":3.79,"cohort_mean_score_median_control":0.9625},
          {"generation":33,"cap_met_rate_across_30_replicates":0.2,"residual_breach_median":0.0125,"swaps_per_generation_median":6.0,"cohort_mean_score_median_capped":1.0875,"cohort_mean_score_median_uncapped":3.915,"cohort_mean_score_median_control":0.8875},
          {"generation":34,"cap_met_rate_across_30_replicates":0.1333,"residual_breach_median":0.0131,"swaps_per_generation_median":6.0,"cohort_mean_score_median_capped":1.095,"cohort_mean_score_median_uncapped":3.98,"cohort_mean_score_median_control":0.8825},
          {"generation":35,"cap_met_rate_across_30_replicates":0.1333,"residual_breach_median":0.0144,"swaps_per_generation_median":7.0,"cohort_mean_score_median_capped":1.1025,"cohort_mean_score_median_uncapped":4.0825,"cohort_mean_score_median_control":0.8975},
          {"generation":36,"cap_met_rate_across_30_replicates":0.1667,"residual_breach_median":0.0169,"swaps_per_generation_median":8.0,"cohort_mean_score_median_capped":1.08,"cohort_mean_score_median_uncapped":4.07,"cohort_mean_score_median_control":0.9175},
          {"generation":37,"cap_met_rate_across_30_replicates":0.1667,"residual_breach_median":0.02,"swaps_per_generation_median":6.5,"cohort_mean_score_median_capped":1.045,"cohort_mean_score_median_uncapped":4.175,"cohort_mean_score_median_control":0.96},
          {"generation":38,"cap_met_rate_across_30_replicates":0.0667,"residual_breach_median":0.0219,"swaps_per_generation_median":8.0,"cohort_mean_score_median_capped":1.0275,"cohort_mean_score_median_uncapped":4.295,"cohort_mean_score_median_control":0.9325},
          {"generation":39,"cap_met_rate_across_30_replicates":0.0667,"residual_breach_median":0.0169,"swaps_per_generation_median":7.5,"cohort_mean_score_median_capped":1.07,"cohort_mean_score_median_uncapped":4.415,"cohort_mean_score_median_control":0.9475},
          {"generation":40,"cap_met_rate_across_30_replicates":0.2,"residual_breach_median":0.0169,"swaps_per_generation_median":5.5,"cohort_mean_score_median_capped":1.055,"cohort_mean_score_median_uncapped":4.5275,"cohort_mean_score_median_control":0.9875}
        ],
        "0.25": [
          {"generation":1,"cap_met_rate_across_30_replicates":0.9667,"residual_breach_median":-0.0012,"swaps_per_generation_median":5.0,"cohort_mean_score_median_capped":1.0775,"cohort_mean_score_median_uncapped":1.1025,"cohort_mean_score_median_control":0.9625},
          {"generation":2,"cap_met_rate_across_30_replicates":0.8667,"residual_breach_median":-0.0,"swaps_per_generation_median":14.0,"cohort_mean_score_median_capped":1.115,"cohort_mean_score_median_uncapped":1.3075,"cohort_mean_score_median_control":0.9775},
          {"generation":3,"cap_met_rate_across_30_replicates":0.7,"residual_breach_median":0.0,"swaps_per_generation_median":14.5,"cohort_mean_score_median_capped":1.16,"cohort_mean_score_median_uncapped":1.48,"cohort_mean_score_median_control":1.0},
          {"generation":4,"cap_met_rate_across_30_replicates":0.5667,"residual_breach_median":0.0,"swaps_per_generation_median":12.5,"cohort_mean_score_median_capped":1.18,"cohort_mean_score_median_uncapped":1.6825,"cohort_mean_score_median_control":0.9875},
          {"generation":5,"cap_met_rate_across_30_replicates":0.5667,"residual_breach_median":0.0,"swaps_per_generation_median":18.0,"cohort_mean_score_median_capped":1.175,"cohort_mean_score_median_uncapped":1.9225,"cohort_mean_score_median_control":0.995},
          {"generation":6,"cap_met_rate_across_30_replicates":0.6,"residual_breach_median":0.0,"swaps_per_generation_median":20.0,"cohort_mean_score_median_capped":1.18,"cohort_mean_score_median_uncapped":2.225,"cohort_mean_score_median_control":0.9625},
          {"generation":7,"cap_met_rate_across_30_replicates":0.6667,"residual_breach_median":0.0,"swaps_per_generation_median":13.0,"cohort_mean_score_median_capped":1.185,"cohort_mean_score_median_uncapped":2.3825,"cohort_mean_score_median_control":0.9925},
          {"generation":8,"cap_met_rate_across_30_replicates":0.6,"residual_breach_median":0.0,"swaps_per_generation_median":17.0,"cohort_mean_score_median_capped":1.195,"cohort_mean_score_median_uncapped":2.62,"cohort_mean_score_median_control":0.9775},
          {"generation":9,"cap_met_rate_across_30_replicates":0.6,"residual_breach_median":0.0,"swaps_per_generation_median":19.0,"cohort_mean_score_median_capped":1.1875,"cohort_mean_score_median_uncapped":2.89,"cohort_mean_score_median_control":1.015},
          {"generation":10,"cap_met_rate_across_30_replicates":0.5,"residual_breach_median":0.0006,"swaps_per_generation_median":17.0,"cohort_mean_score_median_capped":1.2075,"cohort_mean_score_median_uncapped":3.11,"cohort_mean_score_median_control":0.9375},
          {"generation":11,"cap_met_rate_across_30_replicates":0.4667,"residual_breach_median":0.0012,"swaps_per_generation_median":19.5,"cohort_mean_score_median_capped":1.2275,"cohort_mean_score_median_uncapped":3.3475,"cohort_mean_score_median_control":0.96},
          {"generation":12,"cap_met_rate_across_30_replicates":0.3,"residual_breach_median":0.0031,"swaps_per_generation_median":18.5,"cohort_mean_score_median_capped":1.2375,"cohort_mean_score_median_uncapped":3.63,"cohort_mean_score_median_control":0.9575},
          {"generation":13,"cap_met_rate_across_30_replicates":0.4667,"residual_breach_median":0.0013,"swaps_per_generation_median":17.0,"cohort_mean_score_median_capped":1.2025,"cohort_mean_score_median_uncapped":3.865,"cohort_mean_score_median_control":0.895},
          {"generation":14,"cap_met_rate_across_30_replicates":0.5,"residual_breach_median":0.0006,"swaps_per_generation_median":15.5,"cohort_mean_score_median_capped":1.19,"cohort_mean_score_median_uncapped":4.075,"cohort_mean_score_median_control":0.96},
          {"generation":15,"cap_met_rate_across_30_replicates":0.4333,"residual_breach_median":0.0019,"swaps_per_generation_median":19.0,"cohort_mean_score_median_capped":1.19,"cohort_mean_score_median_uncapped":4.2325,"cohort_mean_score_median_control":0.9725},
          {"generation":16,"cap_met_rate_across_30_replicates":0.4333,"residual_breach_median":0.0013,"swaps_per_generation_median":15.5,"cohort_mean_score_median_capped":1.1875,"cohort_mean_score_median_uncapped":4.4475,"cohort_mean_score_median_control":0.935},
          {"generation":17,"cap_met_rate_across_30_replicates":0.6667,"residual_breach_median":0.0,"swaps_per_generation_median":15.5,"cohort_mean_score_median_capped":1.1925,"cohort_mean_score_median_uncapped":4.67,"cohort_mean_score_median_control":0.91},
          {"generation":18,"cap_met_rate_across_30_replicates":0.4333,"residual_breach_median":0.0019,"swaps_per_generation_median":17.5,"cohort_mean_score_median_capped":1.205,"cohort_mean_score_median_uncapped":4.88,"cohort_mean_score_median_control":0.9625},
          {"generation":19,"cap_met_rate_across_30_replicates":0.3667,"residual_breach_median":0.0019,"swaps_per_generation_median":17.5,"cohort_mean_score_median_capped":1.2125,"cohort_mean_score_median_uncapped":5.0575,"cohort_mean_score_median_control":0.9325},
          {"generation":20,"cap_met_rate_across_30_replicates":0.5333,"residual_breach_median":0.0,"swaps_per_generation_median":17.5,"cohort_mean_score_median_capped":1.2375,"cohort_mean_score_median_uncapped":5.3725,"cohort_mean_score_median_control":0.9075},
          {"generation":21,"cap_met_rate_across_30_replicates":0.3667,"residual_breach_median":0.0019,"swaps_per_generation_median":20.0,"cohort_mean_score_median_capped":1.2325,"cohort_mean_score_median_uncapped":5.565,"cohort_mean_score_median_control":0.9075},
          {"generation":22,"cap_met_rate_across_30_replicates":0.5333,"residual_breach_median":0.0,"swaps_per_generation_median":17.5,"cohort_mean_score_median_capped":1.215,"cohort_mean_score_median_uncapped":5.64,"cohort_mean_score_median_control":0.945},
          {"generation":23,"cap_met_rate_across_30_replicates":0.4333,"residual_breach_median":0.0012,"swaps_per_generation_median":16.5,"cohort_mean_score_median_capped":1.2,"cohort_mean_score_median_uncapped":5.9225,"cohort_mean_score_median_control":0.9},
          {"generation":24,"cap_met_rate_across_30_replicates":0.5,"residual_breach_median":0.0006,"swaps_per_generation_median":18.5,"cohort_mean_score_median_capped":1.205,"cohort_mean_score_median_uncapped":6.0875,"cohort_mean_score_median_control":0.9375},
          {"generation":25,"cap_met_rate_across_30_replicates":0.5333,"residual_breach_median":0.0,"swaps_per_generation_median":16.5,"cohort_mean_score_median_capped":1.2075,"cohort_mean_score_median_uncapped":6.225,"cohort_mean_score_median_control":1.005},
          {"generation":26,"cap_met_rate_across_30_replicates":0.4667,"residual_breach_median":0.0012,"swaps_per_generation_median":17.5,"cohort_mean_score_median_capped":1.215,"cohort_mean_score_median_uncapped":6.39,"cohort_mean_score_median_control":0.9725},
          {"generation":27,"cap_met_rate_across_30_replicates":0.4333,"residual_breach_median":0.0012,"swaps_per_generation_median":18.0,"cohort_mean_score_median_capped":1.2175,"cohort_mean_score_median_uncapped":6.7025,"cohort_mean_score_median_control":1.02},
          {"generation":28,"cap_met_rate_across_30_replicates":0.5,"residual_breach_median":0.0006,"swaps_per_generation_median":19.5,"cohort_mean_score_median_capped":1.215,"cohort_mean_score_median_uncapped":6.8925,"cohort_mean_score_median_control":1.0},
          {"generation":29,"cap_met_rate_across_30_replicates":0.5,"residual_breach_median":0.0006,"swaps_per_generation_median":17.5,"cohort_mean_score_median_capped":1.21,"cohort_mean_score_median_uncapped":7.185,"cohort_mean_score_median_control":0.98},
          {"generation":30,"cap_met_rate_across_30_replicates":0.5,"residual_breach_median":0.0006,"swaps_per_generation_median":16.0,"cohort_mean_score_median_capped":1.2075,"cohort_mean_score_median_uncapped":7.2975,"cohort_mean_score_median_control":0.9525},
          {"generation":31,"cap_met_rate_across_30_replicates":0.5333,"residual_breach_median":0.0,"swaps_per_generation_median":15.0,"cohort_mean_score_median_capped":1.23,"cohort_mean_score_median_uncapped":7.415,"cohort_mean_score_median_control":0.915},
          {"generation":32,"cap_met_rate_across_30_replicates":0.6,"residual_breach_median":0.0,"swaps_per_generation_median":15.5,"cohort_mean_score_median_capped":1.18,"cohort_mean_score_median_uncapped":7.565,"cohort_mean_score_median_control":0.9625},
          {"generation":33,"cap_met_rate_across_30_replicates":0.4667,"residual_breach_median":0.0013,"swaps_per_generation_median":20.5,"cohort_mean_score_median_capped":1.2075,"cohort_mean_score_median_uncapped":7.6175,"cohort_mean_score_median_control":0.8875},
          {"generation":34,"cap_met_rate_across_30_replicates":0.5,"residual_breach_median":0.0006,"swaps_per_generation_median":20.5,"cohort_mean_score_median_capped":1.205,"cohort_mean_score_median_uncapped":7.645,"cohort_mean_score_median_control":0.8825},
          {"generation":35,"cap_met_rate_across_30_replicates":0.4667,"residual_breach_median":0.0013,"swaps_per_generation_median":17.0,"cohort_mean_score_median_capped":1.2025,"cohort_mean_score_median_uncapped":7.675,"cohort_mean_score_median_control":0.8975},
          {"generation":36,"cap_met_rate_across_30_replicates":0.4,"residual_breach_median":0.0025,"swaps_per_generation_median":15.0,"cohort_mean_score_median_capped":1.215,"cohort_mean_score_median_uncapped":7.75,"cohort_mean_score_median_control":0.9175},
          {"generation":37,"cap_met_rate_across_30_replicates":0.4667,"residual_breach_median":0.0012,"swaps_per_generation_median":19.5,"cohort_mean_score_median_capped":1.225,"cohort_mean_score_median_uncapped":7.8,"cohort_mean_score_median_control":0.96},
          {"generation":38,"cap_met_rate_across_30_replicates":0.5,"residual_breach_median":0.0006,"swaps_per_generation_median":14.5,"cohort_mean_score_median_capped":1.21,"cohort_mean_score_median_uncapped":7.825,"cohort_mean_score_median_control":0.9325},
          {"generation":39,"cap_met_rate_across_30_replicates":0.5667,"residual_breach_median":0.0,"swaps_per_generation_median":15.0,"cohort_mean_score_median_capped":1.2175,"cohort_mean_score_median_uncapped":7.8775,"cohort_mean_score_median_control":0.9475},
          {"generation":40,"cap_met_rate_across_30_replicates":0.5667,"residual_breach_median":0.0,"swaps_per_generation_median":18.0,"cohort_mean_score_median_capped":1.21,"cohort_mean_score_median_uncapped":7.88,"cohort_mean_score_median_control":0.9875}
        ],
        "0.50": [
          {"generation":1,"cap_met_rate_across_30_replicates":1.0,"residual_breach_median":-0.0,"swaps_per_generation_median":9.5,"cohort_mean_score_median_capped":1.1425,"cohort_mean_score_median_uncapped":1.2625,"cohort_mean_score_median_control":0.9625},
          {"generation":2,"cap_met_rate_across_30_replicates":0.9667,"residual_breach_median":-0.0,"swaps_per_generation_median":27.0,"cohort_mean_score_median_capped":1.19,"cohort_mean_score_median_uncapped":1.65,"cohort_mean_score_median_control":0.9775},
          {"generation":3,"cap_met_rate_across_30_replicates":0.9667,"residual_breach_median":0.0,"swaps_per_generation_median":31.5,"cohort_mean_score_median_capped":1.2475,"cohort_mean_score_median_uncapped":2.0525,"cohort_mean_score_median_control":1.0},
          {"generation":4,"cap_met_rate_across_30_replicates":0.8667,"residual_breach_median":0.0,"swaps_per_generation_median":36.0,"cohort_mean_score_median_capped":1.26,"cohort_mean_score_median_uncapped":2.565,"cohort_mean_score_median_control":0.9875},
          {"generation":5,"cap_met_rate_across_30_replicates":0.9,"residual_breach_median":0.0,"swaps_per_generation_median":36.0,"cohort_mean_score_median_capped":1.2775,"cohort_mean_score_median_uncapped":3.005,"cohort_mean_score_median_control":0.995},
          {"generation":6,"cap_met_rate_across_30_replicates":0.9,"residual_breach_median":0.0,"swaps_per_generation_median":37.5,"cohort_mean_score_median_capped":1.26,"cohort_mean_score_median_uncapped":3.4475,"cohort_mean_score_median_control":0.9625},
          {"generation":7,"cap_met_rate_across_30_replicates":0.8,"residual_breach_median":0.0,"swaps_per_generation_median":34.5,"cohort_mean_score_median_capped":1.28,"cohort_mean_score_median_uncapped":3.9575,"cohort_mean_score_median_control":0.9925},
          {"generation":8,"cap_met_rate_across_30_replicates":0.8667,"residual_breach_median":0.0,"swaps_per_generation_median":39.0,"cohort_mean_score_median_capped":1.2675,"cohort_mean_score_median_uncapped":4.4025,"cohort_mean_score_median_control":0.9775},
          {"generation":9,"cap_met_rate_across_30_replicates":0.9333,"residual_breach_median":0.0,"swaps_per_generation_median":36.0,"cohort_mean_score_median_capped":1.26,"cohort_mean_score_median_uncapped":4.8675,"cohort_mean_score_median_control":1.015},
          {"generation":10,"cap_met_rate_across_30_replicates":0.8667,"residual_breach_median":0.0,"swaps_per_generation_median":40.5,"cohort_mean_score_median_capped":1.27,"cohort_mean_score_median_uncapped":5.3475,"cohort_mean_score_median_control":0.9375},
          {"generation":11,"cap_met_rate_across_30_replicates":0.8,"residual_breach_median":0.0,"swaps_per_generation_median":39.0,"cohort_mean_score_median_capped":1.27,"cohort_mean_score_median_uncapped":5.86,"cohort_mean_score_median_control":0.96},
          {"generation":12,"cap_met_rate_across_30_replicates":0.7,"residual_breach_median":0.0,"swaps_per_generation_median":42.0,"cohort_mean_score_median_capped":1.2875,"cohort_mean_score_median_uncapped":6.3225,"cohort_mean_score_median_control":0.9575},
          {"generation":13,"cap_met_rate_across_30_replicates":0.9333,"residual_breach_median":0.0,"swaps_per_generation_median":37.5,"cohort_mean_score_median_capped":1.28,"cohort_mean_score_median_uncapped":6.655,"cohort_mean_score_median_control":0.895},
          {"generation":14,"cap_met_rate_across_30_replicates":0.8667,"residual_breach_median":0.0,"swaps_per_generation_median":40.0,"cohort_mean_score_median_capped":1.2625,"cohort_mean_score_median_uncapped":7.0,"cohort_mean_score_median_control":0.96},
          {"generation":15,"cap_met_rate_across_30_replicates":0.9,"residual_breach_median":0.0,"swaps_per_generation_median":38.5,"cohort_mean_score_median_capped":1.2725,"cohort_mean_score_median_uncapped":7.395,"cohort_mean_score_median_control":0.9725},
          {"generation":16,"cap_met_rate_across_30_replicates":0.8,"residual_breach_median":0.0,"swaps_per_generation_median":42.0,"cohort_mean_score_median_capped":1.2775,"cohort_mean_score_median_uncapped":7.5725,"cohort_mean_score_median_control":0.935},
          {"generation":17,"cap_met_rate_across_30_replicates":0.9333,"residual_breach_median":0.0,"swaps_per_generation_median":42.0,"cohort_mean_score_median_capped":1.2775,"cohort_mean_score_median_uncapped":7.79,"cohort_mean_score_median_control":0.91},
          {"generation":18,"cap_met_rate_across_30_replicates":0.9,"residual_breach_median":0.0,"swaps_per_generation_median":37.5,"cohort_mean_score_median_capped":1.2775,"cohort_mean_score_median_uncapped":7.8675,"cohort_mean_score_median_control":0.9625},
          {"generation":19,"cap_met_rate_across_30_replicates":0.9,"residual_breach_median":0.0,"swaps_per_generation_median":39.5,"cohort_mean_score_median_capped":1.26,"cohort_mean_score_median_uncapped":7.93,"cohort_mean_score_median_control":0.9325},
          {"generation":20,"cap_met_rate_across_30_replicates":0.8333,"residual_breach_median":0.0,"swaps_per_generation_median":36.5,"cohort_mean_score_median_capped":1.28,"cohort_mean_score_median_uncapped":7.9725,"cohort_mean_score_median_control":0.9075},
          {"generation":21,"cap_met_rate_across_30_replicates":0.7667,"residual_breach_median":0.0,"swaps_per_generation_median":36.5,"cohort_mean_score_median_capped":1.27,"cohort_mean_score_median_uncapped":7.9825,"cohort_mean_score_median_control":0.9075},
          {"generation":22,"cap_met_rate_across_30_replicates":0.8333,"residual_breach_median":0.0,"swaps_per_generation_median":39.0,"cohort_mean_score_median_capped":1.2725,"cohort_mean_score_median_uncapped":7.995,"cohort_mean_score_median_control":0.945},
          {"generation":23,"cap_met_rate_across_30_replicates":0.8333,"residual_breach_median":0.0,"swaps_per_generation_median":40.5,"cohort_mean_score_median_capped":1.275,"cohort_mean_score_median_uncapped":8.0,"cohort_mean_score_median_control":0.9},
          {"generation":24,"cap_met_rate_across_30_replicates":0.8,"residual_breach_median":0.0,"swaps_per_generation_median":41.5,"cohort_mean_score_median_capped":1.27,"cohort_mean_score_median_uncapped":8.0,"cohort_mean_score_median_control":0.9375},
          {"generation":25,"cap_met_rate_across_30_replicates":0.8333,"residual_breach_median":0.0,"swaps_per_generation_median":39.5,"cohort_mean_score_median_capped":1.275,"cohort_mean_score_median_uncapped":8.0,"cohort_mean_score_median_control":1.005},
          {"generation":26,"cap_met_rate_across_30_replicates":0.7667,"residual_breach_median":0.0,"swaps_per_generation_median":37.0,"cohort_mean_score_median_capped":1.2725,"cohort_mean_score_median_uncapped":8.0,"cohort_mean_score_median_control":0.9725},
          {"generation":27,"cap_met_rate_across_30_replicates":0.7,"residual_breach_median":0.0,"swaps_per_generation_median":39.0,"cohort_mean_score_median_capped":1.27,"cohort_mean_score_median_uncapped":8.0,"cohort_mean_score_median_control":1.02},
          {"generation":28,"cap_met_rate_across_30_replicates":0.8667,"residual_breach_median":0.0,"swaps_per_generation_median":39.5,"cohort_mean_score_median_capped":1.275,"cohort_mean_score_median_uncapped":8.0,"cohort_mean_score_median_control":1.0},
          {"generation":29,"cap_met_rate_across_30_replicates":0.8,"residual_breach_median":0.0,"swaps_per_generation_median":42.5,"cohort_mean_score_median_capped":1.2725,"cohort_mean_score_median_uncapped":8.0,"cohort_mean_score_median_control":0.98},
          {"generation":30,"cap_met_rate_across_30_replicates":0.7667,"residual_breach_median":0.0,"swaps_per_generation_median":39.0,"cohort_mean_score_median_capped":1.2725,"cohort_mean_score_median_uncapped":8.0,"cohort_mean_score_median_control":0.9525},
          {"generation":31,"cap_met_rate_across_30_replicates":0.8,"residual_breach_median":0.0,"swaps_per_generation_median":42.0,"cohort_mean_score_median_capped":1.2725,"cohort_mean_score_median_uncapped":8.0,"cohort_mean_score_median_control":0.915},
          {"generation":32,"cap_met_rate_across_30_replicates":0.7333,"residual_breach_median":0.0,"swaps_per_generation_median":38.0,"cohort_mean_score_median_capped":1.2875,"cohort_mean_score_median_uncapped":8.0,"cohort_mean_score_median_control":0.9625},
          {"generation":33,"cap_met_rate_across_30_replicates":0.8667,"residual_breach_median":0.0,"swaps_per_generation_median":38.5,"cohort_mean_score_median_capped":1.27,"cohort_mean_score_median_uncapped":8.0,"cohort_mean_score_median_control":0.8875},
          {"generation":34,"cap_met_rate_across_30_replicates":0.8667,"residual_breach_median":0.0,"swaps_per_generation_median":36.0,"cohort_mean_score_median_capped":1.28,"cohort_mean_score_median_uncapped":8.0,"cohort_mean_score_median_control":0.8825},
          {"generation":35,"cap_met_rate_across_30_replicates":0.8333,"residual_breach_median":0.0,"swaps_per_generation_median":39.5,"cohort_mean_score_median_capped":1.275,"cohort_mean_score_median_uncapped":8.0,"cohort_mean_score_median_control":0.8975},
          {"generation":36,"cap_met_rate_across_30_replicates":0.8,"residual_breach_median":0.0,"swaps_per_generation_median":34.5,"cohort_mean_score_median_capped":1.28,"cohort_mean_score_median_uncapped":8.0,"cohort_mean_score_median_control":0.9175},
          {"generation":37,"cap_met_rate_across_30_replicates":0.8333,"residual_breach_median":0.0,"swaps_per_generation_median":36.5,"cohort_mean_score_median_capped":1.29,"cohort_mean_score_median_uncapped":8.0,"cohort_mean_score_median_control":0.96},
          {"generation":38,"cap_met_rate_across_30_replicates":0.7667,"residual_breach_median":0.0,"swaps_per_generation_median":36.5,"cohort_mean_score_median_capped":1.28,"cohort_mean_score_median_uncapped":8.0,"cohort_mean_score_median_control":0.9325},
          {"generation":39,"cap_met_rate_across_30_replicates":0.8,"residual_breach_median":0.0,"swaps_per_generation_median":37.5,"cohort_mean_score_median_capped":1.275,"cohort_mean_score_median_uncapped":8.0,"cohort_mean_score_median_control":0.9475},
          {"generation":40,"cap_met_rate_across_30_replicates":0.7667,"residual_breach_median":0.0,"swaps_per_generation_median":38.0,"cohort_mean_score_median_capped":1.28,"cohort_mean_score_median_uncapped":8.0,"cohort_mean_score_median_control":0.9875}
        ],
        "1.00": [
          {"generation":1,"cap_met_rate_across_30_replicates":1.0,"residual_breach_median":0.0,"swaps_per_generation_median":33.5,"cohort_mean_score_median_capped":1.2,"cohort_mean_score_median_uncapped":1.55,"cohort_mean_score_median_control":0.9625},
          {"generation":2,"cap_met_rate_across_30_replicates":1.0,"residual_breach_median":0.0,"swaps_per_generation_median":78.5,"cohort_mean_score_median_capped":1.24,"cohort_mean_score_median_uncapped":2.4425,"cohort_mean_score_median_control":0.9775},
          {"generation":3,"cap_met_rate_across_30_replicates":1.0,"residual_breach_median":0.0,"swaps_per_generation_median":87.5,"cohort_mean_score_median_capped":1.2725,"cohort_mean_score_median_uncapped":3.4,"cohort_mean_score_median_control":1.0},
          {"generation":4,"cap_met_rate_across_30_replicates":1.0,"residual_breach_median":0.0,"swaps_per_generation_median":89.0,"cohort_mean_score_median_capped":1.2675,"cohort_mean_score_median_uncapped":4.3725,"cohort_mean_score_median_control":0.9875},
          {"generation":5,"cap_met_rate_across_30_replicates":1.0,"residual_breach_median":0.0,"swaps_per_generation_median":90.0,"cohort_mean_score_median_capped":1.2775,"cohort_mean_score_median_uncapped":5.2875,"cohort_mean_score_median_control":0.995},
          {"generation":6,"cap_met_rate_across_30_replicates":1.0,"residual_breach_median":0.0,"swaps_per_generation_median":88.5,"cohort_mean_score_median_capped":1.2775,"cohort_mean_score_median_uncapped":6.125,"cohort_mean_score_median_control":0.9625},
          {"generation":7,"cap_met_rate_across_30_replicates":1.0,"residual_breach_median":0.0,"swaps_per_generation_median":87.5,"cohort_mean_score_median_capped":1.2775,"cohort_mean_score_median_uncapped":6.8675,"cohort_mean_score_median_control":0.9925},
          {"generation":8,"cap_met_rate_across_30_replicates":1.0,"residual_breach_median":0.0,"swaps_per_generation_median":92.5,"cohort_mean_score_median_capped":1.28,"cohort_mean_score_median_uncapped":7.6,"cohort_mean_score_median_control":0.9775},
          {"generation":9,"cap_met_rate_across_30_replicates":1.0,"residual_breach_median":0.0,"swaps_per_generation_median":95.5,"cohort_mean_score_median_capped":1.275,"cohort_mean_score_median_uncapped":7.97,"cohort_mean_score_median_control":1.015},
          {"generation":10,"cap_met_rate_across_30_replicates":1.0,"residual_breach_median":0.0,"swaps_per_generation_median":92.0,"cohort_mean_score_median_capped":1.29,"cohort_mean_score_median_uncapped":8.0,"cohort_mean_score_median_control":0.9375},
          {"generation":11,"cap_met_rate_across_30_replicates":1.0,"residual_breach_median":0.0,"swaps_per_generation_median":91.5,"cohort_mean_score_median_capped":1.28,"cohort_mean_score_median_uncapped":8.0,"cohort_mean_score_median_control":0.96},
          {"generation":12,"cap_met_rate_across_30_replicates":1.0,"residual_breach_median":0.0,"swaps_per_generation_median":91.5,"cohort_mean_score_median_capped":1.29,"cohort_mean_score_median_uncapped":8.0,"cohort_mean_score_median_control":0.9575},
          {"generation":13,"cap_met_rate_across_30_replicates":1.0,"residual_breach_median":0.0,"swaps_per_generation_median":94.0,"cohort_mean_score_median_capped":1.285,"cohort_mean_score_median_uncapped":8.0,"cohort_mean_score_median_control":0.895},
          {"generation":14,"cap_met_rate_across_30_replicates":1.0,"residual_breach_median":0.0,"swaps_per_generation_median":94.0,"cohort_mean_score_median_capped":1.28,"cohort_mean_score_median_uncapped":8.0,"cohort_mean_score_median_control":0.96},
          {"generation":15,"cap_met_rate_across_30_replicates":1.0,"residual_breach_median":0.0,"swaps_per_generation_median":95.5,"cohort_mean_score_median_capped":1.2775,"cohort_mean_score_median_uncapped":8.0,"cohort_mean_score_median_control":0.9725},
          {"generation":16,"cap_met_rate_across_30_replicates":1.0,"residual_breach_median":0.0,"swaps_per_generation_median":93.5,"cohort_mean_score_median_capped":1.285,"cohort_mean_score_median_uncapped":8.0,"cohort_mean_score_median_control":0.935},
          {"generation":17,"cap_met_rate_across_30_replicates":1.0,"residual_breach_median":0.0,"swaps_per_generation_median":94.0,"cohort_mean_score_median_capped":1.2775,"cohort_mean_score_median_uncapped":8.0,"cohort_mean_score_median_control":0.91},
          {"generation":18,"cap_met_rate_across_30_replicates":0.9667,"residual_breach_median":0.0,"swaps_per_generation_median":93.5,"cohort_mean_score_median_capped":1.285,"cohort_mean_score_median_uncapped":8.0,"cohort_mean_score_median_control":0.9625},
          {"generation":19,"cap_met_rate_across_30_replicates":1.0,"residual_breach_median":0.0,"swaps_per_generation_median":93.5,"cohort_mean_score_median_capped":1.285,"cohort_mean_score_median_uncapped":8.0,"cohort_mean_score_median_control":0.9325},
          {"generation":20,"cap_met_rate_across_30_replicates":1.0,"residual_breach_median":0.0,"swaps_per_generation_median":90.5,"cohort_mean_score_median_capped":1.29,"cohort_mean_score_median_uncapped":8.0,"cohort_mean_score_median_control":0.9075},
          {"generation":21,"cap_met_rate_across_30_replicates":1.0,"residual_breach_median":0.0,"swaps_per_generation_median":92.5,"cohort_mean_score_median_capped":1.29,"cohort_mean_score_median_uncapped":8.0,"cohort_mean_score_median_control":0.9075},
          {"generation":22,"cap_met_rate_across_30_replicates":1.0,"residual_breach_median":0.0,"swaps_per_generation_median":90.0,"cohort_mean_score_median_capped":1.29,"cohort_mean_score_median_uncapped":8.0,"cohort_mean_score_median_control":0.945},
          {"generation":23,"cap_met_rate_across_30_replicates":1.0,"residual_breach_median":0.0,"swaps_per_generation_median":91.5,"cohort_mean_score_median_capped":1.285,"cohort_mean_score_median_uncapped":8.0,"cohort_mean_score_median_control":0.9},
          {"generation":24,"cap_met_rate_across_30_replicates":1.0,"residual_breach_median":0.0,"swaps_per_generation_median":91.0,"cohort_mean_score_median_capped":1.29,"cohort_mean_score_median_uncapped":8.0,"cohort_mean_score_median_control":0.9375},
          {"generation":25,"cap_met_rate_across_30_replicates":1.0,"residual_breach_median":0.0,"swaps_per_generation_median":92.5,"cohort_mean_score_median_capped":1.285,"cohort_mean_score_median_uncapped":8.0,"cohort_mean_score_median_control":1.005},
          {"generation":26,"cap_met_rate_across_30_replicates":1.0,"residual_breach_median":0.0,"swaps_per_generation_median":92.0,"cohort_mean_score_median_capped":1.29,"cohort_mean_score_median_uncapped":8.0,"cohort_mean_score_median_control":0.9725},
          {"generation":27,"cap_met_rate_across_30_replicates":0.9667,"residual_breach_median":0.0,"swaps_per_generation_median":90.5,"cohort_mean_score_median_capped":1.29,"cohort_mean_score_median_uncapped":8.0,"cohort_mean_score_median_control":1.02},
          {"generation":28,"cap_met_rate_across_30_replicates":1.0,"residual_breach_median":0.0,"swaps_per_generation_median":93.0,"cohort_mean_score_median_capped":1.29,"cohort_mean_score_median_uncapped":8.0,"cohort_mean_score_median_control":1.0},
          {"generation":29,"cap_met_rate_across_30_replicates":0.9667,"residual_breach_median":0.0,"swaps_per_generation_median":93.0,"cohort_mean_score_median_capped":1.2875,"cohort_mean_score_median_uncapped":8.0,"cohort_mean_score_median_control":0.98},
          {"generation":30,"cap_met_rate_across_30_replicates":1.0,"residual_breach_median":0.0,"swaps_per_generation_median":92.5,"cohort_mean_score_median_capped":1.29,"cohort_mean_score_median_uncapped":8.0,"cohort_mean_score_median_control":0.9525},
          {"generation":31,"cap_met_rate_across_30_replicates":0.9667,"residual_breach_median":0.0,"swaps_per_generation_median":89.0,"cohort_mean_score_median_capped":1.2925,"cohort_mean_score_median_uncapped":8.0,"cohort_mean_score_median_control":0.915},
          {"generation":32,"cap_met_rate_across_30_replicates":1.0,"residual_breach_median":0.0,"swaps_per_generation_median":93.0,"cohort_mean_score_median_capped":1.29,"cohort_mean_score_median_uncapped":8.0,"cohort_mean_score_median_control":0.9625},
          {"generation":33,"cap_met_rate_across_30_replicates":1.0,"residual_breach_median":0.0,"swaps_per_generation_median":92.5,"cohort_mean_score_median_capped":1.29,"cohort_mean_score_median_uncapped":8.0,"cohort_mean_score_median_control":0.8875},
          {"generation":34,"cap_met_rate_across_30_replicates":1.0,"residual_breach_median":0.0,"swaps_per_generation_median":94.0,"cohort_mean_score_median_capped":1.29,"cohort_mean_score_median_uncapped":8.0,"cohort_mean_score_median_control":0.8825},
          {"generation":35,"cap_met_rate_across_30_replicates":1.0,"residual_breach_median":0.0,"swaps_per_generation_median":91.0,"cohort_mean_score_median_capped":1.29,"cohort_mean_score_median_uncapped":8.0,"cohort_mean_score_median_control":0.8975},
          {"generation":36,"cap_met_rate_across_30_replicates":1.0,"residual_breach_median":0.0,"swaps_per_generation_median":90.0,"cohort_mean_score_median_capped":1.29,"cohort_mean_score_median_uncapped":8.0,"cohort_mean_score_median_control":0.9175},
          {"generation":37,"cap_met_rate_across_30_replicates":1.0,"residual_breach_median":0.0,"swaps_per_generation_median":93.5,"cohort_mean_score_median_capped":1.2775,"cohort_mean_score_median_uncapped":8.0,"cohort_mean_score_median_control":0.96},
          {"generation":38,"cap_met_rate_across_30_replicates":1.0,"residual_breach_median":0.0,"swaps_per_generation_median":91.0,"cohort_mean_score_median_capped":1.2775,"cohort_mean_score_median_uncapped":8.0,"cohort_mean_score_median_control":0.9325},
          {"generation":39,"cap_met_rate_across_30_replicates":1.0,"residual_breach_median":0.0,"swaps_per_generation_median":94.0,"cohort_mean_score_median_capped":1.2775,"cohort_mean_score_median_uncapped":8.0,"cohort_mean_score_median_control":0.9475},
          {"generation":40,"cap_met_rate_across_30_replicates":1.0,"residual_breach_median":0.0,"swaps_per_generation_median":90.5,"cohort_mean_score_median_capped":1.2775,"cohort_mean_score_median_uncapped":8.0,"cohort_mean_score_median_control":0.9875}
        ]
      },
      "Height-like": {
        "0.10": [
          {"generation":1,"cap_met_rate_across_30_replicates":0.8,"residual_breach_median":-0.0012,"swaps_per_generation_median":1.0,"cohort_mean_score_median_capped":0.98,"cohort_mean_score_median_uncapped":0.985,"cohort_mean_score_median_control":0.9625},
          {"generation":2,"cap_met_rate_across_30_replicates":0.6,"residual_breach_median":-0.0006,"swaps_per_generation_median":1.5,"cohort_mean_score_median_capped":1.0125,"cohort_mean_score_median_uncapped":1.035,"cohort_mean_score_median_control":0.9775},
          {"generation":3,"cap_met_rate_across_30_replicates":0.3333,"residual_breach_median":0.0031,"swaps_per_generation_median":4.0,"cohort_mean_score_median_capped":1.04,"cohort_mean_score_median_uncapped":1.1075,"cohort_mean_score_median_control":1.0},
          {"generation":4,"cap_met_rate_across_30_replicates":0.3333,"residual_breach_median":0.0044,"swaps_per_generation_median":3.0,"cohort_mean_score_median_capped":1.0425,"cohort_mean_score_median_uncapped":1.13,"cohort_mean_score_median_control":0.9875},
          {"generation":5,"cap_met_rate_across_30_replicates":0.2333,"residual_breach_median":0.0088,"swaps_per_generation_median":3.5,"cohort_mean_score_median_capped":1.06,"cohort_mean_score_median_uncapped":1.165,"cohort_mean_score_median_control":0.995},
          {"generation":6,"cap_met_rate_across_30_replicates":0.2333,"residual_breach_median":0.01,"swaps_per_generation_median":3.5,"cohort_mean_score_median_capped":1.02,"cohort_mean_score_median_uncapped":1.1675,"cohort_mean_score_median_control":0.9625},
          {"generation":7,"cap_met_rate_across_30_replicates":0.1667,"residual_breach_median":0.01,"swaps_per_generation_median":4.0,"cohort_mean_score_median_capped":0.9925,"cohort_mean_score_median_uncapped":1.225,"cohort_mean_score_median_control":0.9925},
          {"generation":8,"cap_met_rate_across_30_replicates":0.2667,"residual_breach_median":0.0131,"swaps_per_generation_median":4.0,"cohort_mean_score_median_capped":0.9925,"cohort_mean_score_median_uncapped":1.205,"cohort_mean_score_median_control":0.9775},
          {"generation":9,"cap_met_rate_across_30_replicates":0.2333,"residual_breach_median":0.0113,"swaps_per_generation_median":3.0,"cohort_mean_score_median_capped":0.975,"cohort_mean_score_median_uncapped":1.24,"cohort_mean_score_median_control":1.015},
          {"generation":10,"cap_met_rate_across_30_replicates":0.2667,"residual_breach_median":0.0081,"swaps_per_generation_median":4.0,"cohort_mean_score_median_capped":1.01,"cohort_mean_score_median_uncapped":1.26,"cohort_mean_score_median_control":0.9375},
          {"generation":11,"cap_met_rate_across_30_replicates":0.1333,"residual_breach_median":0.0119,"swaps_per_generation_median":4.0,"cohort_mean_score_median_capped":1.0025,"cohort_mean_score_median_uncapped":1.315,"cohort_mean_score_median_control":0.96},
          {"generation":12,"cap_met_rate_across_30_replicates":0.1333,"residual_breach_median":0.0138,"swaps_per_generation_median":5.0,"cohort_mean_score_median_capped":0.9875,"cohort_mean_score_median_uncapped":1.3475,"cohort_mean_score_median_control":0.9575},
          {"generation":13,"cap_met_rate_across_30_replicates":0.1667,"residual_breach_median":0.0119,"swaps_per_generation_median":3.0,"cohort_mean_score_median_capped":1.03,"cohort_mean_score_median_uncapped":1.43,"cohort_mean_score_median_control":0.895},
          {"generation":14,"cap_met_rate_across_30_replicates":0.2,"residual_breach_median":0.0156,"swaps_per_generation_median":4.0,"cohort_mean_score_median_capped":1.0,"cohort_mean_score_median_uncapped":1.4775,"cohort_mean_score_median_control":0.96},
          {"generation":15,"cap_met_rate_across_30_replicates":0.2667,"residual_breach_median":0.0106,"swaps_per_generation_median":4.5,"cohort_mean_score_median_capped":1.0225,"cohort_mean_score_median_uncapped":1.48,"cohort_mean_score_median_control":0.9725},
          {"generation":16,"cap_met_rate_across_30_replicates":0.2667,"residual_breach_median":0.0106,"swaps_per_generation_median":4.0,"cohort_mean_score_median_capped":1.0175,"cohort_mean_score_median_uncapped":1.555,"cohort_mean_score_median_control":0.935},
          {"generation":17,"cap_met_rate_across_30_replicates":0.2667,"residual_breach_median":0.0119,"swaps_per_generation_median":5.0,"cohort_mean_score_median_capped":0.975,"cohort_mean_score_median_uncapped":1.6425,"cohort_mean_score_median_control":0.91},
          {"generation":18,"cap_met_rate_across_30_replicates":0.2667,"residual_breach_median":0.0131,"swaps_per_generation_median":3.5,"cohort_mean_score_median_capped":0.9875,"cohort_mean_score_median_uncapped":1.7,"cohort_mean_score_median_control":0.9625},
          {"generation":19,"cap_met_rate_across_30_replicates":0.1667,"residual_breach_median":0.0144,"swaps_per_generation_median":5.0,"cohort_mean_score_median_capped":0.9875,"cohort_mean_score_median_uncapped":1.7375,"cohort_mean_score_median_control":0.9325},
          {"generation":20,"cap_met_rate_across_30_replicates":0.1,"residual_breach_median":0.0163,"swaps_per_generation_median":4.0,"cohort_mean_score_median_capped":1.025,"cohort_mean_score_median_uncapped":1.7125,"cohort_mean_score_median_control":0.9075},
          {"generation":21,"cap_met_rate_across_30_replicates":0.2,"residual_breach_median":0.0187,"swaps_per_generation_median":5.0,"cohort_mean_score_median_capped":1.0025,"cohort_mean_score_median_uncapped":1.8075,"cohort_mean_score_median_control":0.9075},
          {"generation":22,"cap_met_rate_across_30_replicates":0.2667,"residual_breach_median":0.0119,"swaps_per_generation_median":3.0,"cohort_mean_score_median_capped":0.995,"cohort_mean_score_median_uncapped":1.8125,"cohort_mean_score_median_control":0.945},
          {"generation":23,"cap_met_rate_across_30_replicates":0.1333,"residual_breach_median":0.0113,"swaps_per_generation_median":5.0,"cohort_mean_score_median_capped":1.045,"cohort_mean_score_median_uncapped":1.8875,"cohort_mean_score_median_control":0.9},
          {"generation":24,"cap_met_rate_across_30_replicates":0.2,"residual_breach_median":0.0138,"swaps_per_generation_median":4.5,"cohort_mean_score_median_capped":1.04,"cohort_mean_score_median_uncapped":1.8975,"cohort_mean_score_median_control":0.9375},
          {"generation":25,"cap_met_rate_across_30_replicates":0.2333,"residual_breach_median":0.015,"swaps_per_generation_median":5.0,"cohort_mean_score_median_capped":1.0425,"cohort_mean_score_median_uncapped":1.905,"cohort_mean_score_median_control":1.005},
          {"generation":26,"cap_met_rate_across_30_replicates":0.2,"residual_breach_median":0.0156,"swaps_per_generation_median":4.0,"cohort_mean_score_median_capped":1.05,"cohort_mean_score_median_uncapped":1.9825,"cohort_mean_score_median_control":0.9725},
          {"generation":27,"cap_met_rate_across_30_replicates":0.1667,"residual_breach_median":0.0163,"swaps_per_generation_median":3.5,"cohort_mean_score_median_capped":1.04,"cohort_mean_score_median_uncapped":2.07,"cohort_mean_score_median_control":1.02},
          {"generation":28,"cap_met_rate_across_30_replicates":0.2,"residual_breach_median":0.0175,"swaps_per_generation_median":2.0,"cohort_mean_score_median_capped":0.98,"cohort_mean_score_median_uncapped":1.9875,"cohort_mean_score_median_control":1.0},
          {"generation":29,"cap_met_rate_across_30_replicates":0.2333,"residual_breach_median":0.015,"swaps_per_generation_median":3.0,"cohort_mean_score_median_capped":0.9775,"cohort_mean_score_median_uncapped":2.065,"cohort_mean_score_median_control":0.98},
          {"generation":30,"cap_met_rate_across_30_replicates":0.2,"residual_breach_median":0.0169,"swaps_per_generation_median":4.0,"cohort_mean_score_median_capped":1.0025,"cohort_mean_score_median_uncapped":2.15,"cohort_mean_score_median_control":0.9525},
          {"generation":31,"cap_met_rate_across_30_replicates":0.1333,"residual_breach_median":0.0175,"swaps_per_generation_median":4.5,"cohort_mean_score_median_capped":0.9825,"cohort_mean_score_median_uncapped":2.28,"cohort_mean_score_median_control":0.915},
          {"generation":32,"cap_met_rate_across_30_replicates":0.1333,"residual_breach_median":0.0225,"swaps_per_generation_median":4.0,"cohort_mean_score_median_capped":0.965,"cohort_mean_score_median_uncapped":2.2525,"cohort_mean_score_median_control":0.9625},
          {"generation":33,"cap_met_rate_across_30_replicates":0.1667,"residual_breach_median":0.0231,"swaps_per_generation_median":4.0,"cohort_mean_score_median_capped":0.925,"cohort_mean_score_median_uncapped":2.32,"cohort_mean_score_median_control":0.8875},
          {"generation":34,"cap_met_rate_across_30_replicates":0.2,"residual_breach_median":0.0212,"swaps_per_generation_median":3.0,"cohort_mean_score_median_capped":0.945,"cohort_mean_score_median_uncapped":2.31,"cohort_mean_score_median_control":0.8825},
          {"generation":35,"cap_met_rate_across_30_replicates":0.1333,"residual_breach_median":0.0212,"swaps_per_generation_median":4.0,"cohort_mean_score_median_capped":0.9325,"cohort_mean_score_median_uncapped":2.4475,"cohort_mean_score_median_control":0.8975},
          {"generation":36,"cap_met_rate_across_30_replicates":0.1333,"residual_breach_median":0.0225,"swaps_per_generation_median":4.0,"cohort_mean_score_median_capped":0.9125,"cohort_mean_score_median_uncapped":2.495,"cohort_mean_score_median_control":0.9175},
          {"generation":37,"cap_met_rate_across_30_replicates":0.1667,"residual_breach_median":0.0175,"swaps_per_generation_median":2.5,"cohort_mean_score_median_capped":0.96,"cohort_mean_score_median_uncapped":2.5825,"cohort_mean_score_median_control":0.96},
          {"generation":38,"cap_met_rate_across_30_replicates":0.1667,"residual_breach_median":0.0125,"swaps_per_generation_median":4.0,"cohort_mean_score_median_capped":0.945,"cohort_mean_score_median_uncapped":2.59,"cohort_mean_score_median_control":0.9325},
          {"generation":39,"cap_met_rate_across_30_replicates":0.1667,"residual_breach_median":0.0112,"swaps_per_generation_median":4.0,"cohort_mean_score_median_capped":0.9475,"cohort_mean_score_median_uncapped":2.65,"cohort_mean_score_median_control":0.9475},
          {"generation":40,"cap_met_rate_across_30_replicates":0.2667,"residual_breach_median":0.0081,"swaps_per_generation_median":3.5,"cohort_mean_score_median_capped":0.9675,"cohort_mean_score_median_uncapped":2.6175,"cohort_mean_score_median_control":0.9875}
        ],
        "0.25": [
          {"generation":1,"cap_met_rate_across_30_replicates":0.9667,"residual_breach_median":-0.0012,"swaps_per_generation_median":1.5,"cohort_mean_score_median_capped":1.0175,"cohort_mean_score_median_uncapped":1.03,"cohort_mean_score_median_control":0.9625},
          {"generation":2,"cap_met_rate_across_30_replicates":0.8667,"residual_breach_median":-0.0012,"swaps_per_generation_median":4.0,"cohort_mean_score_median_capped":1.0425,"cohort_mean_score_median_uncapped":1.14,"cohort_mean_score_median_control":0.9775},
          {"generation":3,"cap_met_rate_across_30_replicates":0.7333,"residual_breach_median":0.0,"swaps_per_generation_median":8.0,"cohort_mean_score_median_capped":1.0825,"cohort_mean_score_median_uncapped":1.2625,"cohort_mean_score_median_control":1.0},
          {"generation":4,"cap_met_rate_across_30_replicates":0.6333,"residual_breach_median":0.0,"swaps_per_generation_median":6.5,"cohort_mean_score_median_capped":1.0975,"cohort_mean_score_median_uncapped":1.325,"cohort_mean_score_median_control":0.9875},
          {"generation":5,"cap_met_rate_across_30_replicates":0.7,"residual_breach_median":0.0,"swaps_per_generation_median":9.0,"cohort_mean_score_median_capped":1.105,"cohort_mean_score_median_uncapped":1.4125,"cohort_mean_score_median_control":0.995},
          {"generation":6,"cap_met_rate_across_30_replicates":0.7333,"residual_breach_median":0.0,"swaps_per_generation_median":9.0,"cohort_mean_score_median_capped":1.11,"cohort_mean_score_median_uncapped":1.56,"cohort_mean_score_median_control":0.9625},
          {"generation":7,"cap_met_rate_across_30_replicates":0.6333,"residual_breach_median":0.0,"swaps_per_generation_median":7.0,"cohort_mean_score_median_capped":1.13,"cohort_mean_score_median_uncapped":1.695,"cohort_mean_score_median_control":0.9925},
          {"generation":8,"cap_met_rate_across_30_replicates":0.6,"residual_breach_median":0.0,"swaps_per_generation_median":7.0,"cohort_mean_score_median_capped":1.1025,"cohort_mean_score_median_uncapped":1.765,"cohort_mean_score_median_control":0.9775},
          {"generation":9,"cap_met_rate_across_30_replicates":0.7,"residual_breach_median":-0.0,"swaps_per_generation_median":9.0,"cohort_mean_score_median_capped":1.0925,"cohort_mean_score_median_uncapped":1.915,"cohort_mean_score_median_control":1.015},
          {"generation":10,"cap_met_rate_across_30_replicates":0.6333,"residual_breach_median":0.0,"swaps_per_generation_median":9.5,"cohort_mean_score_median_capped":1.1325,"cohort_mean_score_median_uncapped":2.0025,"cohort_mean_score_median_control":0.9375},
          {"generation":11,"cap_met_rate_across_30_replicates":0.7333,"residual_breach_median":-0.0,"swaps_per_generation_median":10.5,"cohort_mean_score_median_capped":1.125,"cohort_mean_score_median_uncapped":2.0975,"cohort_mean_score_median_control":0.96},
          {"generation":12,"cap_met_rate_across_30_replicates":0.6667,"residual_breach_median":0.0,"swaps_per_generation_median":8.0,"cohort_mean_score_median_capped":1.0925,"cohort_mean_score_median_uncapped":2.1775,"cohort_mean_score_median_control":0.9575},
          {"generation":13,"cap_met_rate_across_30_replicates":0.6333,"residual_breach_median":0.0,"swaps_per_generation_median":10.5,"cohort_mean_score_median_capped":1.1225,"cohort_mean_score_median_uncapped":2.3375,"cohort_mean_score_median_control":0.895},
          {"generation":14,"cap_met_rate_across_30_replicates":0.7667,"residual_breach_median":0.0,"swaps_per_generation_median":9.5,"cohort_mean_score_median_capped":1.0925,"cohort_mean_score_median_uncapped":2.44,"cohort_mean_score_median_control":0.96},
          {"generation":15,"cap_met_rate_across_30_replicates":0.7333,"residual_breach_median":0.0,"swaps_per_generation_median":9.5,"cohort_mean_score_median_capped":1.1025,"cohort_mean_score_median_uncapped":2.595,"cohort_mean_score_median_control":0.9725},
          {"generation":16,"cap_met_rate_across_30_replicates":0.6333,"residual_breach_median":0.0,"swaps_per_generation_median":9.0,"cohort_mean_score_median_capped":1.145,"cohort_mean_score_median_uncapped":2.7425,"cohort_mean_score_median_control":0.935},
          {"generation":17,"cap_met_rate_across_30_replicates":0.6333,"residual_breach_median":0.0,"swaps_per_generation_median":7.5,"cohort_mean_score_median_capped":1.13,"cohort_mean_score_median_uncapped":2.9075,"cohort_mean_score_median_control":0.91},
          {"generation":18,"cap_met_rate_across_30_replicates":0.6667,"residual_breach_median":0.0,"swaps_per_generation_median":8.0,"cohort_mean_score_median_capped":1.1275,"cohort_mean_score_median_uncapped":2.9375,"cohort_mean_score_median_control":0.9625},
          {"generation":19,"cap_met_rate_across_30_replicates":0.6,"residual_breach_median":0.0,"swaps_per_generation_median":9.0,"cohort_mean_score_median_capped":1.135,"cohort_mean_score_median_uncapped":3.055,"cohort_mean_score_median_control":0.9325},
          {"generation":20,"cap_met_rate_across_30_replicates":0.5333,"residual_breach_median":0.0,"swaps_per_generation_median":9.5,"cohort_mean_score_median_capped":1.12,"cohort_mean_score_median_uncapped":3.22,"cohort_mean_score_median_control":0.9075},
          {"generation":21,"cap_met_rate_across_30_replicates":0.5,"residual_breach_median":0.0013,"swaps_per_generation_median":8.5,"cohort_mean_score_median_capped":1.1075,"cohort_mean_score_median_uncapped":3.2225,"cohort_mean_score_median_control":0.9075},
          {"generation":22,"cap_met_rate_across_30_replicates":0.5667,"residual_breach_median":0.0,"swaps_per_generation_median":7.5,"cohort_mean_score_median_capped":1.1275,"cohort_mean_score_median_uncapped":3.355,"cohort_mean_score_median_control":0.945},
          {"generation":23,"cap_met_rate_across_30_replicates":0.6667,"residual_breach_median":0.0,"swaps_per_generation_median":11.0,"cohort_mean_score_median_capped":1.085,"cohort_mean_score_median_uncapped":3.53,"cohort_mean_score_median_control":0.9},
          {"generation":24,"cap_met_rate_across_30_replicates":0.6333,"residual_breach_median":0.0,"swaps_per_generation_median":7.0,"cohort_mean_score_median_capped":1.07,"cohort_mean_score_median_uncapped":3.63,"cohort_mean_score_median_control":0.9375},
          {"generation":25,"cap_met_rate_across_30_replicates":0.6667,"residual_breach_median":0.0,"swaps_per_generation_median":7.0,"cohort_mean_score_median_capped":1.1025,"cohort_mean_score_median_uncapped":3.7875,"cohort_mean_score_median_control":1.005},
          {"generation":26,"cap_met_rate_across_30_replicates":0.6667,"residual_breach_median":0.0,"swaps_per_generation_median":8.0,"cohort_mean_score_median_capped":1.095,"cohort_mean_score_median_uncapped":3.77,"cohort_mean_score_median_control":0.9725},
          {"generation":27,"cap_met_rate_across_30_replicates":0.6333,"residual_breach_median":0.0,"swaps_per_generation_median":7.5,"cohort_mean_score_median_capped":1.1225,"cohort_mean_score_median_uncapped":3.865,"cohort_mean_score_median_control":1.02},
          {"generation":28,"cap_met_rate_across_30_replicates":0.5667,"residual_breach_median":0.0,"swaps_per_generation_median":8.5,"cohort_mean_score_median_capped":1.1175,"cohort_mean_score_median_uncapped":4.02,"cohort_mean_score_median_control":1.0},
          {"generation":29,"cap_met_rate_across_30_replicates":0.7333,"residual_breach_median":0.0,"swaps_per_generation_median":10.0,"cohort_mean_score_median_capped":1.09,"cohort_mean_score_median_uncapped":4.085,"cohort_mean_score_median_control":0.98},
          {"generation":30,"cap_met_rate_across_30_replicates":0.6,"residual_breach_median":0.0,"swaps_per_generation_median":10.5,"cohort_mean_score_median_capped":1.095,"cohort_mean_score_median_uncapped":4.195,"cohort_mean_score_median_control":0.9525},
          {"generation":31,"cap_met_rate_across_30_replicates":0.6667,"residual_breach_median":0.0,"swaps_per_generation_median":6.0,"cohort_mean_score_median_capped":1.1,"cohort_mean_score_median_uncapped":4.295,"cohort_mean_score_median_control":0.915},
          {"generation":32,"cap_met_rate_across_30_replicates":0.7667,"residual_breach_median":0.0,"swaps_per_generation_median":7.0,"cohort_mean_score_median_capped":1.1,"cohort_mean_score_median_uncapped":4.3925,"cohort_mean_score_median_control":0.9625},
          {"generation":33,"cap_met_rate_across_30_replicates":0.5667,"residual_breach_median":0.0,"swaps_per_generation_median":10.0,"cohort_mean_score_median_capped":1.0675,"cohort_mean_score_median_uncapped":4.63,"cohort_mean_score_median_control":0.8875},
          {"generation":34,"cap_met_rate_across_30_replicates":0.6667,"residual_breach_median":0.0,"swaps_per_generation_median":10.0,"cohort_mean_score_median_capped":1.0775,"cohort_mean_score_median_uncapped":4.8225,"cohort_mean_score_median_control":0.8825},
          {"generation":35,"cap_met_rate_across_30_replicates":0.7,"residual_breach_median":0.0,"swaps_per_generation_median":7.0,"cohort_mean_score_median_capped":1.0975,"cohort_mean_score_median_uncapped":4.995,"cohort_mean_score_median_control":0.8975},
          {"generation":36,"cap_met_rate_across_30_replicates":0.6667,"residual_breach_median":-0.0,"swaps_per_generation_median":11.0,"cohort_mean_score_median_capped":1.09,"cohort_mean_score_median_uncapped":5.0225,"cohort_mean_score_median_control":0.9175},
          {"generation":37,"cap_met_rate_across_30_replicates":0.7,"residual_breach_median":0.0,"swaps_per_generation_median":7.5,"cohort_mean_score_median_capped":1.0875,"cohort_mean_score_median_uncapped":5.1375,"cohort_mean_score_median_control":0.96},
          {"generation":38,"cap_met_rate_across_30_replicates":0.6333,"residual_breach_median":0.0,"swaps_per_generation_median":10.5,"cohort_mean_score_median_capped":1.0825,"cohort_mean_score_median_uncapped":5.105,"cohort_mean_score_median_control":0.9325},
          {"generation":39,"cap_met_rate_across_30_replicates":0.7,"residual_breach_median":0.0,"swaps_per_generation_median":7.0,"cohort_mean_score_median_capped":1.1025,"cohort_mean_score_median_uncapped":5.21,"cohort_mean_score_median_control":0.9475},
          {"generation":40,"cap_met_rate_across_30_replicates":0.6333,"residual_breach_median":0.0,"swaps_per_generation_median":8.0,"cohort_mean_score_median_capped":1.09,"cohort_mean_score_median_uncapped":5.45,"cohort_mean_score_median_control":0.9875}
        ],
        "0.50": [
          {"generation":1,"cap_met_rate_across_30_replicates":1.0,"residual_breach_median":-0.0012,"swaps_per_generation_median":2.5,"cohort_mean_score_median_capped":1.0725,"cohort_mean_score_median_uncapped":1.1025,"cohort_mean_score_median_control":0.9625},
          {"generation":2,"cap_met_rate_across_30_replicates":0.9667,"residual_breach_median":-0.0006,"swaps_per_generation_median":11.0,"cohort_mean_score_median_capped":1.13,"cohort_mean_score_median_uncapped":1.295,"cohort_mean_score_median_control":0.9775},
          {"generation":3,"cap_met_rate_across_30_replicates":1.0,"residual_breach_median":0.0,"swaps_per_generation_median":13.0,"cohort_mean_score_median_capped":1.165,"cohort_mean_score_median_uncapped":1.4625,"cohort_mean_score_median_control":1.0},
          {"generation":4,"cap_met_rate_across_30_replicates":0.9667,"residual_breach_median":0.0,"swaps_per_generation_median":14.5,"cohort_mean_score_median_capped":1.1825,"cohort_mean_score_median_uncapped":1.685,"cohort_mean_score_median_control":0.9875},
          {"generation":5,"cap_met_rate_across_30_replicates":0.9,"residual_breach_median":0.0,"swaps_per_generation_median":14.0,"cohort_mean_score_median_capped":1.1925,"cohort_mean_score_median_uncapped":1.87,"cohort_mean_score_median_control":0.995},
          {"generation":6,"cap_met_rate_across_30_replicates":0.9667,"residual_breach_median":0.0,"swaps_per_generation_median":16.5,"cohort_mean_score_median_capped":1.2025,"cohort_mean_score_median_uncapped":2.0325,"cohort_mean_score_median_control":0.9625},
          {"generation":7,"cap_met_rate_across_30_replicates":0.9333,"residual_breach_median":0.0,"swaps_per_generation_median":16.0,"cohort_mean_score_median_capped":1.1825,"cohort_mean_score_median_uncapped":2.2975,"cohort_mean_score_median_control":0.9925},
          {"generation":8,"cap_met_rate_across_30_replicates":1.0,"residual_breach_median":0.0,"swaps_per_generation_median":13.5,"cohort_mean_score_median_capped":1.1925,"cohort_mean_score_median_uncapped":2.495,"cohort_mean_score_median_control":0.9775},
          {"generation":9,"cap_met_rate_across_30_replicates":0.8667,"residual_breach_median":0.0,"swaps_per_generation_median":15.5,"cohort_mean_score_median_capped":1.2025,"cohort_mean_score_median_uncapped":2.82,"cohort_mean_score_median_control":1.015},
          {"generation":10,"cap_met_rate_across_30_replicates":1.0,"residual_breach_median":0.0,"swaps_per_generation_median":19.0,"cohort_mean_score_median_capped":1.2125,"cohort_mean_score_median_uncapped":3.0025,"cohort_mean_score_median_control":0.9375},
          {"generation":11,"cap_met_rate_across_30_replicates":0.9,"residual_breach_median":0.0,"swaps_per_generation_median":20.0,"cohort_mean_score_median_capped":1.2175,"cohort_mean_score_median_uncapped":3.3025,"cohort_mean_score_median_control":0.96},
          {"generation":12,"cap_met_rate_across_30_replicates":0.9,"residual_breach_median":0.0,"swaps_per_generation_median":17.0,"cohort_mean_score_median_capped":1.205,"cohort_mean_score_median_uncapped":3.64,"cohort_mean_score_median_control":0.9575},
          {"generation":13,"cap_met_rate_across_30_replicates":0.9,"residual_breach_median":0.0,"swaps_per_generation_median":18.0,"cohort_mean_score_median_capped":1.195,"cohort_mean_score_median_uncapped":3.83,"cohort_mean_score_median_control":0.895},
          {"generation":14,"cap_met_rate_across_30_replicates":0.9667,"residual_breach_median":0.0,"swaps_per_generation_median":17.0,"cohort_mean_score_median_capped":1.225,"cohort_mean_score_median_uncapped":4.1375,"cohort_mean_score_median_control":0.96},
          {"generation":15,"cap_met_rate_across_30_replicates":0.8667,"residual_breach_median":0.0,"swaps_per_generation_median":17.5,"cohort_mean_score_median_capped":1.21,"cohort_mean_score_median_uncapped":4.4,"cohort_mean_score_median_control":0.9725},
          {"generation":16,"cap_met_rate_across_30_replicates":0.9667,"residual_breach_median":0.0,"swaps_per_generation_median":18.0,"cohort_mean_score_median_capped":1.2075,"cohort_mean_score_median_uncapped":4.6875,"cohort_mean_score_median_control":0.935},
          {"generation":17,"cap_met_rate_across_30_replicates":1.0,"residual_breach_median":0.0,"swaps_per_generation_median":19.0,"cohort_mean_score_median_capped":1.21,"cohort_mean_score_median_uncapped":4.9725,"cohort_mean_score_median_control":0.91},
          {"generation":18,"cap_met_rate_across_30_replicates":0.9333,"residual_breach_median":0.0,"swaps_per_generation_median":20.0,"cohort_mean_score_median_capped":1.225,"cohort_mean_score_median_uncapped":5.2775,"cohort_mean_score_median_control":0.9625},
          {"generation":19,"cap_met_rate_across_30_replicates":1.0,"residual_breach_median":0.0,"swaps_per_generation_median":19.0,"cohort_mean_score_median_capped":1.22,"cohort_mean_score_median_uncapped":5.51,"cohort_mean_score_median_control":0.9325},
          {"generation":20,"cap_met_rate_across_30_replicates":0.8333,"residual_breach_median":0.0,"swaps_per_generation_median":21.0,"cohort_mean_score_median_capped":1.2125,"cohort_mean_score_median_uncapped":5.7875,"cohort_mean_score_median_control":0.9075},
          {"generation":21,"cap_met_rate_across_30_replicates":0.9667,"residual_breach_median":0.0,"swaps_per_generation_median":16.5,"cohort_mean_score_median_capped":1.21,"cohort_mean_score_median_uncapped":6.0075,"cohort_mean_score_median_control":0.9075},
          {"generation":22,"cap_met_rate_across_30_replicates":0.9333,"residual_breach_median":0.0,"swaps_per_generation_median":18.5,"cohort_mean_score_median_capped":1.1975,"cohort_mean_score_median_uncapped":6.2975,"cohort_mean_score_median_control":0.945},
          {"generation":23,"cap_met_rate_across_30_replicates":0.9667,"residual_breach_median":0.0,"swaps_per_generation_median":21.0,"cohort_mean_score_median_capped":1.205,"cohort_mean_score_median_uncapped":6.5525,"cohort_mean_score_median_control":0.9},
          {"generation":24,"cap_met_rate_across_30_replicates":0.9333,"residual_breach_median":0.0,"swaps_per_generation_median":18.5,"cohort_mean_score_median_capped":1.21,"cohort_mean_score_median_uncapped":6.7125,"cohort_mean_score_median_control":0.9375},
          {"generation":25,"cap_met_rate_across_30_replicates":0.9667,"residual_breach_median":0.0,"swaps_per_generation_median":17.5,"cohort_mean_score_median_capped":1.2,"cohort_mean_score_median_uncapped":7.02,"cohort_mean_score_median_control":1.005},
          {"generation":26,"cap_met_rate_across_30_replicates":1.0,"residual_breach_median":0.0,"swaps_per_generation_median":20.0,"cohort_mean_score_median_capped":1.1975,"cohort_mean_score_median_uncapped":7.065,"cohort_mean_score_median_control":0.9725},
          {"generation":27,"cap_met_rate_across_30_replicates":0.9,"residual_breach_median":0.0,"swaps_per_generation_median":14.0,"cohort_mean_score_median_capped":1.205,"cohort_mean_score_median_uncapped":7.2725,"cohort_mean_score_median_control":1.02},
          {"generation":28,"cap_met_rate_across_30_replicates":0.9333,"residual_breach_median":0.0,"swaps_per_generation_median":18.0,"cohort_mean_score_median_capped":1.2125,"cohort_mean_score_median_uncapped":7.4425,"cohort_mean_score_median_control":1.0},
          {"generation":29,"cap_met_rate_across_30_replicates":0.8333,"residual_breach_median":0.0,"swaps_per_generation_median":18.5,"cohort_mean_score_median_capped":1.2175,"cohort_mean_score_median_uncapped":7.4525,"cohort_mean_score_median_control":0.98},
          {"generation":30,"cap_met_rate_across_30_replicates":0.9667,"residual_breach_median":0.0,"swaps_per_generation_median":19.0,"cohort_mean_score_median_capped":1.2125,"cohort_mean_score_median_uncapped":7.58,"cohort_mean_score_median_control":0.9525},
          {"generation":31,"cap_met_rate_across_30_replicates":0.9,"residual_breach_median":0.0,"swaps_per_generation_median":17.5,"cohort_mean_score_median_capped":1.195,"cohort_mean_score_median_uncapped":7.73,"cohort_mean_score_median_control":0.915},
          {"generation":32,"cap_met_rate_across_30_replicates":0.8333,"residual_breach_median":0.0,"swaps_per_generation_median":18.5,"cohort_mean_score_median_capped":1.2,"cohort_mean_score_median_uncapped":7.835,"cohort_mean_score_median_control":0.9625},
          {"generation":33,"cap_met_rate_across_30_replicates":0.8333,"residual_breach_median":0.0,"swaps_per_generation_median":17.0,"cohort_mean_score_median_capped":1.205,"cohort_mean_score_median_uncapped":7.905,"cohort_mean_score_median_control":0.8875},
          {"generation":34,"cap_met_rate_across_30_replicates":0.9,"residual_breach_median":0.0,"swaps_per_generation_median":21.5,"cohort_mean_score_median_capped":1.195,"cohort_mean_score_median_uncapped":7.95,"cohort_mean_score_median_control":0.8825},
          {"generation":35,"cap_met_rate_across_30_replicates":0.9667,"residual_breach_median":0.0,"swaps_per_generation_median":20.0,"cohort_mean_score_median_capped":1.2,"cohort_mean_score_median_uncapped":7.975,"cohort_mean_score_median_control":0.8975},
          {"generation":36,"cap_met_rate_across_30_replicates":0.8667,"residual_breach_median":0.0,"swaps_per_generation_median":18.5,"cohort_mean_score_median_capped":1.2,"cohort_mean_score_median_uncapped":7.985,"cohort_mean_score_median_control":0.9175},
          {"generation":37,"cap_met_rate_across_30_replicates":0.8,"residual_breach_median":0.0,"swaps_per_generation_median":19.5,"cohort_mean_score_median_capped":1.2075,"cohort_mean_score_median_uncapped":8.0,"cohort_mean_score_median_control":0.96},
          {"generation":38,"cap_met_rate_across_30_replicates":0.9,"residual_breach_median":0.0,"swaps_per_generation_median":20.0,"cohort_mean_score_median_capped":1.2,"cohort_mean_score_median_uncapped":8.0,"cohort_mean_score_median_control":0.9325},
          {"generation":39,"cap_met_rate_across_30_replicates":0.9333,"residual_breach_median":0.0,"swaps_per_generation_median":17.0,"cohort_mean_score_median_capped":1.1975,"cohort_mean_score_median_uncapped":8.0,"cohort_mean_score_median_control":0.9475},
          {"generation":40,"cap_met_rate_across_30_replicates":0.8667,"residual_breach_median":0.0,"swaps_per_generation_median":17.0,"cohort_mean_score_median_capped":1.2075,"cohort_mean_score_median_uncapped":8.0,"cohort_mean_score_median_control":0.9875}
        ],
        "1.00": [
          {"generation":1,"cap_met_rate_across_30_replicates":1.0,"residual_breach_median":-0.0,"swaps_per_generation_median":8.0,"cohort_mean_score_median_capped":1.15,"cohort_mean_score_median_uncapped":1.265,"cohort_mean_score_median_control":0.9625},
          {"generation":2,"cap_met_rate_across_30_replicates":1.0,"residual_breach_median":0.0,"swaps_per_generation_median":30.0,"cohort_mean_score_median_capped":1.2075,"cohort_mean_score_median_uncapped":1.665,"cohort_mean_score_median_control":0.9775},
          {"generation":3,"cap_met_rate_across_30_replicates":1.0,"residual_breach_median":0.0,"swaps_per_generation_median":32.5,"cohort_mean_score_median_capped":1.25,"cohort_mean_score_median_uncapped":2.0825,"cohort_mean_score_median_control":1.0},
          {"generation":4,"cap_met_rate_across_30_replicates":1.0,"residual_breach_median":0.0,"swaps_per_generation_median":36.0,"cohort_mean_score_median_capped":1.2675,"cohort_mean_score_median_uncapped":2.565,"cohort_mean_score_median_control":0.9875},
          {"generation":5,"cap_met_rate_across_30_replicates":1.0,"residual_breach_median":0.0,"swaps_per_generation_median":41.0,"cohort_mean_score_median_capped":1.275,"cohort_mean_score_median_uncapped":3.0925,"cohort_mean_score_median_control":0.995},
          {"generation":6,"cap_met_rate_across_30_replicates":1.0,"residual_breach_median":0.0,"swaps_per_generation_median":42.0,"cohort_mean_score_median_capped":1.28,"cohort_mean_score_median_uncapped":3.5625,"cohort_mean_score_median_control":0.9625},
          {"generation":7,"cap_met_rate_across_30_replicates":1.0,"residual_breach_median":0.0,"swaps_per_generation_median":41.0,"cohort_mean_score_median_capped":1.285,"cohort_mean_score_median_uncapped":4.15,"cohort_mean_score_median_control":0.9925},
          {"generation":8,"cap_met_rate_across_30_replicates":1.0,"residual_breach_median":0.0,"swaps_per_generation_median":45.0,"cohort_mean_score_median_capped":1.2875,"cohort_mean_score_median_uncapped":4.615,"cohort_mean_score_median_control":0.9775},
          {"generation":9,"cap_met_rate_across_30_replicates":1.0,"residual_breach_median":0.0,"swaps_per_generation_median":41.0,"cohort_mean_score_median_capped":1.28,"cohort_mean_score_median_uncapped":5.1525,"cohort_mean_score_median_control":1.015},
          {"generation":10,"cap_met_rate_across_30_replicates":1.0,"residual_breach_median":0.0,"swaps_per_generation_median":43.5,"cohort_mean_score_median_capped":1.285,"cohort_mean_score_median_uncapped":5.675,"cohort_mean_score_median_control":0.9375},
          {"generation":11,"cap_met_rate_across_30_replicates":1.0,"residual_breach_median":0.0,"swaps_per_generation_median":39.0,"cohort_mean_score_median_capped":1.285,"cohort_mean_score_median_uncapped":6.095,"cohort_mean_score_median_control":0.96},
          {"generation":12,"cap_met_rate_across_30_replicates":0.9667,"residual_breach_median":0.0,"swaps_per_generation_median":42.5,"cohort_mean_score_median_capped":1.285,"cohort_mean_score_median_uncapped":6.4525,"cohort_mean_score_median_control":0.9575},
          {"generation":13,"cap_met_rate_across_30_replicates":1.0,"residual_breach_median":0.0,"swaps_per_generation_median":39.5,"cohort_mean_score_median_capped":1.2775,"cohort_mean_score_median_uncapped":6.77,"cohort_mean_score_median_control":0.895},
          {"generation":14,"cap_met_rate_across_30_replicates":1.0,"residual_breach_median":0.0,"swaps_per_generation_median":39.0,"cohort_mean_score_median_capped":1.29,"cohort_mean_score_median_uncapped":7.1325,"cohort_mean_score_median_control":0.96},
          {"generation":15,"cap_met_rate_across_30_replicates":1.0,"residual_breach_median":0.0,"swaps_per_generation_median":40.0,"cohort_mean_score_median_capped":1.2875,"cohort_mean_score_median_uncapped":7.4825,"cohort_mean_score_median_control":0.9725},
          {"generation":16,"cap_met_rate_across_30_replicates":1.0,"residual_breach_median":0.0,"swaps_per_generation_median":40.0,"cohort_mean_score_median_capped":1.2875,"cohort_mean_score_median_uncapped":7.8175,"cohort_mean_score_median_control":0.935},
          {"generation":17,"cap_met_rate_across_30_replicates":0.9667,"residual_breach_median":0.0,"swaps_per_generation_median":40.5,"cohort_mean_score_median_capped":1.29,"cohort_mean_score_median_uncapped":7.9475,"cohort_mean_score_median_control":0.91},
          {"generation":18,"cap_met_rate_across_30_replicates":1.0,"residual_breach_median":0.0,"swaps_per_generation_median":43.0,"cohort_mean_score_median_capped":1.285,"cohort_mean_score_median_uncapped":7.9975,"cohort_mean_score_median_control":0.9625},
          {"generation":19,"cap_met_rate_across_30_replicates":1.0,"residual_breach_median":0.0,"swaps_per_generation_median":39.5,"cohort_mean_score_median_capped":1.285,"cohort_mean_score_median_uncapped":8.0,"cohort_mean_score_median_control":0.9325},
          {"generation":20,"cap_met_rate_across_30_replicates":1.0,"residual_breach_median":0.0,"swaps_per_generation_median":43.0,"cohort_mean_score_median_capped":1.29,"cohort_mean_score_median_uncapped":8.0,"cohort_mean_score_median_control":0.9075},
          {"generation":21,"cap_met_rate_across_30_replicates":1.0,"residual_breach_median":0.0,"swaps_per_generation_median":39.0,"cohort_mean_score_median_capped":1.2775,"cohort_mean_score_median_uncapped":8.0,"cohort_mean_score_median_control":0.9075},
          {"generation":22,"cap_met_rate_across_30_replicates":1.0,"residual_breach_median":0.0,"swaps_per_generation_median":41.0,"cohort_mean_score_median_capped":1.2825,"cohort_mean_score_median_uncapped":8.0,"cohort_mean_score_median_control":0.945},
          {"generation":23,"cap_met_rate_across_30_replicates":1.0,"residual_breach_median":0.0,"swaps_per_generation_median":43.0,"cohort_mean_score_median_capped":1.285,"cohort_mean_score_median_uncapped":8.0,"cohort_mean_score_median_control":0.9},
          {"generation":24,"cap_met_rate_across_30_replicates":1.0,"residual_breach_median":0.0,"swaps_per_generation_median":40.5,"cohort_mean_score_median_capped":1.285,"cohort_mean_score_median_uncapped":8.0,"cohort_mean_score_median_control":0.9375},
          {"generation":25,"cap_met_rate_across_30_replicates":1.0,"residual_breach_median":0.0,"swaps_per_generation_median":43.0,"cohort_mean_score_median_capped":1.28,"cohort_mean_score_median_uncapped":8.0,"cohort_mean_score_median_control":1.005},
          {"generation":26,"cap_met_rate_across_30_replicates":1.0,"residual_breach_median":0.0,"swaps_per_generation_median":41.0,"cohort_mean_score_median_capped":1.2775,"cohort_mean_score_median_uncapped":8.0,"cohort_mean_score_median_control":0.9725},
          {"generation":27,"cap_met_rate_across_30_replicates":1.0,"residual_breach_median":0.0,"swaps_per_generation_median":41.0,"cohort_mean_score_median_capped":1.28,"cohort_mean_score_median_uncapped":8.0,"cohort_mean_score_median_control":1.02},
          {"generation":28,"cap_met_rate_across_30_replicates":1.0,"residual_breach_median":0.0,"swaps_per_generation_median":38.5,"cohort_mean_score_median_capped":1.29,"cohort_mean_score_median_uncapped":8.0,"cohort_mean_score_median_control":1.0},
          {"generation":29,"cap_met_rate_across_30_replicates":1.0,"residual_breach_median":0.0,"swaps_per_generation_median":44.5,"cohort_mean_score_median_capped":1.29,"cohort_mean_score_median_uncapped":8.0,"cohort_mean_score_median_control":0.98},
          {"generation":30,"cap_met_rate_across_30_replicates":1.0,"residual_breach_median":0.0,"swaps_per_generation_median":40.5,"cohort_mean_score_median_capped":1.2875,"cohort_mean_score_median_uncapped":8.0,"cohort_mean_score_median_control":0.9525},
          {"generation":31,"cap_met_rate_across_30_replicates":1.0,"residual_breach_median":0.0,"swaps_per_generation_median":40.5,"cohort_mean_score_median_capped":1.28,"cohort_mean_score_median_uncapped":8.0,"cohort_mean_score_median_control":0.915},
          {"generation":32,"cap_met_rate_across_30_replicates":1.0,"residual_breach_median":0.0,"swaps_per_generation_median":40.0,"cohort_mean_score_median_capped":1.29,"cohort_mean_score_median_uncapped":8.0,"cohort_mean_score_median_control":0.9625},
          {"generation":33,"cap_met_rate_across_30_replicates":1.0,"residual_breach_median":0.0,"swaps_per_generation_median":40.0,"cohort_mean_score_median_capped":1.29,"cohort_mean_score_median_uncapped":8.0,"cohort_mean_score_median_control":0.8875},
          {"generation":34,"cap_met_rate_across_30_replicates":1.0,"residual_breach_median":0.0,"swaps_per_generation_median":41.5,"cohort_mean_score_median_capped":1.2775,"cohort_mean_score_median_uncapped":8.0,"cohort_mean_score_median_control":0.8825},
          {"generation":35,"cap_met_rate_across_30_replicates":1.0,"residual_breach_median":0.0,"swaps_per_generation_median":42.0,"cohort_mean_score_median_capped":1.28,"cohort_mean_score_median_uncapped":8.0,"cohort_mean_score_median_control":0.8975},
          {"generation":36,"cap_met_rate_across_30_replicates":1.0,"residual_breach_median":0.0,"swaps_per_generation_median":39.5,"cohort_mean_score_median_capped":1.29,"cohort_mean_score_median_uncapped":8.0,"cohort_mean_score_median_control":0.9175},
          {"generation":37,"cap_met_rate_across_30_replicates":1.0,"residual_breach_median":0.0,"swaps_per_generation_median":43.5,"cohort_mean_score_median_capped":1.2825,"cohort_mean_score_median_uncapped":8.0,"cohort_mean_score_median_control":0.96},
          {"generation":38,"cap_met_rate_across_30_replicates":1.0,"residual_breach_median":0.0,"swaps_per_generation_median":44.5,"cohort_mean_score_median_capped":1.2875,"cohort_mean_score_median_uncapped":8.0,"cohort_mean_score_median_control":0.9325},
          {"generation":39,"cap_met_rate_across_30_replicates":1.0,"residual_breach_median":0.0,"swaps_per_generation_median":43.5,"cohort_mean_score_median_capped":1.285,"cohort_mean_score_median_uncapped":8.0,"cohort_mean_score_median_control":0.9475},
          {"generation":40,"cap_met_rate_across_30_replicates":1.0,"residual_breach_median":0.0,"swaps_per_generation_median":40.0,"cohort_mean_score_median_capped":1.29,"cohort_mean_score_median_uncapped":8.0,"cohort_mean_score_median_control":0.9875}
        ]
      },
      "Cognitive-like": {
        "0.10": [
          {"generation":1,"cap_met_rate_across_30_replicates":0.8,"residual_breach_median":-0.0012,"swaps_per_generation_median":0.0,"cohort_mean_score_median_capped":0.975,"cohort_mean_score_median_uncapped":0.975,"cohort_mean_score_median_control":0.9625},
          {"generation":2,"cap_met_rate_across_30_replicates":0.6333,"residual_breach_median":0.0,"swaps_per_generation_median":1.0,"cohort_mean_score_median_capped":0.9875,"cohort_mean_score_median_uncapped":0.9925,"cohort_mean_score_median_control":0.9775},
          {"generation":3,"cap_met_rate_across_30_replicates":0.4667,"residual_breach_median":0.0019,"swaps_per_generation_median":2.0,"cohort_mean_score_median_capped":1.0025,"cohort_mean_score_median_uncapped":1.0425,"cohort_mean_score_median_control":1.0},
          {"generation":4,"cap_met_rate_across_30_replicates":0.3333,"residual_breach_median":0.0019,"swaps_per_generation_median":2.0,"cohort_mean_score_median_capped":1.015,"cohort_mean_score_median_uncapped":1.0475,"cohort_mean_score_median_control":0.9875},
          {"generation":5,"cap_met_rate_across_30_replicates":0.2667,"residual_breach_median":0.0075,"swaps_per_generation_median":3.0,"cohort_mean_score_median_capped":1.04,"cohort_mean_score_median_uncapped":1.0775,"cohort_mean_score_median_control":0.995},
          {"generation":6,"cap_met_rate_across_30_replicates":0.2,"residual_breach_median":0.0094,"swaps_per_generation_median":3.5,"cohort_mean_score_median_capped":0.975,"cohort_mean_score_median_uncapped":1.0275,"cohort_mean_score_median_control":0.9625},
          {"generation":7,"cap_met_rate_across_30_replicates":0.2,"residual_breach_median":0.0112,"swaps_per_generation_median":4.0,"cohort_mean_score_median_capped":0.95,"cohort_mean_score_median_uncapped":1.09,"cohort_mean_score_median_control":0.9925},
          {"generation":8,"cap_met_rate_across_30_replicates":0.1667,"residual_breach_median":0.0081,"swaps_per_generation_median":3.5,"cohort_mean_score_median_capped":0.9775,"cohort_mean_score_median_uncapped":1.1325,"cohort_mean_score_median_control":0.9775},
          {"generation":9,"cap_met_rate_across_30_replicates":0.2333,"residual_breach_median":0.0144,"swaps_per_generation_median":3.0,"cohort_mean_score_median_capped":0.9675,"cohort_mean_score_median_uncapped":1.1325,"cohort_mean_score_median_control":1.015},
          {"generation":10,"cap_met_rate_across_30_replicates":0.2,"residual_breach_median":0.0094,"swaps_per_generation_median":3.5,"cohort_mean_score_median_capped":0.9425,"cohort_mean_score_median_uncapped":1.1225,"cohort_mean_score_median_control":0.9375},
          {"generation":11,"cap_met_rate_across_30_replicates":0.2,"residual_breach_median":0.0112,"swaps_per_generation_median":3.0,"cohort_mean_score_median_capped":0.955,"cohort_mean_score_median_uncapped":1.1325,"cohort_mean_score_median_control":0.96},
          {"generation":12,"cap_met_rate_across_30_replicates":0.2,"residual_breach_median":0.0137,"swaps_per_generation_median":3.0,"cohort_mean_score_median_capped":0.9625,"cohort_mean_score_median_uncapped":1.185,"cohort_mean_score_median_control":0.9575},
          {"generation":13,"cap_met_rate_across_30_replicates":0.2333,"residual_breach_median":0.0113,"swaps_per_generation_median":3.0,"cohort_mean_score_median_capped":0.945,"cohort_mean_score_median_uncapped":1.1675,"cohort_mean_score_median_control":0.895},
          {"generation":14,"cap_met_rate_across_30_replicates":0.2333,"residual_breach_median":0.015,"swaps_per_generation_median":3.0,"cohort_mean_score_median_capped":0.9275,"cohort_mean_score_median_uncapped":1.25,"cohort_mean_score_median_control":0.96},
          {"generation":15,"cap_met_rate_across_30_replicates":0.2333,"residual_breach_median":0.0131,"swaps_per_generation_median":3.0,"cohort_mean_score_median_capped":0.9325,"cohort_mean_score_median_uncapped":1.22,"cohort_mean_score_median_control":0.9725},
          {"generation":16,"cap_met_rate_across_30_replicates":0.2,"residual_breach_median":0.015,"swaps_per_generation_median":2.5,"cohort_mean_score_median_capped":0.9225,"cohort_mean_score_median_uncapped":1.2325,"cohort_mean_score_median_control":0.935},
          {"generation":17,"cap_met_rate_across_30_replicates":0.1,"residual_breach_median":0.015,"swaps_per_generation_median":3.0,"cohort_mean_score_median_capped":0.875,"cohort_mean_score_median_uncapped":1.195,"cohort_mean_score_median_control":0.91},
          {"generation":18,"cap_met_rate_across_30_replicates":0.1333,"residual_breach_median":0.0175,"swaps_per_generation_median":3.0,"cohort_mean_score_median_capped":0.8775,"cohort_mean_score_median_uncapped":1.255,"cohort_mean_score_median_control":0.9625},
          {"generation":19,"cap_met_rate_across_30_replicates":0.1333,"residual_breach_median":0.0119,"swaps_per_generation_median":3.0,"cohort_mean_score_median_capped":0.9075,"cohort_mean_score_median_uncapped":1.305,"cohort_mean_score_median_control":0.9325},
          {"generation":20,"cap_met_rate_across_30_replicates":0.2,"residual_breach_median":0.0131,"swaps_per_generation_median":2.0,"cohort_mean_score_median_capped":0.895,"cohort_mean_score_median_uncapped":1.33,"cohort_mean_score_median_control":0.9075},
          {"generation":21,"cap_met_rate_across_30_replicates":0.2,"residual_breach_median":0.0175,"swaps_per_generation_median":3.0,"cohort_mean_score_median_capped":0.8875,"cohort_mean_score_median_uncapped":1.365,"cohort_mean_score_median_control":0.9075},
          {"generation":22,"cap_met_rate_across_30_replicates":0.0667,"residual_breach_median":0.0138,"swaps_per_generation_median":3.0,"cohort_mean_score_median_capped":0.9175,"cohort_mean_score_median_uncapped":1.4125,"cohort_mean_score_median_control":0.945},
          {"generation":23,"cap_met_rate_across_30_replicates":0.1333,"residual_breach_median":0.0156,"swaps_per_generation_median":3.0,"cohort_mean_score_median_capped":0.94,"cohort_mean_score_median_uncapped":1.4625,"cohort_mean_score_median_control":0.9},
          {"generation":24,"cap_met_rate_across_30_replicates":0.1667,"residual_breach_median":0.0144,"swaps_per_generation_median":3.0,"cohort_mean_score_median_capped":0.9325,"cohort_mean_score_median_uncapped":1.4925,"cohort_mean_score_median_control":0.9375},
          {"generation":25,"cap_met_rate_across_30_replicates":0.0667,"residual_breach_median":0.0131,"swaps_per_generation_median":4.0,"cohort_mean_score_median_capped":0.9425,"cohort_mean_score_median_uncapped":1.585,"cohort_mean_score_median_control":1.005},
          {"generation":26,"cap_met_rate_across_30_replicates":0.2333,"residual_breach_median":0.0156,"swaps_per_generation_median":3.5,"cohort_mean_score_median_capped":0.955,"cohort_mean_score_median_uncapped":1.47,"cohort_mean_score_median_control":0.9725},
          {"generation":27,"cap_met_rate_across_30_replicates":0.3,"residual_breach_median":0.0094,"swaps_per_generation_median":3.0,"cohort_mean_score_median_capped":0.945,"cohort_mean_score_median_uncapped":1.455,"cohort_mean_score_median_control":1.02},
          {"generation":28,"cap_met_rate_across_30_replicates":0.1,"residual_breach_median":0.01,"swaps_per_generation_median":3.0,"cohort_mean_score_median_capped":0.9475,"cohort_mean_score_median_uncapped":1.4325,"cohort_mean_score_median_control":1.0},
          {"generation":29,"cap_met_rate_across_30_replicates":0.1333,"residual_breach_median":0.015,"swaps_per_generation_median":3.0,"cohort_mean_score_median_capped":0.9275,"cohort_mean_score_median_uncapped":1.4275,"cohort_mean_score_median_control":0.98},
          {"generation":30,"cap_met_rate_across_30_replicates":0.0333,"residual_breach_median":0.0175,"swaps_per_generation_median":2.5,"cohort_mean_score_median_capped":0.89,"cohort_mean_score_median_uncapped":1.4225,"cohort_mean_score_median_control":0.9525},
          {"generation":31,"cap_met_rate_across_30_replicates":0.1333,"residual_breach_median":0.0162,"swaps_per_generation_median":3.0,"cohort_mean_score_median_capped":0.88,"cohort_mean_score_median_uncapped":1.485,"cohort_mean_score_median_control":0.915},
          {"generation":32,"cap_met_rate_across_30_replicates":0.1,"residual_breach_median":0.0112,"swaps_per_generation_median":3.5,"cohort_mean_score_median_capped":0.9325,"cohort_mean_score_median_uncapped":1.4475,"cohort_mean_score_median_control":0.9625},
          {"generation":33,"cap_met_rate_across_30_replicates":0.1333,"residual_breach_median":0.0131,"swaps_per_generation_median":4.0,"cohort_mean_score_median_capped":0.8975,"cohort_mean_score_median_uncapped":1.505,"cohort_mean_score_median_control":0.8875},
          {"generation":34,"cap_met_rate_across_30_replicates":0.2333,"residual_breach_median":0.0175,"swaps_per_generation_median":1.0,"cohort_mean_score_median_capped":0.9275,"cohort_mean_score_median_uncapped":1.43,"cohort_mean_score_median_control":0.8825},
          {"generation":35,"cap_met_rate_across_30_replicates":0.2333,"residual_breach_median":0.0156,"swaps_per_generation_median":3.0,"cohort_mean_score_median_capped":0.9225,"cohort_mean_score_median_uncapped":1.4525,"cohort_mean_score_median_control":0.8975},
          {"generation":36,"cap_met_rate_across_30_replicates":0.2667,"residual_breach_median":0.0225,"swaps_per_generation_median":3.5,"cohort_mean_score_median_capped":0.91,"cohort_mean_score_median_uncapped":1.5575,"cohort_mean_score_median_control":0.9175},
          {"generation":37,"cap_met_rate_across_30_replicates":0.2,"residual_breach_median":0.0194,"swaps_per_generation_median":3.0,"cohort_mean_score_median_capped":0.8975,"cohort_mean_score_median_uncapped":1.65,"cohort_mean_score_median_control":0.96},
          {"generation":38,"cap_met_rate_across_30_replicates":0.1667,"residual_breach_median":0.0169,"swaps_per_generation_median":3.0,"cohort_mean_score_median_capped":0.8625,"cohort_mean_score_median_uncapped":1.6475,"cohort_mean_score_median_control":0.9325},
          {"generation":39,"cap_met_rate_across_30_replicates":0.1,"residual_breach_median":0.015,"swaps_per_generation_median":4.0,"cohort_mean_score_median_capped":0.9,"cohort_mean_score_median_uncapped":1.7475,"cohort_mean_score_median_control":0.9475},
          {"generation":40,"cap_met_rate_across_30_replicates":0.1333,"residual_breach_median":0.0219,"swaps_per_generation_median":2.5,"cohort_mean_score_median_capped":0.9025,"cohort_mean_score_median_uncapped":1.8625,"cohort_mean_score_median_control":0.9875}
        ],
        "1.00": [
          {"generation":1,"cap_met_rate_across_30_replicates":1.0,"residual_breach_median":-0.0013,"swaps_per_generation_median":0.5,"cohort_mean_score_median_capped":1.06,"cohort_mean_score_median_uncapped":1.075,"cohort_mean_score_median_control":0.9625},
          {"generation":2,"cap_met_rate_across_30_replicates":1.0,"residual_breach_median":-0.0,"swaps_per_generation_median":6.5,"cohort_mean_score_median_capped":1.1175,"cohort_mean_score_median_uncapped":1.2525,"cohort_mean_score_median_control":0.9775},
          {"generation":3,"cap_met_rate_across_30_replicates":1.0,"residual_breach_median":0.0,"swaps_per_generation_median":12.0,"cohort_mean_score_median_capped":1.17,"cohort_mean_score_median_uncapped":1.42,"cohort_mean_score_median_control":1.0},
          {"generation":4,"cap_met_rate_across_30_replicates":0.9667,"residual_breach_median":0.0,"swaps_per_generation_median":14.0,"cohort_mean_score_median_capped":1.19,"cohort_mean_score_median_uncapped":1.55,"cohort_mean_score_median_control":0.9875},
          {"generation":5,"cap_met_rate_across_30_replicates":1.0,"residual_breach_median":0.0,"swaps_per_generation_median":15.0,"cohort_mean_score_median_capped":1.215,"cohort_mean_score_median_uncapped":1.7525,"cohort_mean_score_median_control":0.995},
          {"generation":6,"cap_met_rate_across_30_replicates":1.0,"residual_breach_median":0.0,"swaps_per_generation_median":15.5,"cohort_mean_score_median_capped":1.2075,"cohort_mean_score_median_uncapped":1.9475,"cohort_mean_score_median_control":0.9625},
          {"generation":7,"cap_met_rate_across_30_replicates":1.0,"residual_breach_median":0.0,"swaps_per_generation_median":17.0,"cohort_mean_score_median_capped":1.2025,"cohort_mean_score_median_uncapped":2.145,"cohort_mean_score_median_control":0.9925},
          {"generation":8,"cap_met_rate_across_30_replicates":1.0,"residual_breach_median":0.0,"swaps_per_generation_median":16.0,"cohort_mean_score_median_capped":1.2125,"cohort_mean_score_median_uncapped":2.3975,"cohort_mean_score_median_control":0.9775},
          {"generation":9,"cap_met_rate_across_30_replicates":1.0,"residual_breach_median":0.0,"swaps_per_generation_median":16.0,"cohort_mean_score_median_capped":1.2125,"cohort_mean_score_median_uncapped":2.5125,"cohort_mean_score_median_control":1.015},
          {"generation":10,"cap_met_rate_across_30_replicates":1.0,"residual_breach_median":0.0,"swaps_per_generation_median":17.5,"cohort_mean_score_median_capped":1.2225,"cohort_mean_score_median_uncapped":2.7825,"cohort_mean_score_median_control":0.9375},
          {"generation":11,"cap_met_rate_across_30_replicates":1.0,"residual_breach_median":0.0,"swaps_per_generation_median":15.5,"cohort_mean_score_median_capped":1.2275,"cohort_mean_score_median_uncapped":2.975,"cohort_mean_score_median_control":0.96},
          {"generation":12,"cap_met_rate_across_30_replicates":1.0,"residual_breach_median":0.0,"swaps_per_generation_median":15.5,"cohort_mean_score_median_capped":1.245,"cohort_mean_score_median_uncapped":3.2025,"cohort_mean_score_median_control":0.9575},
          {"generation":13,"cap_met_rate_across_30_replicates":1.0,"residual_breach_median":0.0,"swaps_per_generation_median":17.0,"cohort_mean_score_median_capped":1.24,"cohort_mean_score_median_uncapped":3.3125,"cohort_mean_score_median_control":0.895},
          {"generation":14,"cap_met_rate_across_30_replicates":1.0,"residual_breach_median":0.0,"swaps_per_generation_median":12.5,"cohort_mean_score_median_capped":1.25,"cohort_mean_score_median_uncapped":3.565,"cohort_mean_score_median_control":0.96},
          {"generation":15,"cap_met_rate_across_30_replicates":1.0,"residual_breach_median":0.0,"swaps_per_generation_median":17.0,"cohort_mean_score_median_capped":1.2525,"cohort_mean_score_median_uncapped":3.875,"cohort_mean_score_median_control":0.9725},
          {"generation":16,"cap_met_rate_across_30_replicates":1.0,"residual_breach_median":0.0,"swaps_per_generation_median":14.0,"cohort_mean_score_median_capped":1.25,"cohort_mean_score_median_uncapped":3.955,"cohort_mean_score_median_control":0.935},
          {"generation":17,"cap_met_rate_across_30_replicates":1.0,"residual_breach_median":0.0,"swaps_per_generation_median":15.5,"cohort_mean_score_median_capped":1.2525,"cohort_mean_score_median_uncapped":4.2175,"cohort_mean_score_median_control":0.91},
          {"generation":18,"cap_met_rate_across_30_replicates":1.0,"residual_breach_median":0.0,"swaps_per_generation_median":14.0,"cohort_mean_score_median_capped":1.2475,"cohort_mean_score_median_uncapped":4.53,"cohort_mean_score_median_control":0.9625},
          {"generation":19,"cap_met_rate_across_30_replicates":0.9667,"residual_breach_median":0.0,"swaps_per_generation_median":19.0,"cohort_mean_score_median_capped":1.2475,"cohort_mean_score_median_uncapped":4.8325,"cohort_mean_score_median_control":0.9325},
          {"generation":20,"cap_met_rate_across_30_replicates":1.0,"residual_breach_median":0.0,"swaps_per_generation_median":17.0,"cohort_mean_score_median_capped":1.2575,"cohort_mean_score_median_uncapped":4.98,"cohort_mean_score_median_control":0.9075},
          {"generation":21,"cap_met_rate_across_30_replicates":1.0,"residual_breach_median":0.0,"swaps_per_generation_median":14.0,"cohort_mean_score_median_capped":1.24,"cohort_mean_score_median_uncapped":5.24,"cohort_mean_score_median_control":0.9075},
          {"generation":22,"cap_met_rate_across_30_replicates":1.0,"residual_breach_median":0.0,"swaps_per_generation_median":14.0,"cohort_mean_score_median_capped":1.21,"cohort_mean_score_median_uncapped":5.3825,"cohort_mean_score_median_control":0.945},
          {"generation":23,"cap_met_rate_across_30_replicates":1.0,"residual_breach_median":0.0,"swaps_per_generation_median":16.0,"cohort_mean_score_median_capped":1.2425,"cohort_mean_score_median_uncapped":5.6,"cohort_mean_score_median_control":0.9},
          {"generation":24,"cap_met_rate_across_30_replicates":1.0,"residual_breach_median":0.0,"swaps_per_generation_median":13.0,"cohort_mean_score_median_capped":1.255,"cohort_mean_score_median_uncapped":5.765,"cohort_mean_score_median_control":0.9375},
          {"generation":25,"cap_met_rate_across_30_replicates":1.0,"residual_breach_median":0.0,"swaps_per_generation_median":14.0,"cohort_mean_score_median_capped":1.2275,"cohort_mean_score_median_uncapped":5.9175,"cohort_mean_score_median_control":1.005},
          {"generation":26,"cap_met_rate_across_30_replicates":1.0,"residual_breach_median":0.0,"swaps_per_generation_median":13.5,"cohort_mean_score_median_capped":1.2325,"cohort_mean_score_median_uncapped":6.0425,"cohort_mean_score_median_control":0.9725},
          {"generation":27,"cap_met_rate_across_30_replicates":1.0,"residual_breach_median":0.0,"swaps_per_generation_median":16.0,"cohort_mean_score_median_capped":1.245,"cohort_mean_score_median_uncapped":6.205,"cohort_mean_score_median_control":1.02},
          {"generation":28,"cap_met_rate_across_30_replicates":1.0,"residual_breach_median":0.0,"swaps_per_generation_median":16.5,"cohort_mean_score_median_capped":1.2375,"cohort_mean_score_median_uncapped":6.37,"cohort_mean_score_median_control":1.0},
          {"generation":29,"cap_met_rate_across_30_replicates":1.0,"residual_breach_median":0.0,"swaps_per_generation_median":14.0,"cohort_mean_score_median_capped":1.2275,"cohort_mean_score_median_uncapped":6.5775,"cohort_mean_score_median_control":0.98},
          {"generation":30,"cap_met_rate_across_30_replicates":1.0,"residual_breach_median":0.0,"swaps_per_generation_median":16.5,"cohort_mean_score_median_capped":1.2425,"cohort_mean_score_median_uncapped":6.6825,"cohort_mean_score_median_control":0.9525},
          {"generation":31,"cap_met_rate_across_30_replicates":1.0,"residual_breach_median":0.0,"swaps_per_generation_median":14.5,"cohort_mean_score_median_capped":1.2375,"cohort_mean_score_median_uncapped":6.8225,"cohort_mean_score_median_control":0.915},
          {"generation":32,"cap_met_rate_across_30_replicates":0.9667,"residual_breach_median":0.0,"swaps_per_generation_median":15.0,"cohort_mean_score_median_capped":1.2325,"cohort_mean_score_median_uncapped":7.02,"cohort_mean_score_median_control":0.9625},
          {"generation":33,"cap_met_rate_across_30_replicates":0.9667,"residual_breach_median":0.0,"swaps_per_generation_median":13.5,"cohort_mean_score_median_capped":1.2275,"cohort_mean_score_median_uncapped":7.125,"cohort_mean_score_median_control":0.8875},
          {"generation":34,"cap_met_rate_across_30_replicates":1.0,"residual_breach_median":0.0,"swaps_per_generation_median":19.5,"cohort_mean_score_median_capped":1.23,"cohort_mean_score_median_uncapped":7.22,"cohort_mean_score_median_control":0.8825},
          {"generation":35,"cap_met_rate_across_30_replicates":1.0,"residual_breach_median":0.0,"swaps_per_generation_median":13.5,"cohort_mean_score_median_capped":1.24,"cohort_mean_score_median_uncapped":7.3925,"cohort_mean_score_median_control":0.8975},
          {"generation":36,"cap_met_rate_across_30_replicates":0.9667,"residual_breach_median":0.0,"swaps_per_generation_median":16.0,"cohort_mean_score_median_capped":1.255,"cohort_mean_score_median_uncapped":7.5075,"cohort_mean_score_median_control":0.9175},
          {"generation":37,"cap_met_rate_across_30_replicates":1.0,"residual_breach_median":0.0,"swaps_per_generation_median":22.5,"cohort_mean_score_median_capped":1.2425,"cohort_mean_score_median_uncapped":7.5425,"cohort_mean_score_median_control":0.96},
          {"generation":38,"cap_met_rate_across_30_replicates":1.0,"residual_breach_median":0.0,"swaps_per_generation_median":18.0,"cohort_mean_score_median_capped":1.24,"cohort_mean_score_median_uncapped":7.675,"cohort_mean_score_median_control":0.9325},
          {"generation":39,"cap_met_rate_across_30_replicates":1.0,"residual_breach_median":0.0,"swaps_per_generation_median":19.0,"cohort_mean_score_median_capped":1.23,"cohort_mean_score_median_uncapped":7.78,"cohort_mean_score_median_control":0.9475},
          {"generation":40,"cap_met_rate_across_30_replicates":1.0,"residual_breach_median":0.0,"swaps_per_generation_median":15.0,"cohort_mean_score_median_capped":1.225,"cohort_mean_score_median_uncapped":7.84,"cohort_mean_score_median_control":0.9875}
        ]
      }
    }
  };

  const { design, by_cell: cells, by_generation: series, deposited_tier_comparison: tier } = data;
  const limits = design.cap_holds_criterion;
  const rateKey = 'cap_met_rate_across_30_replicates';
  const benefitKey = 'retained_fraction_reported_in_paper';
  const familyKey = 'families_on_ranking_branch_per_cohort_of_200';
  const scores = [
    { id: 'capped', label: 'Capped branch', key: 'cohort_mean_score_median_capped' },
    { id: 'uncapped', label: 'Uncapped branch', key: 'cohort_mean_score_median_uncapped' },
    { id: 'control', label: 'Random control', key: 'cohort_mean_score_median_control' }
  ];
  const tests = [
    ['Cap met rate', 'cap_met_rate', 'At least', limits.cap_met_rate_at_least, 'cap_met_rate_at_least_'],
    ['Median residual breach', 'residual_breach_median', 'At most', limits.median_residual_breach_at_most, 'median_residual_breach_at_most_'],
    ['Largest residual breach', 'residual_breach_largest', 'At most', limits.largest_residual_breach_at_most, 'largest_residual_breach_at_most_']
  ];
  const css = `
  .gc-app {
    --gc-paper:#fff; --gc-text:#101112; --gc-muted:#555c67; --gc-rule:#cdd2d9;
    --gc-blue:#154ee6; --gc-rust:#ad4a06; --gc-amber:#cd5c10; --gc-dim:#667180;
    --gc-quiet:#f4f6f9; --gc-soft:#edf2ff; --gc-blue-ink:#fff;
    --gc-bottom:#d9dfeb; --gc-face:#f0f3fa; --gc-track:#e8ebf0;
    --gc-sans:plexsans,"IBM Plex Sans",system-ui,-apple-system,BlinkMacSystemFont,"Segoe UI",Arial,sans-serif;
    --gc-mono:plexmono,"IBM Plex Mono",ui-monospace,"SFMono-Regular",Consolas,"Liberation Mono",monospace;
    container:gc / inline-size; isolation:isolate; min-width:0; max-width:1100px; margin:0 auto;
    color:var(--ink,var(--gc-text)); background:var(--bg,var(--gc-paper)); color-scheme:light;
    font:400 16px/1.42 var(--gc-sans); letter-spacing:normal; text-align:left; font-variant-numeric:tabular-nums;
  }
  @media(prefers-color-scheme:dark) {
    .gc-app {
      --gc-paper:#101112; --gc-text:#f4f4f4; --gc-muted:#bbc3cf; --gc-rule:#404752;
      --gc-blue:#86a9ff; --gc-rust:#f5a563; --gc-amber:#f5a563; --gc-dim:#abb5c3;
      --gc-quiet:#1b1e22; --gc-soft:#1c2a47; --gc-blue-ink:#0c1831;
      --gc-bottom:#292f3b; --gc-face:#171e2a; --gc-track:#303641; color-scheme:dark;
    }
  }
  :is(.dark,[data-theme="dark"]) .gc-app, html:has(#theme:checked) .gc-app {
    --gc-paper:#101112; --gc-text:#f4f4f4; --gc-muted:#bbc3cf; --gc-rule:#404752;
    --gc-blue:#86a9ff; --gc-rust:#f5a563; --gc-amber:#f5a563; --gc-dim:#abb5c3;
    --gc-quiet:#1b1e22; --gc-soft:#1c2a47; --gc-blue-ink:#0c1831;
    --gc-bottom:#292f3b; --gc-face:#171e2a; --gc-track:#303641; color-scheme:dark;
  }
  :is(.light,[data-theme="light"]) .gc-app, html.js:not(.dark):not([data-theme]) .gc-app {
    --gc-paper:#fff; --gc-text:#101112; --gc-muted:#555c67; --gc-rule:#cdd2d9;
    --gc-blue:#154ee6; --gc-rust:#ad4a06; --gc-amber:#cd5c10; --gc-dim:#667180;
    --gc-quiet:#f4f6f9; --gc-soft:#edf2ff; --gc-blue-ink:#fff;
    --gc-bottom:#d9dfeb; --gc-face:#f0f3fa; --gc-track:#e8ebf0; color-scheme:light;
  }
  .gc-app *, .gc-app *::before, .gc-app *::after { box-sizing:border-box; }
  .gc-app [hidden] { display:none !important; }
  .gc-app :is(h1,h2,h3,h4,p,dl,dt,dd,summary,details,table,th,td,label,button,input) {
    margin:0; padding:0; border:0; color:inherit; background:none; font:inherit; letter-spacing:normal;
    text-transform:none; width:auto; max-width:none; box-shadow:none;
  }
  .gc-app b, .gc-app strong { font-weight:600; }
  .gc-app :is(button,label,summary) { cursor:pointer; user-select:none; }
  .gc-app :is(button,input,summary,.gc-plane):focus-visible,
  .gc-app .gc-options input:focus-visible + span { outline:2px solid var(--gc-blue); outline-offset:4px; }
  .gc-app .gc-sr, .gc-app .gc-options input {
    position:absolute; width:1px; height:1px; overflow:hidden; padding:0; margin:-1px;
    clip-path:inset(50%); white-space:nowrap; border:0;
  }
  .gc-app .gc-icon { display:block; flex-shrink:0; width:19px; height:19px; }
  .gc-app .gc-blue { color:var(--gc-blue); }
  .gc-app .gc-rust { color:var(--gc-rust); }
  .gc-app .gc-mast, .gc-app .gc-brand, .gc-app .gc-mode, .gc-app .gc-tabs,
  .gc-app .gc-chart-head, .gc-app .gc-chart-foot, .gc-app .gc-key, .gc-app .gc-key > span,
  .gc-app .gc-label, .gc-app .gc-drag, .gc-app .gc-footer, .gc-app .gc-more summary,
  .gc-app .gc-verdict, .gc-app .gc-pair, .gc-app .gc-bar-name, .gc-app .gc-stepper {
    display:flex; align-items:center;
  }
  .gc-app .gc-mast, .gc-app .gc-label, .gc-app .gc-chart-head, .gc-app .gc-chart-foot,
  .gc-app .gc-pair, .gc-app .gc-bar-name, .gc-app .gc-footer { justify-content:space-between; }
  .gc-app .gc-mast { min-height:64px; border-bottom:1px solid var(--gc-rule); }
  .gc-app .gc-brand { gap:14px; }
  .gc-app .gc-brand b { font-size:20px; font-weight:760; letter-spacing:-.055em; }
  .gc-app .gc-brand span {
    font:500 14px/1.15 var(--gc-mono); color:var(--gc-muted); border-left:1px solid var(--gc-rule); padding-left:14px;
  }
  .gc-app .gc-mode {
    border:1px solid var(--gc-rule); padding:2px; border-radius:6px; gap:2px;
  }
  .gc-app .gc-mode button, .gc-app .gc-step { display:grid; place-items:center; }
  .gc-app .gc-mode button { background:none; width:35px; height:29px; border-radius:3px; color:var(--gc-muted); }
  .gc-app .gc-mode button:hover { color:var(--gc-text); background:var(--gc-quiet); }
  .gc-app .gc-mode button[aria-pressed="true"] { background:var(--gc-track); color:var(--gc-text); }
  .gc-app .gc-mode .gc-icon { width:17px; height:17px; }
  .gc-app .gc-intro { padding:clamp(20px,2.6cqi,30px) 0 14px; }
  .gc-app .gc-title { font:630 clamp(32px,4.15cqi,45px)/1.1 var(--gc-sans); letter-spacing:-.05em; }
  .gc-app .gc-intro p { margin-top:9px; font-size:clamp(15px,1.65cqi,18px); color:var(--gc-muted); line-height:1.45; letter-spacing:-.012em; }
  .gc-app .gc-tabs { gap:clamp(18px,3cqi,40px); border-bottom:1px solid var(--gc-rule); }
  .gc-app .gc-tabs button {
    position:relative; padding:12px 0 13px; font:560 16px/1.35 var(--gc-sans); color:var(--gc-muted);
    letter-spacing:-.012em; border-radius:0;
  }
  .gc-app .gc-tabs button[aria-selected="true"], .gc-app .gc-tabs button:hover { color:var(--gc-blue); }
  .gc-app .gc-tabs button[aria-selected="true"]::after {
    content:""; position:absolute; bottom:-1px; left:0; width:100%; height:3px; background:currentColor;
  }
  .gc-app .gc-controls { display:grid; grid-template-columns:1.25fr 1fr; gap:clamp(18px,4.5cqi,52px); padding:18px 0 21px; }
  .gc-app .gc-control { min-width:0; }
  .gc-app .gc-label { margin-bottom:7px; font:500 14px/1.3 var(--gc-mono); gap:6px; }
  .gc-app .gc-label [data-field] { font:400 13px/1.2 var(--gc-sans); color:var(--gc-muted); }
  .gc-app .gc-options { display:flex; min-width:0; }
  .gc-app .gc-options label { flex:1; position:relative; }
  .gc-app .gc-options label+label { margin-left:-1px; }
  .gc-app .gc-options label:first-child span { border-radius:5px 0 0 5px; }
  .gc-app .gc-options label:last-child span { border-radius:0 5px 5px 0; }
  .gc-app .gc-options span {
    display:flex; position:relative; align-items:center; justify-content:center; min-height:43px;
    padding:8px 4px; border:1px solid var(--gc-rule); font:500 15px/1.25 var(--gc-sans); white-space:nowrap;
  }
  .gc-app [data-options="uptake"] span { font:500 15px/1 var(--gc-mono); }
  .gc-app .gc-options label:hover span { border-color:var(--gc-muted); background-color:var(--gc-quiet); z-index:1; }
  .gc-app .gc-options input:checked + span {
    color:var(--gc-blue-ink); background:var(--gc-blue); border-color:var(--gc-blue); z-index:2; font-weight:600;
  }
  .gc-app .gc-options input:focus-visible + span { z-index:3; }
  .gc-app .gc-pane {
    display:grid; grid-template-columns:minmax(0,1.55fr) minmax(400px,1fr);
    gap:clamp(16px,2.6cqi,32px); padding:24px 0 26px; border-top:1px solid var(--gc-rule);
  }
  .gc-app .gc-visual { display:flex; flex-direction:column; min-width:0; }
  .gc-app .gc-chart-head { min-height:35px; gap:10px; }
  .gc-app .gc-key { gap:clamp(13px,2.2cqi,30px); }
  .gc-app .gc-key > span { font:460 15px/1.2 var(--gc-sans); gap:7px; }
  .gc-app .gc-key b small { font:400 14px/1.15 var(--gc-mono); color:var(--gc-muted); letter-spacing:-.02em; }
  .gc-app .gc-key b { white-space:nowrap; font:600 18px/1.15 var(--gc-mono); letter-spacing:-.03em; }
  .gc-app .gc-bead, .gc-app .gc-symbol {
    display:inline-block; flex:none; width:10px; height:10px; background:currentColor; border-radius:50%;
  }
  .gc-app .gc-plane, .gc-app .gc-plot {
    flex:1 1 auto; position:relative; min-width:0; touch-action:pan-y pinch-zoom; user-select:none; cursor:grab;
    height:clamp(280px,28cqi,322px); margin:7px 0;
  }
  .gc-app .gc-plane:active { cursor:grabbing; }
  .gc-app .gc-canvas { width:100%; height:100%; inset:0; position:absolute; display:block; overflow:visible; pointer-events:none; }
  .gc-app .gc-canvas text { fill:var(--gc-muted); stroke:none; font:400 12px var(--gc-mono); letter-spacing:0; }
  .gc-app .gc-canvas .gc-axis-name { font:500 13px var(--gc-mono); fill:var(--gc-text); }
  .gc-app .gc-ocean { --gc-body:var(--gc-blue); --gc-glint:#7ca6ff; --gc-shadow:#123eaf; }
  .gc-app .gc-copper { --gc-body:var(--gc-amber); --gc-glint:#ffa868; --gc-shadow:#9f3f05; }
  @supports(color:color-mix(in srgb,blue,white)) {
    .gc-app .gc-canvas :is(.gc-ocean,.gc-copper) {
      --gc-glint:color-mix(in srgb,var(--gc-body) 54%,white);
      --gc-shadow:color-mix(in srgb,var(--gc-body) 77%,black);
    }
  }
  .gc-app .gc-bed { fill:var(--gc-face); stroke:var(--gc-bottom); stroke-width:.65; }
  .gc-app .gc-base { fill:var(--gc-bottom); }
  .gc-app .gc-halo { stroke:var(--gc-paper); stroke-width:3.8; }
  .gc-app .gc-limit { stroke:var(--gc-text); stroke-width:1.6; }
  .gc-app .gc-boundary { stroke:var(--gc-dim); stroke-width:1; }
  .gc-app .gc-chart-foot, .gc-app .gc-across { font-size:13px; color:var(--gc-muted); gap:16px; }
  .gc-app .gc-chart-foot { min-height:28px; }
  .gc-app .gc-drag { gap:5px; white-space:nowrap; font-size:13px; }
  .gc-app .gc-drag .gc-icon { height:18px; width:18px; }

  .gc-app .gc-reading { min-width:0; border-left:1px solid var(--gc-rule); padding-left:clamp(18px,2.6cqi,32px); }
  .gc-app .gc-reading h3 {
    min-height:35px; font:620 clamp(22px,2.25cqi,26px)/1.3 var(--gc-sans); letter-spacing:-.036em;
  }
  .gc-app .gc-verdict { gap:10px; }
  .gc-app .gc-seal { border-radius:50%; display:grid; place-items:center; width:26px; height:26px; border:2px solid; }
  .gc-app .gc-seal .gc-icon { stroke-width:2.8; width:18px; height:18px; }
  .gc-app .gc-tests { border-collapse:collapse; width:100%; margin:13px 0 0; }
  .gc-app .gc-tests thead th { font:400 13px/1.2 var(--gc-mono); color:var(--gc-muted); padding:2px 0 8px; }
  .gc-app .gc-tests th { text-align:left; }
  .gc-app .gc-tests :is(td,th):nth-child(2) { text-align:right; padding-right:clamp(14px,1.8cqi,24px); }
  .gc-app .gc-tests :is(td,th):nth-child(3) { text-align:left; }
  .gc-app .gc-tests tbody :is(td,th) { padding-top:10px; padding-bottom:10px; border-top:1px solid var(--gc-rule); }
  .gc-app .gc-tests tbody th { font-size:14px; letter-spacing:-.012em; line-height:1.28; padding-right:6px; }
  .gc-app .gc-tests tbody td { font:600 15px/1.3 var(--gc-mono); white-space:nowrap; }
  .gc-app .gc-tests tbody td:nth-child(3) { width:1%; font:400 13px/1 var(--gc-sans); color:var(--gc-muted); }
  .gc-app .gc-tests b { font:500 14px/1 var(--gc-mono); color:var(--gc-text); }
  .gc-app .gc-tests tbody td:last-child { width:1%; padding-left:8px; }
  .gc-app .gc-check, .gc-app .gc-check .gc-icon { display:block; width:17px; height:17px; stroke-width:2.7; }
  .gc-app .gc-pair { font:400 15px/1.32 var(--gc-sans); gap:10px; }
  .gc-app .gc-pair dd, .gc-app .gc-bar-name strong { font:600 16px/1.25 var(--gc-mono); }
  .gc-app .gc-swap { padding:11px 0; border-block:1px solid var(--gc-rule); }
  .gc-app .gc-swap dt { font-size:14px; letter-spacing:-.012em; }
  .gc-app .gc-benefit { margin-top:19px; }
  .gc-app h4, .gc-app .gc-chart-head h3 { font:610 17px/1.25 var(--gc-sans); letter-spacing:-.02em; }
  .gc-app .gc-bar-name { font-size:14px; margin:12px 0 5px; gap:8px; }
  .gc-app .gc-bar-name [data-field] { color:var(--gc-blue); }
  .gc-app .gc-bar-name .gc-words { font:580 15px/1.3 var(--gc-sans); color:var(--gc-text); white-space:nowrap; }
  .gc-app .gc-bar { height:8px; background:var(--gc-track); }
  .gc-app .gc-bar div { background:var(--gc-blue); height:100%; }
  .gc-app .gc-earlier div { background:var(--gc-dim); }
  .gc-app .gc-plot { cursor:crosshair; }
  .gc-app .gc-grid { stroke:var(--gc-rule); }
  .gc-app .gc-sample { opacity:.95; }
  .gc-app .gc-sample.gc-active { opacity:1; }
  .gc-app .gc-cursor rect { fill:var(--gc-soft); }
  .gc-app .gc-cursor line { stroke:var(--gc-blue); stroke-dasharray:3 3; }
  .gc-app .gc-random { fill:none; stroke:var(--gc-dim); stroke-width:calc(.47 * var(--gc-r)); }
  .gc-app .gc-free { fill:var(--gc-amber); stroke:var(--gc-amber); stroke-width:calc(.3 * var(--gc-r)); }
  .gc-app .gc-capped-point { fill:var(--gc-blue); }
  .gc-app .gc-active .gc-capped-point { stroke:var(--gc-blue); stroke-width:calc(.2 * var(--gc-r)); }
  .gc-app .gc-active .gc-free { stroke-width:calc(.42 * var(--gc-r)); }
  .gc-app .gc-active .gc-random { stroke:var(--gc-text); stroke-width:calc(.56 * var(--gc-r)); }
  .gc-app .gc-stepper { gap:16px; }
  .gc-app .gc-step {
    background-color:var(--gc-paper); width:44px; height:40px; border:1px solid var(--gc-rule);
    color:var(--gc-text); border-radius:5px; flex-shrink:0;
  }
  .gc-app .gc-step:disabled { opacity:.42; cursor:default; }
  .gc-app .gc-step:enabled:hover { background:var(--gc-quiet); border-color:var(--gc-muted); }
  .gc-app .gc-stepper input {
    cursor:pointer; appearance:none; -webkit-appearance:none; height:38px; width:100%; min-width:0;
    background:linear-gradient(to right,var(--gc-blue) 0 var(--gc-progress),var(--gc-rule) var(--gc-progress) 100%) no-repeat center / 100% 4px;
    border-radius:3px; accent-color:var(--gc-blue);
  }
  .gc-app .gc-stepper input::-webkit-slider-thumb {
    appearance:none; -webkit-appearance:none; background:var(--gc-blue); border:2px solid var(--gc-paper);
    border-radius:50%; width:20px; height:20px; box-shadow:0 0 0 1px var(--gc-blue);
  }
  .gc-app .gc-stepper input::-moz-range-thumb {
    background:var(--gc-blue); border:2px solid var(--gc-paper); border-radius:50%; width:16px; height:16px;
    box-shadow:0 0 0 1px var(--gc-blue);
  }
  .gc-app .gc-gen span { color:var(--gc-blue); }
  .gc-app .gc-gen small { color:var(--gc-muted); font-weight:420; font-size:.78em; letter-spacing:-.015em; }
  .gc-app .gc-rows { margin:14px 0 18px; border-bottom:1px solid var(--gc-rule); }
  .gc-app .gc-rows .gc-pair { padding:12px 0; border-top:1px solid var(--gc-rule); }
  .gc-app .gc-scores { margin:9px 0 0; border:0; }
  .gc-app .gc-scores dt { display:flex; align-items:center; gap:10px; }
  .gc-app .gc-scores .gc-pair:last-child { padding-bottom:0; }
  .gc-app .gc-symbol { margin-left:2px; }
  .gc-app .gc-capped { background:var(--gc-blue); }
  .gc-app .gc-uncapped { background:var(--gc-amber); border-radius:0; width:9px; height:9px; transform:rotate(45deg); }
  .gc-app .gc-control.gc-symbol { background:none; border:2px solid var(--gc-dim); width:11px; height:11px; }
  .gc-app .gc-footer { border-top:1px solid var(--gc-rule); padding:15px 0 0; gap:12px; align-items:flex-start; }
  .gc-app .gc-more { min-width:0; font-size:14px; }
  .gc-app .gc-more summary { font-weight:500; list-style:none; gap:7px; min-height:26px; width:max-content; }
  .gc-app .gc-more summary:hover { color:var(--gc-blue); }
  .gc-app .gc-more summary::-webkit-details-marker { display:none; }
  .gc-app .gc-more summary .gc-icon { width:16px; height:16px; }
  .gc-app .gc-more[open] summary .gc-icon { transform:rotate(45deg); }
  .gc-app .gc-notes { max-width:70ch; line-height:1.5; color:var(--gc-muted); }
  .gc-app .gc-notes p { margin-top:12px; }
  .gc-app .gc-notes b { color:var(--gc-text); }
  .gc-app .gc-doi { font:400 12px/26px var(--gc-mono); color:var(--gc-muted); white-space:nowrap; }

  @container gc (min-width:781px) and (max-width:990px) {
    .gc-app .gc-key > span { display:grid; grid-template-columns:11px 1fr; gap:4px; }
    .gc-app .gc-key b { grid-column:2; }
  }
  @container gc (max-width:940px) {
    .gc-app .gc-pane { grid-template-columns:minmax(0,1fr) minmax(368px,.93fr); gap:18px; }
    .gc-app .gc-key > span { font-size:14px; gap:5px; }
    .gc-app .gc-key b { font-size:16px; }
    .gc-app .gc-reading { padding-left:18px; }
    .gc-app .gc-tests tbody th { font-size:13px; }
    .gc-app .gc-tests tbody td:last-child { padding-left:4px; }
    .gc-app .gc-controls { gap:24px; }
  }
  @container gc (max-width:780px) {
    .gc-app .gc-pane { display:block; padding:17px 0 22px; }
    .gc-app .gc-plane { height:clamp(258px,52cqi,360px); }
    .gc-app .gc-plot { height:clamp(260px,51cqi,330px); }
    .gc-app .gc-reading { border:0; border-top:1px solid var(--gc-rule); padding:17px 0 0; margin-top:16px; }
    .gc-app .gc-tests tbody th { font-size:14px; }
    .gc-app .gc-controls { gap:16px; padding:17px 0; }
    .gc-app .gc-options span { font-size:14px; }
    .gc-app .gc-tests :is(td,th):nth-child(2) { padding-right:clamp(16px,7cqi,60px); }
    .gc-app .gc-tests tbody td:last-child { padding-left:14px; }
  }
  @container gc (max-width:655px) {
    .gc-app .gc-mast { min-height:54px; }
    .gc-app .gc-controls { grid-template-columns:1fr; gap:12px; }
    .gc-app .gc-options span { font-size:15px; }
    .gc-app .gc-tabs { align-items:stretch; gap:25px; }
    .gc-app .gc-tabs button { font-size:15px; }
    .gc-app .gc-footer { flex-direction:column; gap:6px; }
    .gc-app .gc-plane { height:clamp(235px,56cqi,328px); }
  }
  @container gc (max-width:460px) {
    .gc-app .gc-title { font-size:30px; }
    .gc-app .gc-intro { padding:17px 0 10px; }
    .gc-app .gc-intro p { font-size:15px; margin-top:7px; }
    .gc-app .gc-tabs { gap:12px; justify-content:space-between; }
    .gc-app .gc-tabs button { font-size:clamp(12.5px,3.77cqi,15px); padding:10px 0 11px; }
    .gc-app .gc-label { font-size:13px; margin-bottom:5px; }
    .gc-app .gc-controls { padding:14px 0; }
    .gc-app .gc-options span { font-size:clamp(12px,3.86cqi,15px); min-height:41px; }
    .gc-app [data-options="uptake"] span { font-size:14px; }
    .gc-app .gc-pane { padding-top:14px; }
    .gc-app .gc-chart-head { gap:5px; }
    .gc-app .gc-chart-head h3 { font-size:15px; }
    .gc-app .gc-key { gap:14px; }
    .gc-app .gc-key > span { display:grid; grid-template-columns:10px 1fr; gap:4px; font-size:13px; }
    .gc-app .gc-key b { grid-column:2; font-size:17px; }
    .gc-app .gc-key b small { font-size:12px; }
    .gc-app .gc-bead { width:8px; height:8px; }
    .gc-app .gc-plane { height:clamp(220px,70cqi,285px); margin:2px 0; }
    .gc-app .gc-chart-foot { gap:12px; font-size:12px; }
    .gc-app .gc-drag, .gc-app .gc-across { font-size:12px; }
    .gc-app .gc-canvas text { font-size:11px; }
    .gc-app .gc-canvas .gc-axis-name { font-size:12px; }
    .gc-app .gc-tests :is(td,th):nth-child(2) { padding-right:12px; }
    .gc-app .gc-tests tbody td:last-child { padding-left:4px; }
    .gc-app .gc-tests tbody th, .gc-app .gc-tests tbody td:nth-child(3) { font-size:13px; }
    .gc-app .gc-tests tbody td, .gc-app .gc-tests b { font-size:14px; }
    .gc-app .gc-rows .gc-pair { font-size:14px; }
    .gc-app .gc-reading h4 { font-size:16px; }
    .gc-app .gc-swap dt { font-size:13px; }
    .gc-app .gc-bar-name { font-size:13px; }
  }
  @container gc (max-width:340px) {
    .gc-app .gc-tabs button { flex:1; }
    .gc-app .gc-options span { font-size:11.5px; padding-inline:2px; }
    .gc-app .gc-drag { white-space:nowrap; }
    .gc-app .gc-key b small { letter-spacing:-.04em; }
    .gc-app .gc-key { gap:10px; }
    .gc-app .gc-key > span { font-size:12px; }
    .gc-app .gc-key b { font-size:15px; }
    .gc-app .gc-key b small { font-size:11px; }
    .gc-app .gc-label [data-field] { font-size:12px; }
    .gc-app .gc-across { max-width:70px; text-align:right; }
    .gc-app .gc-doi { font-size:11px; }
    .gc-app .gc-mode button { width:31px; }
  }
  @media print {
    .gc-app { color-scheme:light; --gc-paper:white; --gc-text:#101112; --gc-muted:#41434b; --gc-rule:#aab1bd; --gc-blue:#154ee6; --gc-rust:#ad4a06; --gc-amber:#bd540b; --gc-track:#dedede; --gc-soft:#eaf0fb; --gc-face:#f0f3fa; --gc-bottom:#d9dfeb; print-color-adjust:exact; -webkit-print-color-adjust:exact; }
    .gc-app .gc-mode, .gc-app .gc-drag, .gc-app .gc-stepper, .gc-app .gc-more, .gc-app [aria-selected="false"] { display:none; }
    .gc-app .gc-pane, .gc-app .gc-reading, .gc-app .gc-visual { break-inside:avoid; }
  }
`;
  const count = n => n.toLocaleString('en-US');
  const number = n => n.toFixed(4);
  const uptakeText = u => u.toFixed(2);
  const svgIcons = {
    sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5M17.5 17.5 19 19M5 19l1.5-1.5M17.5 6.5 19 5"/>',
    moon: '<path d="M20.8 14A9 9 0 0 1 10 3.2a9 9 0 1 0 10.8 10.8Z"/>',
    pass: '<path d="m5 12 4.5 4.5L19 7"/>',
    fail: '<path d="m6 6 12 12m0-12L6 18"/>',
    prev: '<path d="m15 5-7 7 7 7"/>',
    next: '<path d="m9 5 7 7-7 7"/>',
    open: '<path d="M4 12h16m-8-8v16"/>',
    angle: '<path d="m2 12 12-7 8 7-12 7zM2 16l8 7 12-7" transform="translate(0 -2)"/>',
    flat: '<rect x="3" y="5" width="18" height="14" rx="1.5"/><path d="M16 5v14"/>',
    turn: '<path d="M4 16c-1.4-.9-2-2-2-3 0-2.7 4.5-5 10-5s10 2.3 10 5-4.5 5-10 5H8m3-3-3 3 3 3"/>'
  };
  const icon = name => `<svg class="gc-icon" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${svgIcons[name]}</svg>`;
  const resultIcon = ok => `<span class="gc-check ${ok ? 'gc-blue' : 'gc-rust'}">${icon(ok ? 'pass' : 'fail')}<span class="gc-sr">${ok ? 'Met' : 'Missed'}</span></span>`;

  function mount(host, id) {
    const standalone = host.hasAttribute('data-standalone');
    const root = document.createElement('div');
    root.className = 'gc-app';
    const uid = 'gc-' + id + '-';
    const $ = selector => root.querySelector(selector);
    const $$ = selector => [...root.querySelectorAll(selector)];
    const field = name => $('[data-field="' + name + '"]');
    const show = (name, value) => { field(name).textContent = value; };
    const label = standalone ? 'h1' : 'h2';
    const head = standalone ? `
      <div class="gc-mast">
        <div class="gc-brand"><b>CORG</b><span>Research</span></div>
        <div class="gc-mode" role="group" aria-label="Appearance">
          <button type="button" data-mode="light" title="Light appearance" aria-label="Light appearance">${icon('sun')}</button>
          <button type="button" data-mode="dark" title="Dark appearance" aria-label="Dark appearance">${icon('moon')}</button>
        </div>
      </div>` : '';
    const tab = (name, text) => `<button type="button" role="tab" id="${uid}tab-${name}" data-scene="${name}" aria-controls="${uid}panel-${name}" aria-selected="${name === 'cap'}" tabindex="${name === 'cap' ? 0 : -1}">${text}</button>`;
    const panel = name => `id="${uid}panel-${name}" role="tabpanel" aria-labelledby="${uid}tab-${name}"`;
    const stepButton = (name, text) => `<button class="gc-step" data-step="${name}" type="button" aria-label="${text} generation" title="${text} generation">${icon(name)}</button>`;
    const reading = (name, key) => `<div class="gc-pair"><dt>${name}</dt><dd data-field="${key}"></dd></div>`;

    root.innerHTML = `
      ${head}
      <section aria-labelledby="${uid}title">
        <div class="gc-intro">
          <${label} id="${uid}title" class="gc-title">The governance cap</${label}>
          <p>In this simulation, the cap held only at full uptake and kept about one thirtieth of the ranking benefit.</p>
        </div>
        <div class="gc-tabs" role="tablist" aria-label="Study view">
          ${tab('cap', 'Whether the cap holds')}
          ${tab('gen', 'Generation by generation')}
        </div>
        <div class="gc-controls">
          <div class="gc-control" role="group" aria-labelledby="${uid}arm">
            <div class="gc-label" id="${uid}arm">Ranking arm</div>
            <div class="gc-options" data-options="arm"></div>
          </div>
          <div class="gc-control" role="group" aria-labelledby="${uid}uptake" aria-describedby="${uid}families">
            <div class="gc-label"><span id="${uid}uptake">Uptake</span><span id="${uid}families" data-field="families"></span></div>
            <div class="gc-options" data-options="uptake"></div>
          </div>
        </div>
        <div class="gc-pane" ${panel('cap')}>
          <div class="gc-visual">
            <div class="gc-chart-head">
              <div class="gc-key">
                <span><i class="gc-bead gc-blue"></i>Cap met <b><span data-field="met"></span> <small>of <span data-field="total"></span></small></b></span>
                <span><i class="gc-bead gc-rust"></i>Cap missed <b data-field="missed"></b></span>
              </div>
              <div class="gc-mode gc-camera" role="group" aria-label="Dot view">
                <button type="button" data-view="angle" aria-pressed="true" title="Angled view" aria-label="Angled view">${icon('angle')}</button>
                <button type="button" data-view="flat" aria-pressed="false" title="Top view" aria-label="Top view">${icon('flat')}</button>
              </div>
            </div>
            <div class="gc-plane" tabindex="0" role="img" aria-describedby="${uid}rotate">
              <svg class="gc-canvas" aria-hidden="true" xmlns="http://www.w3.org/2000/svg"></svg>
            </div>
            <div class="gc-chart-foot">
              <p>${design.replicates_per_cell} replicates × ${design.generations} generations. Each dot is one result, grouped by outcome.</p>
              <span id="${uid}rotate" class="gc-drag" title="Drag or use the arrow keys. Home restores the angled view.">${icon('turn')}<span>Drag to turn</span><span class="gc-sr"> or use the arrow keys. Home resets the view.</span></span>
            </div>
          </div>
          <section class="gc-reading" aria-labelledby="${uid}verdict">
            <h3 id="${uid}verdict" class="gc-verdict"></h3>
            <table class="gc-tests">
              <caption class="gc-sr">The cap holds when all study requirements are met.</caption>
              <thead><tr><th scope="col">Measure</th><th scope="col">Result</th><th scope="col" colspan="2">Required</th></tr></thead>
              <tbody></tbody>
            </table>
            <dl class="gc-swap">${reading('Median swaps per generation', 'cell-swaps')}</dl>
            <section class="gc-benefit" aria-labelledby="${uid}benefit">
              <h4 id="${uid}benefit">Fraction of ranking benefit kept</h4>
              <div class="gc-bar-name"><span>This study · ${design.generations} generations</span><strong data-field="retained"></strong></div>
              <div class="gc-bar gc-current" aria-hidden="true"><div></div></div>
              <div class="gc-bar-name"><span>Earlier tier · ${tier.generations} generations</span><strong>${number(tier.retained_fraction)}</strong></div>
              <div class="gc-bar gc-earlier" aria-hidden="true"><div></div></div>
            </section>
          </section>
        </div>
        <div class="gc-pane" ${panel('gen')} hidden>
          <div class="gc-visual">
            <div class="gc-chart-head">
              <h3>Median cohort mean score</h3>
              <span class="gc-across">${design.replicates_per_cell} replicates</span>
            </div>
            <div class="gc-plot">
              <svg class="gc-canvas" role="img" aria-label="Median cohort mean score by generation for the capped branch, uncapped branch and random control. Use the generation slider for exact values." xmlns="http://www.w3.org/2000/svg"></svg>
            </div>
            <div class="gc-stepper">
              ${stepButton('prev', 'Previous')}
              <input type="range" aria-label="Generation" step="1">
              ${stepButton('next', 'Next')}
            </div>
          </div>
          <section class="gc-reading" aria-labelledby="${uid}generation">
            <h3 class="gc-gen" id="${uid}generation">Generation <span data-field="generation"></span> <small>of ${design.generations}</small></h3>
            <dl class="gc-rows">
              ${reading('Cap met rate', 'gen-rate')}
              ${reading('Median residual breach', 'gen-breach')}
              ${reading('Median swaps per generation', 'gen-swaps')}
            </dl>
            <h4>Median cohort mean score</h4>
            <dl class="gc-rows gc-scores">
              ${scores.map(s => reading(`<i class="gc-symbol gc-${s.id}"></i>${s.label}`, s.id)).join('')}
            </dl>
          </section>
        </div>
        <div class="gc-footer">
          <details class="gc-more">
            <summary>${icon('open')}How to read this study</summary>
            <div class="gc-notes">
              <p><b>Uptake</b> is the share of families using ranking. Only those families can have their choices swapped to meet the cap. The cap is ${design.cap.value_per_generation} per generation, measured against the founder frequencies in each replicate.</p>
              <p><b>The cap holds</b> when the overall rate, the median residual breach and the largest residual breach all meet the study’s limits. Each setting covers ${design.replicates_per_cell} replicates of ${design.generations} generations. Dot positions group the totals by outcome and carry no time order.</p>
              <p><b>Benefit kept</b> is the fraction of the ranking benefit retained with the cap. The earlier deposited tier ran for ${tier.generations} generations and appears only for comparison. “Not positive” follows the paper’s wording.</p>
              <p><b>Generation by generation</b> shows the share of ${design.replicates_per_cell} replicates meeting the cap at that generation. The other values are medians across those replicates. Select a generation on the chart or use the slider and arrows to read the run records.</p>
            </div>
          </details>
          <div class="gc-doi">Concept DOI <span>${data.header.concept_doi}</span></div>
        </div>
        <div class="gc-sr" role="status" aria-live="polite" aria-atomic="true"></div>
      </section>`;
    host.replaceChildren(root);
    if (standalone) {
      const doc = document.documentElement;
      const media = window.matchMedia('(prefers-color-scheme: dark)');
      const sync = () => {
        const mode = doc.dataset.theme || (media.matches ? 'dark' : 'light');
        $$('[data-mode]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.mode === mode)));
      };
      $$('[data-mode]').forEach(b => b.addEventListener('click', () => {
        doc.dataset.theme = b.dataset.mode;
        sync();
      }));
      if (media.addEventListener) media.addEventListener('change', sync);
      else media.addListener(sync);
      sync();
    }

    const plane = $('.gc-plane');
    const chart = $('.gc-plot');
    const planeSVG = plane.querySelector('svg');
    const chartSVG = chart.querySelector('svg');
    const slider = $('input[type="range"]');
    const prev = $('[data-step="prev"]');
    const next = $('[data-step="next"]');
    const status = $('[role="status"]');
    const initialPose = () => ({ yaw: -12, tilt: 53 });
    let pose = initialPose();
    let arm = design.arms[0];
    let uptake = Math.max(...arm.uptakes_run);
    let scene = 'cap';
    let cell, rows, current;
    let plotX = [];
    let columnWidth = 0;

    // Only recorded uptakes are instantiated. A missing selection falls back to full uptake.
    function choices(group, list, selected) {
      const name = uid + group;
      $('[data-options="' + group + '"]').innerHTML = list.map(([value, title]) =>
        `<label><input type="radio" name="${name}" value="${value}" ${value === selected ? 'checked' : ''}><span>${title}</span></label>`
      ).join('');
    }
    function uptakeChoices() {
      choices('uptake', arm.uptakes_run.map(u => [uptakeText(u), uptakeText(u)]), uptakeText(uptake));
    }
    choices('arm', design.arms.map(a => [a.arm_key, a.arm]), arm.arm_key);
    uptakeChoices();

    $('.gc-controls').addEventListener('change', event => {
      const target = event.target;
      if (target.name === uid + 'arm') {
        arm = design.arms.find(a => a.arm_key === target.value);
        if (!arm.uptakes_run.includes(uptake)) uptake = Math.max(...arm.uptakes_run);
        uptakeChoices();
      } else if (target.name === uid + 'uptake') {
        uptake = Number(target.value);
      } else return;
      loadCell();
    });

    function loadCell() {
      cell = cells.find(c => c.arm_key === arm.arm_key && c.uptake === uptake);
      rows = series[cell.arm][uptakeText(cell.uptake)];
      current = rows.find(r => r.generation === current?.generation) || rows[0];
      slider.min = rows[0].generation;
      slider.max = rows[rows.length - 1].generation;
      show('families', `${cell[familyKey]} of ${design.families_per_cohort} families ranked`);
      renderCell();
      draw();
    }

    function renderCell() {
      const met = count(cell.cap_met_count);
      const missed = count(cell.stop_reason_counts.no_repair);
      const total = count(cell.replicate_generations);
      const verdict = cell.cap_holds ? 'Cap holds' : 'Cap does not hold';
      show('met', met);
      show('total', total);
      show('missed', missed);
      plane.setAttribute('aria-label', `${cell.arm}, uptake ${uptakeText(uptake)}. Cap met in ${met} of ${total} replicate-generations. Cap missed in ${missed}. The required rate is ${limits.cap_met_rate_at_least}.`);
      $('.gc-verdict').innerHTML = `<span aria-hidden="true" class="gc-seal ${cell.cap_holds ? 'gc-blue' : 'gc-rust'}">${icon(cell.cap_holds ? 'pass' : 'fail')}</span>${verdict}`;
      $('.gc-tests tbody').innerHTML = tests.map(([name, field, direction, bound, prefix]) =>
        `<tr><th scope="row">${name}</th><td>${number(cell[field])}</td><td>${direction} <b>${bound}</b></td><td>${resultIcon(cell.criterion_parts[prefix + bound])}</td></tr>`
      ).join('');
      show('cell-swaps', cell.swaps_per_generation_median);
      // The paper's string is authoritative in the two design cells without a positive value.
      const kept = cell[benefitKey];
      const isValue = typeof kept === 'number';
      const track = $('.gc-current');
      show('retained', isValue ? number(kept) : kept);
      field('retained').classList.toggle('gc-words', !isValue);
      track.hidden = !isValue;
      track.replaceChildren();
      if (isValue) {
        const bar = document.createElement('div');
        bar.style.width = (kept / tier.retained_fraction * 100) + '%';
        track.appendChild(bar);
      }
    }

    function chooseScene(name) {
      scene = name;
      $$('[role="tab"]').forEach(b => {
        const selected = b.dataset.scene === name;
        b.setAttribute('aria-selected', String(selected));
        b.tabIndex = selected ? 0 : -1;
        document.getElementById(b.getAttribute('aria-controls')).hidden = !selected;
      });
      draw();
    }
    const tabs = $$('[role="tab"]');
    tabs.forEach((b, index) => {
      b.addEventListener('click', () => chooseScene(b.dataset.scene));
      b.addEventListener('keydown', e => {
        const idx = { ArrowRight: (index + 1) % tabs.length, ArrowLeft: (index - 1 + tabs.length) % tabs.length, Home: 0, End: tabs.length - 1 }[e.key];
        if (idx === undefined) return;
        e.preventDefault();
        chooseScene(tabs[idx].dataset.scene);
        tabs[idx].focus();
      });
    });

    function draw() {
      if (scene === 'cap') {
        drawPlane();
        status.textContent = `${cell.arm}, uptake ${uptakeText(uptake)}. ${$('.gc-verdict').textContent}. Cap met rate ${number(cell.cap_met_rate)}. Ranking benefit kept ${field('retained').textContent}.`;
      } else {
        drawSeries();
        selectRow(current);
      }
    }


    // The dot array is a single counted strip folded into columns, not a table of runs.
    // Depth, lighting and the view angle are just projections of that same count.
    function drawPlane() {
      const w = plane.clientWidth, h = plane.clientHeight;
      if (!w || !h) return;
      const n = cell.replicate_generations;
      const columns = w < 440 ? design.generations : design.replicates_per_cell * 2;
      const depth = n / columns;
      const dx = columns / 2, dz = depth / 2;
      const isFlat = pose.tilt === 90;
      const radians = Math.PI / 180;
      const a = pose.yaw * radians, b = pose.tilt * radians;
      const sine = Math.sin(a), cosine = Math.cos(a);
      const lift = Math.sin(b), foreshorten = Math.cos(b);
      const distance = columns * 1.65;
      function project(x, z) {
        const across = x * cosine - z * sine;
        const along = x * sine + z * cosine;
        const scale = distance / (distance - along * foreshorten);
        return { x: across * scale, y: along * lift * scale, scale };
      }
      const corners = [project(-dx,-dz), project(dx,-dz), project(dx,dz), project(-dx,dz)];
      const left = Math.min(...corners.map(p => p.x));
      const right = Math.max(...corners.map(p => p.x));
      const top = Math.min(...corners.map(p => p.y));
      const bottom = Math.max(...corners.map(p => p.y));
      const unit = Math.min((w - 30) / (right - left), (h - 82) / (bottom - top));
      const midX = (w - (left + right) * unit) / 2;
      const midY = (h - (top + bottom) * unit) / 2;
      function screen(x, z) {
        const p = project(x, z);
        return { x: midX + p.x * unit, y: midY + p.y * unit, s: p.scale };
      }
      const path = (...points) => 'M' + points.map(p => p.x + ',' + p.y).join('L');
      const rule = (d, cls) => `<path class="${cls}" d="${d}" fill="none"/>`;
      const labelAt = (x, y, text, cls = '') => `<text text-anchor="middle" x="${x}" y="${y}" class="${cls}">${text}</text>`;
      const gradient = (key, color) => `<radialGradient id="${uid}${key}" class="${color}" cx="34%" cy="27%" r="75%">
          <stop offset="0" stop-color="var(--gc-glint)"/>
          <stop offset=".42" stop-color="var(--gc-body)"/>
          <stop offset="1" stop-color="var(--gc-shadow)"/>
        </radialGradient>`;
      const pieces = [`<defs>${gradient('met','gc-ocean')}${gradient('miss','gc-copper')}</defs>`];
      const a0 = screen(-dx, -dz), a1 = screen(dx, -dz);
      const b0 = screen(-dx, dz), b1 = screen(dx, dz);
      const threshold = limits.cap_met_rate_at_least;
      const mark = columns * threshold - dx;
      const far = screen(mark, -dz), near = screen(mark, dz);
      const q = isFlat ? 0 : Math.max(2, unit * 0.48 * foreshorten);
      if (q) {
        pieces.push(`<path d="${path(a0,a1,b1,b0)}Z" transform="translate(0 ${q})" class="gc-base"/>`);
      }
      pieces.push(`<path d="${path(a0,a1,b1,b0)}Z" class="gc-bed"/>`);
      // cap_met_count and no_repair are original counts. No counts are inferred from rates.
      const dotRadius = Math.min(0.401, lift * 0.46) * unit;
      pieces.push(`<g data-outcome="met" fill="url(#${uid}met)">`);
      for (let i = 0; i < n; i++) {
        if (i === cell.cap_met_count) pieces.push(`</g><g data-outcome="missed" fill="url(#${uid}miss)">`);
        const p = screen(Math.floor(i / depth) + 0.5 - dx, i % depth + 0.5 - dz);
        pieces.push(`<circle cx="${p.x.toFixed(3)}" cy="${p.y.toFixed(3)}" r="${(p.s * dotRadius).toFixed(3)}"/>`);
      }
      pieces.push('</g>');
      // A rule, not another observation, at the study's stated rate criterion.
      // Leave the whole label above the back edge even when it slopes toward the marker.
      const tx = Math.min(w - 60, Math.max(60, far.x));
      const slope = (a1.y - a0.y) / (a1.x - a0.x);
      const upperEdge = far.y + (tx - far.x) * slope - Math.abs(slope) * 54;
      const labelY = Math.min(far.y - 20, Math.max(Math.min(a0.y, a1.y), upperEdge) - 10);
      const tip = { x: far.x, y: labelY + 7 };
      const line = path(tip, far, near, { x: near.x, y: near.y + q + 4 });
      pieces.push(rule(line, 'gc-halo'), rule(line, 'gc-limit'));
      pieces.push(labelAt(tx, labelY, `${threshold} minimum`, 'gc-axis-name'));
      const edge0 = { x: b0.x, y: b0.y + q + 8 }, edge1 = { x: b1.x, y: b1.y + q + 8 };
      pieces.push(rule(path({x:edge0.x,y:edge0.y-3},edge0,edge1,{x:edge1.x,y:edge1.y-3}), 'gc-boundary'));
      pieces.push(labelAt(edge0.x, edge0.y + 17, '0'), labelAt(Math.min(w - 15, edge1.x), edge1.y + 17, '1.00'));
      const axisX = (edge0.x + edge1.x) / 2, axisY = (edge0.y + edge1.y) / 2 + 19;
      const degrees = Math.atan2(edge1.y - edge0.y, edge1.x - edge0.x) / radians;
      pieces.push(`<g transform="rotate(${degrees} ${axisX} ${axisY})">${labelAt(axisX, axisY, 'Cap met rate', 'gc-axis-name')}</g>`);
      planeSVG.setAttribute('viewBox', `0 0 ${w} ${h}`);
      planeSVG.innerHTML = pieces.join('');
      $$('[data-view]').forEach(b => b.setAttribute('aria-pressed', String((b.dataset.view === 'flat') === isFlat)));
    }

    function resetPose(flat) {
      pose = flat ? { yaw: 0, tilt: 90 } : initialPose();
      drawPlane();
    }
    $$('[data-view]').forEach(b => b.addEventListener('click', () => resetPose(b.dataset.view === 'flat')));
    const bound = (n, lo, hi) => Math.min(hi, Math.max(lo, n));
    function turn(yaw, tilt) {
      pose = { yaw: bound(yaw, -32, 32), tilt: bound(tilt, 35, 82) };
      drawPlane();
    }
    plane.addEventListener('keydown', e => {
      if (!['ArrowUp','ArrowDown','ArrowLeft','ArrowRight','Home','End'].includes(e.key)) return;
      e.preventDefault();
      if (e.key === 'Home' || e.key === 'End') return resetPose(e.key === 'End');
      turn(pose.yaw + (e.key === 'ArrowLeft' ? -4 : e.key === 'ArrowRight' ? 4 : 0),
           pose.tilt + (e.key === 'ArrowUp' ? 4 : e.key === 'ArrowDown' ? -4 : 0));
    });
    let origin;
    plane.addEventListener('pointerdown', e => {
      if (!e.isPrimary || e.button !== 0) return;
      origin = { x: e.clientX, y: e.clientY, ...pose };
      plane.setPointerCapture(e.pointerId);
    });
    plane.addEventListener('pointermove', e => {
      if (!origin || !plane.hasPointerCapture(e.pointerId)) return;
      turn(origin.yaw + (e.clientX - origin.x) * 0.16, origin.tilt - (e.clientY - origin.y) * 0.16);
    });
    plane.addEventListener('lostpointercapture', () => { origin = null; });


    // One column per recorded generation. The marks are independent observations.
    function drawSeries() {
      const w = chart.clientWidth, h = chart.clientHeight;
      if (!w || !h) return;
      const left = 23, right = w - 12, top = 17, bottom = h - 52;
      const high = Math.ceil(Math.max(...rows.flatMap(row => scores.map(s => row[s.key]))));
      const y = value => bottom - (bottom - top) * value / high;
      columnWidth = (right - left) / rows.length;
      plotX = rows.map((_, i) => left + (i + 0.5) * columnWidth);
      const marks = [];
      const every = high > 5 ? 2 : 1;
      for (let value = 0; value <= high; value += every) {
        marks.push(`<line x1="${left}" x2="${right}" y1="${y(value)}" y2="${y(value)}" class="gc-grid"/>
            <text x="${left - 8}" y="${y(value) + 4}" text-anchor="end">${value}</text>`);
      }
      marks.push(`<g class="gc-cursor">
        <rect x="${-columnWidth / 2}" y="${top - 7}" width="${columnWidth}" height="${bottom - top + 7}"/>
        <line x1="0" x2="0" y1="${top - 7}" y2="${bottom}"/>
      </g>`);
      // Concentric shapes keep equal scores visible without moving a point off its column.
      const r = Math.min(3.5, columnWidth * 0.27);
      chartSVG.style.setProperty('--gc-r', r + 'px');
      rows.forEach((row, i) => {
        const x = plotX[i];
        const g = row.generation;
        const major = i === 0 || i === rows.length - 1 || g % (w < 410 ? 10 : 5) === 0;
        marks.push(`<line x1="${x}" x2="${x}" y1="${bottom}" y2="${bottom + (major ? 6 : 3)}" class="gc-boundary"/>`);
        if (major) marks.push(`<text x="${x}" y="${bottom + 21}" text-anchor="middle">${g}</text>`);
        const [blue, orange, gray] = scores.map(s => y(row[s.key]));
        const edge = r * 1.79;
        marks.push(`<g class="gc-sample" data-generation="${g}">
          <circle class="gc-random" cx="${x}" cy="${gray}" r="${r * 1.4}"/>
          <rect class="gc-free" x="${x - edge / 2}" y="${orange - edge / 2}" width="${edge}" height="${edge}" transform="rotate(45 ${x} ${orange})"/>
          <circle class="gc-capped-point" cx="${x}" cy="${blue}" r="${r * 0.81}"/>
        </g>`);
      });
      marks.push(`<text class="gc-axis-name" x="${(left + right) / 2}" y="${h - 6}" text-anchor="middle">Generation</text>`);
      chartSVG.setAttribute('viewBox', `0 0 ${w} ${h}`);
      chartSVG.innerHTML = marks.join('');
    }

    function selectRow(row) {
      if (!row) return;
      current = row;
      const g = row.generation;
      const index = rows.indexOf(row);
      slider.value = g;
      slider.setAttribute('aria-valuetext', `Generation ${g} of ${design.generations}`);
      slider.style.setProperty('--gc-progress', (100 * index / (rows.length - 1)) + '%');
      prev.disabled = index === 0;
      next.disabled = index === rows.length - 1;
      show('generation', g);
      show('gen-rate', number(row[rateKey]));
      show('gen-breach', number(row.residual_breach_median));
      show('gen-swaps', row.swaps_per_generation_median);
      scores.forEach(s => show(s.id, number(row[s.key])));
      const cursor = chart.querySelector('.gc-cursor');
      if (cursor) {
        cursor.setAttribute('transform', `translate(${plotX[index]} 0)`);
        const old = chart.querySelector('.gc-active');
        if (old) old.classList.remove('gc-active');
        chart.querySelector('[data-generation="' + g + '"]').classList.add('gc-active');
      }
      status.textContent = `${cell.arm}, uptake ${uptakeText(uptake)}. Generation ${g}. Cap met rate ${number(row[rateKey])}. Median residual breach ${number(row.residual_breach_median)}. Median swaps ${row.swaps_per_generation_median}. Median cohort mean scores. ${scores.map(s => s.label + ' ' + number(row[s.key])).join('. ')}.`;
    }

    slider.addEventListener('input', () => selectRow(rows.find(r => r.generation === slider.valueAsNumber)));
    prev.addEventListener('click', () => selectRow(rows[rows.indexOf(current) - 1]));
    next.addEventListener('click', () => selectRow(rows[rows.indexOf(current) + 1]));
    // Hit test only existing columns. No data is evaluated between observations.
    function pickColumn(e) {
      const x = e.clientX - chart.getBoundingClientRect().left;
      const index = plotX.reduce((best, pos, i) => Math.abs(x - pos) < Math.abs(x - plotX[best]) ? i : best, 0);
      if (current !== rows[index]) selectRow(rows[index]);
    }
    chart.addEventListener('pointerdown', e => {
      if (!e.isPrimary || e.button !== 0) return;
      chart.setPointerCapture(e.pointerId);
      pickColumn(e);
    });
    chart.addEventListener('pointermove', e => {
      if (chart.hasPointerCapture(e.pointerId)) pickColumn(e);
    });

    loadCell();
    if ('ResizeObserver' in window) {
      const observer = new ResizeObserver(changes => {
        const active = scene === 'cap' ? plane : chart;
        if (changes.some(c => c.target === active && c.contentRect.width)) draw();
      });
      observer.observe(plane);
      observer.observe(chart);
    } else {
      window.addEventListener('resize', draw);
    }
  }

  function start() {
    const hosts = [...document.querySelectorAll('[data-governance-cap], #governance-cap')];
    if (!hosts.length) return;
    if (!document.getElementById('gc-figure-styles')) {
      const style = document.createElement('style');
      style.id = 'gc-figure-styles';
      style.textContent = css;
      document.head.appendChild(style);
    }
    hosts.forEach((host, i) => { if (!host.querySelector('.gc-app')) mount(host, i); });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start, { once: true });
  else start();
})();
