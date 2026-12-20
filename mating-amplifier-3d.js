/*
 * CORG Research: The assortative mating amplifier
 *
 * Placement: <div data-mating-amplifier></div>
 *            Load mating-amplifier-3d.js as a regular script with defer.
 * The same script mounts #mating-amplifier or #mating-amplifier-3d.
 * Independent of external libraries, fonts, fetch, storage and the host's styles.
 *
 * Source: mating-amplifier-data.json
 * SHA-256: 5e1bb67697e47d89c96e828ed41502ea709f8ec5eb5d94d3bdb3e114a797d046
 * Only the fields needed by the figure are embedded. All locations are plotted
 * before formatting. No time series are joined, estimated or animated between rows.
 */
(function () {
  'use strict';
  const data = {
    "header": {
      "study": "The assortative mating amplifier: a pre-registered test of first-order Bulmer theory in a synthetic genetic pool",
      "concept_doi": "10.5281/zenodo.23554223"
    },
    "design": {
      "founders_diploid": 400,
      "replicates_per_arm": 30,
      "nominal_rho_values": [
        0.0,
        0.3,
        0.6
      ],
      "generations": 10
    },
    "tier_1_frozen": {
      "by_arm_trajectories": {
        "0.0": {
          "nominal_rho": 0.0,
          "trajectory": [
            {
              "generation": 0,
              "median_V": 1.5194468749999999,
              "iqr_V": [1.4456671874999998, 1.65281875],
              "median_V_A": 1.5355359375000002,
              "iqr_V_A": [1.47466796875, 1.6240210937499997],
              "median_V_LD": -0.017362499999999947,
              "iqr_V_LD": [-0.05593749999999992, 0.05286562500000008]
            },
            {
              "generation": 1,
              "median_V": 1.68429375,
              "iqr_V": [1.5536390624999998, 1.8728765625000001],
              "median_V_A": 1.5786484375,
              "iqr_V_A": [1.4717976562500001, 1.6608562500000004],
              "median_V_LD": 0.1006671874999997,
              "iqr_V_LD": [0.03578437500000009, 0.23878828124999957]
            },
            {
              "generation": 2,
              "median_V": 1.7663093749999996,
              "iqr_V": [1.5905578125000002, 1.8924312500000005],
              "median_V_A": 1.5214109375,
              "iqr_V_A": [1.42134453125, 1.6506093750000002],
              "median_V_LD": 0.18034218749999986,
              "iqr_V_LD": [0.09301328124999975, 0.32843437499999945]
            },
            {
              "generation": 3,
              "median_V": 1.8444875,
              "iqr_V": [1.6337562499999998, 2.0076312499999998],
              "median_V_A": 1.5652921875,
              "iqr_V_A": [1.4165281250000001, 1.67418828125],
              "median_V_LD": 0.21036718750000016,
              "iqr_V_LD": [0.1595148437499999, 0.3788539062499999]
            },
            {
              "generation": 4,
              "median_V": 1.8678750000000002,
              "iqr_V": [1.69365, 2.0433484374999997],
              "median_V_A": 1.5559796874999998,
              "iqr_V_A": [1.4007687500000001, 1.676109375],
              "median_V_LD": 0.33224843749999966,
              "iqr_V_LD": [0.20330546874999988, 0.5569070312499997]
            },
            {
              "generation": 5,
              "median_V": 1.90136875,
              "iqr_V": [1.6701609375, 2.2669265624999997],
              "median_V_A": 1.471971875,
              "iqr_V_A": [1.35256796875, 1.7356249999999998],
              "median_V_LD": 0.39469687499999984,
              "iqr_V_LD": [0.2056468749999999, 0.6596101562499999]
            },
            {
              "generation": 6,
              "median_V": 1.8723593749999998,
              "iqr_V": [1.61880625, 2.3557453125000003],
              "median_V_A": 1.46069375,
              "iqr_V_A": [1.25885625, 1.76267734375],
              "median_V_LD": 0.38794062500000015,
              "iqr_V_LD": [0.2558437500000002, 0.6161875000000003]
            },
            {
              "generation": 7,
              "median_V": 1.8799375,
              "iqr_V": [1.56801875, 2.3705953125],
              "median_V_A": 1.38155625,
              "iqr_V_A": [1.174921875, 1.751521875],
              "median_V_LD": 0.42946874999999995,
              "iqr_V_LD": [0.2612406250000001, 0.7219945312500003]
            },
            {
              "generation": 8,
              "median_V": 2.102346875,
              "iqr_V": [1.70035625, 2.3625562500000004],
              "median_V_A": 1.437828125,
              "iqr_V_A": [1.23825, 1.77895234375],
              "median_V_LD": 0.5067843750000001,
              "iqr_V_LD": [0.33009296875000027, 0.7531085937500003]
            },
            {
              "generation": 9,
              "median_V": 2.2811593749999997,
              "iqr_V": [1.752925, 2.5387234375],
              "median_V_A": 1.4515484375,
              "iqr_V_A": [1.3305648437500002, 1.61830625],
              "median_V_LD": 0.5141359374999993,
              "iqr_V_LD": [0.3315914062499999, 0.8778054687500003]
            },
            {
              "generation": 10,
              "median_V": 2.17254375,
              "iqr_V": [1.6924640624999998, 2.6633265624999996],
              "median_V_A": 1.4732375,
              "iqr_V_A": [1.2498968750000001, 1.6191820312500003],
              "median_V_LD": 0.7018875000000001,
              "iqr_V_LD": [0.3959499999999997, 1.0600789062499998]
            }
          ]
        },
        "0.3": {
          "nominal_rho": 0.3,
          "trajectory": [
            {
              "generation": 0,
              "median_V": 1.5194468749999999,
              "iqr_V": [1.4456671874999998, 1.65281875],
              "median_V_A": 1.5355359375000002,
              "iqr_V_A": [1.47466796875, 1.6240210937499997],
              "median_V_LD": -0.017362499999999947,
              "iqr_V_LD": [-0.05593749999999992, 0.05286562500000008]
            },
            {
              "generation": 1,
              "median_V": 1.8523593750000003,
              "iqr_V": [1.7574734374999998, 2.02105],
              "median_V_A": 1.573909375,
              "iqr_V_A": [1.4977343750000003, 1.6752023437499999],
              "median_V_LD": 0.3146921875000003,
              "iqr_V_LD": [0.1884976562500001, 0.4484460937500001]
            },
            {
              "generation": 2,
              "median_V": 1.995034375,
              "iqr_V": [1.8444640625, 2.2067171875000002],
              "median_V_A": 1.5162546875,
              "iqr_V_A": [1.4532523437499998, 1.69726875],
              "median_V_LD": 0.4050718750000001,
              "iqr_V_LD": [0.3069343750000004, 0.7024773437499999]
            },
            {
              "generation": 3,
              "median_V": 2.0671749999999998,
              "iqr_V": [1.8418234375000002, 2.2978109375000004],
              "median_V_A": 1.5209,
              "iqr_V_A": [1.40686484375, 1.6461882812500002],
              "median_V_LD": 0.5308609375,
              "iqr_V_LD": [0.35262812499999996, 0.7259695312499999]
            },
            {
              "generation": 4,
              "median_V": 2.223834375,
              "iqr_V": [1.9033453125000002, 2.5930984374999997],
              "median_V_A": 1.5724968750000001,
              "iqr_V_A": [1.3480726562500003, 1.66431171875],
              "median_V_LD": 0.681353125,
              "iqr_V_LD": [0.40433359375, 0.9930851562500003]
            },
            {
              "generation": 5,
              "median_V": 2.275859375,
              "iqr_V": [1.9669953125000001, 2.6625296875],
              "median_V_A": 1.5234,
              "iqr_V_A": [1.354146875, 1.6075929687500001],
              "median_V_LD": 0.828471875,
              "iqr_V_LD": [0.5716867187499999, 0.9982039062499994]
            },
            {
              "generation": 6,
              "median_V": 2.2228093749999998,
              "iqr_V": [2.00669375, 2.8187937500000007],
              "median_V_A": 1.4595546875,
              "iqr_V_A": [1.33416953125, 1.6197093749999998],
              "median_V_LD": 0.8399343749999999,
              "iqr_V_LD": [0.6830039062500001, 1.1612093750000003]
            },
            {
              "generation": 7,
              "median_V": 2.409946875,
              "iqr_V": [2.0051234375, 2.58506875],
              "median_V_A": 1.424290625,
              "iqr_V_A": [1.2266929687500001, 1.60133359375],
              "median_V_LD": 0.9316781250000002,
              "iqr_V_LD": [0.6762257812500001, 1.1268812499999998]
            },
            {
              "generation": 8,
              "median_V": 2.4575875000000003,
              "iqr_V": [2.1157562500000004, 3.0021609375000002],
              "median_V_A": 1.5009171875,
              "iqr_V_A": [1.32082578125, 1.6505625],
              "median_V_LD": 0.9889421875000004,
              "iqr_V_LD": [0.7434343750000003, 1.32926796875]
            },
            {
              "generation": 9,
              "median_V": 2.354371875,
              "iqr_V": [2.1345609375, 2.9683562500000003],
              "median_V_A": 1.3524859375000002,
              "iqr_V_A": [1.19958671875, 1.64254140625],
              "median_V_LD": 1.0125249999999997,
              "iqr_V_LD": [0.78394609375, 1.31433125]
            },
            {
              "generation": 10,
              "median_V": 2.444775,
              "iqr_V": [2.0688078125, 2.9736984374999995],
              "median_V_A": 1.3446109375000002,
              "iqr_V_A": [1.24256171875, 1.6264124999999998],
              "median_V_LD": 1.0557984374999996,
              "iqr_V_LD": [0.787871875, 1.3767257812499998]
            }
          ]
        },
        "0.6": {
          "nominal_rho": 0.6,
          "trajectory": [
            {
              "generation": 0,
              "median_V": 1.5194468749999999,
              "iqr_V": [1.4456671874999998, 1.65281875],
              "median_V_A": 1.5355359375000002,
              "iqr_V_A": [1.47466796875, 1.6240210937499997],
              "median_V_LD": -0.017362499999999947,
              "iqr_V_LD": [-0.05593749999999992, 0.05286562500000008]
            },
            {
              "generation": 1,
              "median_V": 2.0646875,
              "iqr_V": [1.9160500000000003, 2.34364375],
              "median_V_A": 1.5316984375,
              "iqr_V_A": [1.4718101562500001, 1.6775460937500002],
              "median_V_LD": 0.559709375,
              "iqr_V_LD": [0.37437578125000004, 0.7130523437499998]
            },
            {
              "generation": 2,
              "median_V": 2.396875,
              "iqr_V": [2.03613125, 2.6047359374999997],
              "median_V_A": 1.5425359374999998,
              "iqr_V_A": [1.4228398437499998, 1.652478125],
              "median_V_LD": 0.7631125000000001,
              "iqr_V_LD": [0.5966460937500003, 1.0443117187500004]
            },
            {
              "generation": 3,
              "median_V": 2.319375,
              "iqr_V": [2.0243640624999997, 2.6550671875],
              "median_V_A": 1.4714046874999998,
              "iqr_V_A": [1.3092125, 1.63767578125],
              "median_V_LD": 0.8530859374999997,
              "iqr_V_LD": [0.6770289062499999, 1.0320687499999996]
            },
            {
              "generation": 4,
              "median_V": 2.3913874999999996,
              "iqr_V": [2.1755796875, 2.9516999999999998],
              "median_V_A": 1.4420125000000001,
              "iqr_V_A": [1.2679789062500002, 1.57085],
              "median_V_LD": 0.9945734374999999,
              "iqr_V_LD": [0.8427851562500002, 1.3743398437500005]
            },
            {
              "generation": 5,
              "median_V": 2.740221875,
              "iqr_V": [2.3220312499999998, 3.2307234375000005],
              "median_V_A": 1.4179359374999998,
              "iqr_V_A": [1.2499156249999999, 1.76522109375],
              "median_V_LD": 1.2599046875000002,
              "iqr_V_LD": [0.99839609375, 1.6748257812499998]
            },
            {
              "generation": 6,
              "median_V": 2.626121875,
              "iqr_V": [2.2473687499999997, 3.6471453125],
              "median_V_A": 1.3678781250000003,
              "iqr_V_A": [1.248484375, 1.506446875],
              "median_V_LD": 1.2957312499999998,
              "iqr_V_LD": [1.0057289062499999, 2.1033820312499993]
            },
            {
              "generation": 7,
              "median_V": 2.849309375,
              "iqr_V": [2.4533703124999997, 3.6484671875000005],
              "median_V_A": 1.40996875,
              "iqr_V_A": [1.24132421875, 1.56395546875],
              "median_V_LD": 1.4349109375000002,
              "iqr_V_LD": [1.2146718749999998, 1.9369085937500006]
            },
            {
              "generation": 8,
              "median_V": 2.9352718749999998,
              "iqr_V": [2.4775265624999996, 3.547475],
              "median_V_A": 1.3588984375000002,
              "iqr_V_A": [1.14176875, 1.4767367187499998],
              "median_V_LD": 1.5517609375,
              "iqr_V_LD": [1.2308101562499996, 1.8612976562499997]
            },
            {
              "generation": 9,
              "median_V": 2.66571875,
              "iqr_V": [2.2285765625, 3.72811875],
              "median_V_A": 1.245259375,
              "iqr_V_A": [1.1080468749999999, 1.58940390625],
              "median_V_LD": 1.4351218749999999,
              "iqr_V_LD": [1.1249187499999995, 2.11055]
            },
            {
              "generation": 10,
              "median_V": 2.91,
              "iqr_V": [2.4107750000000006, 3.372325],
              "median_V_A": 1.31278125,
              "iqr_V_A": [1.1427, 1.4954789062500002],
              "median_V_LD": 1.6069499999999999,
              "iqr_V_LD": [1.2736843750000002, 2.0693781249999996]
            }
          ]
        }
      },
      "arms": {
        "0.3": {
          "nominal_rho": 0.3,
          "ld_ratio_gen1_median": 0.20250011354212222,
          "realized_rho_gen1_median": 0.21164337422574597,
          "condition_i": {
            "deviation_from_realized_rho": -0.009143260683623755,
            "abs_deviation": 0.009143260683623755,
            "tolerance": 0.1,
            "pass": true
          }
        },
        "0.6": {
          "nominal_rho": 0.6,
          "ld_ratio_gen1_median": 0.3543036557440928,
          "realized_rho_gen1_median": 0.475563779515196,
          "condition_i": {
            "deviation_from_realized_rho": -0.12126012377110323,
            "abs_deviation": 0.12126012377110323,
            "tolerance": 0.1,
            "pass": false
          }
        }
      }
    },
    "tier_2_corrected": {
      "arms": {
        "0.3": {
          "nominal_rho": 0.3,
          "condition_i_corrected": {
            "median_D_gen1": 0.10421586371555007,
            "median_realized_rho_gen1": 0.21164337422574597,
            "abs_deviation": 0.1074275105101959,
            "tolerance": 0.1,
            "fraction_of_realized_rho": 0.4924125978278437,
            "pass": false
          }
        },
        "0.6": {
          "nominal_rho": 0.6,
          "condition_i_corrected": {
            "median_D_gen1": 0.2625189541018603,
            "median_realized_rho_gen1": 0.475563779515196,
            "abs_deviation": 0.2130448254133357,
            "tolerance": 0.1,
            "fraction_of_realized_rho": 0.5520162918409809,
            "pass": false
          }
        }
      },
      "control_arm_background": [
        {
          "generation": 1,
          "median_V_LD_over_V_A0": 0.06562341135341154
        }
      ]
    },
    "tier_3_fresh": {
      "arms": {
        "0.3": {
          "nominal_rho": 0.3,
          "condition_i_tier3": {
            "median_D_gen1": 0.09755907064357396,
            "median_realized_rho_gen1": 0.21964244382044235,
            "half_prediction": 0.10982122191022117,
            "abs_deviation": 0.012262151266647217,
            "tolerance": 0.1,
            "pass": true
          }
        },
        "0.6": {
          "nominal_rho": 0.6,
          "condition_i_tier3": {
            "median_D_gen1": 0.24453326262537428,
            "median_realized_rho_gen1": 0.48724398233999044,
            "half_prediction": 0.24362199116999522,
            "abs_deviation": 0.0009112714553790591,
            "tolerance": 0.1,
            "pass": true
          }
        }
      },
      "control_arm_background": [
        {
          "generation": 0,
          "median_V_LD_over_V_A0": -0.01051253246841531,
          "iqr_V_LD_over_V_A0": [-0.04739672026739529, 0.04196453838010034]
        },
        {
          "generation": 1,
          "median_V_LD_over_V_A0": 0.08179582403782959,
          "iqr_V_LD_over_V_A0": [-0.00020769554725725897, 0.22932203371922077]
        },
        {
          "generation": 2,
          "median_V_LD_over_V_A0": 0.18119449893151648,
          "iqr_V_LD_over_V_A0": [0.07060246048753954, 0.3206600247404241]
        },
        {
          "generation": 3,
          "median_V_LD_over_V_A0": 0.2033309281191702,
          "iqr_V_LD_over_V_A0": [0.08576279175666406, 0.42742291628734774]
        },
        {
          "generation": 4,
          "median_V_LD_over_V_A0": 0.3620925086106964,
          "iqr_V_LD_over_V_A0": [0.20279654378824993, 0.46919616499564454]
        },
        {
          "generation": 5,
          "median_V_LD_over_V_A0": 0.34330230012807283,
          "iqr_V_LD_over_V_A0": [0.17294404875914593, 0.5308305087686689]
        },
        {
          "generation": 6,
          "median_V_LD_over_V_A0": 0.4265089193647176,
          "iqr_V_LD_over_V_A0": [0.3033570199771023, 0.535472764358514]
        },
        {
          "generation": 7,
          "median_V_LD_over_V_A0": 0.46608359508851654,
          "iqr_V_LD_over_V_A0": [0.3151316308678957, 0.6413431935613995]
        },
        {
          "generation": 8,
          "median_V_LD_over_V_A0": 0.44018210648009304,
          "iqr_V_LD_over_V_A0": [0.29549385569331166, 0.7739190059935283]
        },
        {
          "generation": 9,
          "median_V_LD_over_V_A0": 0.5391022050688627,
          "iqr_V_LD_over_V_A0": [0.38293906106789044, 0.7474154296529325]
        },
        {
          "generation": 10,
          "median_V_LD_over_V_A0": 0.5760740781798988,
          "iqr_V_LD_over_V_A0": [0.3934021476889825, 0.887344456524547]
        }
      ]
    }
  };

  const css = `
:host {
  display:block;
  min-width:0;
  width:100%;
  max-width:1140px;
  margin-inline:auto;
  text-align:left;
  container:amplifier / inline-size;
}
*,*::before,*::after { box-sizing:border-box }
.figure {
  --sans:plexsans,"IBM Plex Sans",Inter,-apple-system,BlinkMacSystemFont,"Segoe UI",Arial,sans-serif;
  --mono:plexmono,"IBM Plex Mono","SFMono-Regular",Consolas,"Liberation Mono",monospace;
  --paper:#fff;
  --ink:#16191e;
  --sub:#545f6f;
  --rule:#ced5de;
  --faint:#e4e9ee;
  --elev:#f6f8fb;
  --blue:#154ee6;
  --amber:#b54b06;
  --green:#00796c;
  --pale:#edf3ff;
  --tint:#f2f6ff;
  --select:#154ee6;
  --on:#fff;
  --good:#00654f;
  --bad:#a62b30;
  --good-bg:#e4f6ee;
  --bad-bg:#fff0ef;
  --shade:#e0e8f5;
  --zone-line:#94a4bd;
  --zero:#8d9ba9;
  --gutter:clamp(18px,3cqi,38px);
  --top-gap:26px;
  color-scheme:light;
  color:var(--ink);
  background:var(--paper);
  isolation:isolate;
  font:400 16px/1.45 var(--sans);
  letter-spacing:normal;
  font-variant-numeric:tabular-nums;
  -webkit-text-size-adjust:100%;
}
.figure[data-appearance="dark"] {
  color-scheme:dark;
  --paper:#101215;
  --ink:#f3f5f9;
  --sub:#bac3d0;
  --rule:#39434f;
  --faint:#2b343f;
  --elev:#181e25;
  --blue:#88aaff;
  --amber:#ffa86c;
  --green:#52d8c2;
  --pale:#1e2d4a;
  --tint:#192438;
  --select:#8eafff;
  --on:#101a30;
  --good:#7ae1ba;
  --bad:#ff989b;
  --good-bg:#16332d;
  --bad-bg:#431f26;
  --shade:#28354a;
  --zone-line:#75859e;
  --zero:#748191;
}
.sr { position:absolute; width:1px; height:1px; clip-path:inset(50%); white-space:nowrap; overflow:hidden; padding:0; margin:-1px; border:0 }
.blue { --color:var(--blue) }
.amber { --color:var(--amber) }
.green { --color:var(--green) }
p,h1,h2,h3 { margin:0 }
b,strong { font-weight:600 }
sub { font-size:.7em; line-height:0; vertical-align:-.25em }
.icon { display:block; flex:none; width:18px; height:18px }
button,summary { color:inherit; font:inherit; cursor:pointer; touch-action:manipulation; -webkit-tap-highlight-color:transparent }
button {
  border:0; padding:0; margin:0; border-radius:0; background:transparent; appearance:none;
  display:inline-flex; align-items:center; justify-content:center; gap:6px;
  white-space:nowrap; font-weight:500; font-variant-numeric:tabular-nums;
}
button:disabled { cursor:default; color:var(--sub); opacity:.43 }
:focus-visible { outline:2px solid var(--blue); outline-offset:3px; z-index:3; position:relative }
.icon-button { width:37px; height:37px; border:1px solid var(--rule); border-radius:5px }
.icon-button:not(:disabled):hover { background:var(--elev); color:var(--blue); border-color:var(--blue) }
.mast,.wordmark,.counts,.counts span { display:flex; align-items:center }
.mast { gap:22px }
.wordmark { gap:13px; line-height:1 }
.wordmark strong { font-size:20px; letter-spacing:-.035em; font-weight:700 }
.wordmark span {
  font:600 12px/16px var(--mono); letter-spacing:.125em; text-transform:uppercase;
  padding-left:13px; border-left:1px solid var(--rule); color:var(--blue);
}
.counts { margin-left:auto; gap:14px; font-size:14px; color:var(--sub) }
.counts span { gap:5px }
.counts span + span::before { content:""; height:4px; width:4px; background:var(--zero); border-radius:50%; margin-right:9px }
.counts b { color:var(--ink); font-family:var(--mono); font-size:14px }
.theme .icon { width:19px; height:19px }
h1 { margin:23px 0 6px; font-size:clamp(32px,4.1cqi,46px); line-height:1.09; font-weight:600; letter-spacing:-.044em; text-wrap:balance }
.subtitle { font-size:clamp(15px,1.58cqi,18px); color:var(--sub); letter-spacing:-.007em; line-height:1.45 }
[role=tablist] { display:flex; gap:clamp(28px,4.6cqi,58px); border-bottom:1px solid var(--rule); margin-top:25px }
[role=tab] {
  position:relative; gap:10px; padding:13px 0 15px;
  color:var(--sub); font-size:17px; font-weight:500; letter-spacing:-.01em;
}
[role=tab] .idx { font:500 13px/1.2 var(--mono); letter-spacing:.035em; color:var(--sub) }
[role=tab][aria-selected=true],[role=tab]:hover { color:var(--blue) }
[role=tab][aria-selected=true] { font-weight:600 }
[role=tab][aria-selected=true] .idx { color:inherit }
[role=tab][aria-selected=true]::after { content:""; position:absolute; inset:auto 0 -1px; height:3px; background:var(--blue) }
#analysis { margin-top:var(--top-gap) }
h2 { font-size:clamp(19px,2.1cqi,24px); font-weight:600; letter-spacing:-.027em; line-height:1.22 }
h3 { font-size:18px; font-weight:600; line-height:1.25; letter-spacing:-.014em }
.rho { color:var(--sub); font-weight:400; white-space:nowrap }
.num,.gen,.read-value,.interval,.control-stat strong { font-family:var(--mono); font-variant-numeric:tabular-nums; white-space:nowrap }
.paths {
  display:grid; grid-template-columns:minmax(0,1fr) clamp(276px,27.5%,324px);
  grid-template-areas:"tools nav" "plot ledger"; column-gap:var(--gutter);
}
.path-tools { grid-area:tools }
.path-nav { grid-area:nav }
.ledger { grid-area:ledger; display:flex; flex-direction:column; padding-top:15px }
.path-nav,.ledger { padding-left:var(--gutter); border-left:1px solid var(--rule) }
.toolbar,.arm,.stepper,.arrows,.plot-heading,.interval-key,.test-key,.section-header,.ctrl-title,.ctrl-data,.ctrl-values {
  display:flex; align-items:center; justify-content:space-between;
}
.toolbar,.arm { gap:14px; font-weight:500; font-size:15px }
.switch { display:flex; border:1px solid var(--rule); border-radius:5px; background:var(--paper) }
.switch button { min-width:58px; height:39px; padding:0 15px; border-radius:0; font-size:15px; position:relative }
.arm button { font:500 15px/1 var(--mono) }
.arm button span { font:400 14px/1 var(--sans) }
.switch button + button { border-left:1px solid var(--rule) }
.switch button:first-child { border-radius:4px 0 0 4px }
.switch button:last-child { border-radius:0 4px 4px 0 }
.switch button[aria-pressed=true] { background:var(--select); color:var(--on); box-shadow:0 0 0 1px var(--select); z-index:1; border-color:transparent }
.switch button:not([aria-pressed=true]):hover { color:var(--blue); background:var(--tint) }
.views button { padding-inline:12px; font-weight:500; font-size:14px; color:var(--sub) }
.views button[aria-pressed=true] { background:var(--elev); color:var(--ink); box-shadow:none; border-color:var(--rule); font-weight:600 }
.views .icon { width:17px; height:17px }
.stepper { min-height:41px; gap:8px }
.step-label { font-size:18px; letter-spacing:-.02em; font-weight:500; white-space:nowrap }
.gen { font-size:19px; letter-spacing:-.03em; color:var(--blue) }
.arrows { gap:6px }
.ledger-head,.measure-name .short { display:none }
.measure {
  display:flex; flex-direction:column; flex:1; justify-content:center; gap:6px;
  padding:14px 0; border-top:1px solid var(--faint);
}
.measure-name,.reading-name { display:flex; gap:9px; align-items:center; font-weight:500 }
.measure-name { font-size:16px; letter-spacing:-.008em }
.formula { color:var(--sub); font-size:15px; display:inline-block; margin-left:auto }
.mark { width:10px; height:10px; display:inline-block; background:var(--color); border-radius:50%; flex:none }
.read-value { font-size:clamp(27px,3.05cqi,35px); color:var(--color); line-height:1.12; font-weight:500; letter-spacing:-.045em }
.read-span { color:var(--sub); font-size:13px; display:flex; align-items:baseline; gap:10px; white-space:nowrap }
.interval { font-size:14px; letter-spacing:-.02em }
.plot-wrap { min-width:0; grid-area:plot }
.plot-heading { margin:24px 0 6px; font-size:14px }
.plot-heading strong { font-weight:500 }
.run { color:var(--sub); font-weight:400; margin-left:3px }
.interval-key,.test-key { justify-content:flex-start; gap:20px; color:var(--sub); font-size:14px }
.interval-key span,.test-key span { display:inline-flex; gap:8px; align-items:center }
.sample-dot { width:9px; height:9px; border-radius:50%; background:var(--sub) }
.sample-band { width:11px; height:16px; border:solid var(--sub); border-width:1px 0; background:color-mix(in srgb,var(--sub) 24%,transparent) }
.plot { position:relative; height:clamp(310px,42svh,426px); cursor:pointer; touch-action:pan-y pinch-zoom; user-select:none; -webkit-user-select:none }
.plot:active { cursor:ew-resize }
.plot-caption { text-align:center; color:var(--sub); font-size:13px; padding:10px 0 2px }
.drawing { display:block; width:100%; height:100%; overflow:visible }
.drawing text { pointer-events:none; fill:var(--sub); font:400 14px/1 var(--mono) }
.drawing .axis-title { font:500 14px/1 var(--sans); fill:var(--ink) }
.drawing .chosen-num { fill:var(--on); font-weight:600 }
.grid,.v-grid,.floor-grid { stroke:var(--faint); stroke-width:1 }
.v-grid { stroke-dasharray:2 5 }
.edge,.slice { stroke:var(--rule); stroke-width:1 }
.slice { stroke:var(--blue); opacity:.30 }
.zero { stroke:var(--zero); stroke-width:1 }
.base,.wall { fill:var(--elev) }
.pick { fill:transparent }
.hover-zone { fill:transparent; pointer-events:none }
@media (hover:hover) { .column:hover .hover-zone { fill:var(--sub); opacity:.058 } }
.active-label { fill:var(--select) }
.column-glow { fill:var(--blue); opacity:.074 }
.quartile { fill:var(--color); fill-opacity:.22; stroke:var(--color); stroke-opacity:.32; stroke-width:.75 }
.cap { fill:var(--color); fill-opacity:.4; stroke:var(--color); stroke-opacity:.7; stroke-width:.8 }
.whisker { stroke:var(--color); stroke-width:1.4 }
.glint { fill:var(--paper); opacity:.21 }
.bead { fill:var(--color); stroke:var(--paper) }
.ring { fill:var(--paper); stroke:var(--color); stroke-width:1.4 }
.chosen .quartile { fill-opacity:.36; stroke-opacity:.65 }
.chosen .cap { fill-opacity:.65; stroke-opacity:1 }
footer { display:flex; justify-content:space-between; align-items:flex-start; gap:20px; margin-top:23px; border-top:1px solid var(--rule); padding-top:17px; color:var(--sub); font-size:14px }
summary { display:inline-flex; align-items:center; gap:8px; list-style:none; line-height:22px }
summary::-webkit-details-marker { display:none }
summary:hover { color:var(--blue) }
summary .icon:last-child { width:15px; margin-left:2px }
details[open] .icon:last-child { transform:rotate(180deg) }
.guide { max-width:71ch; color:var(--ink); line-height:1.55 }
.guide p { margin:10px 0 0 }
.source { font-size:13px; white-space:nowrap; line-height:22px }
.source span { font-family:var(--mono); margin-left:6px; font-size:13px }

/* The generation 1 comparisons */
.section-header { gap:12px; flex-wrap:wrap; margin:3px 0 29px }
.test-key { flex-wrap:wrap; gap:7px 20px; font-size:14px }
.target-symbol { width:2px; height:16px; background:var(--ink); margin:0 4px }
.zone-symbol { width:21px; height:14px; background:var(--shade); border-inline:1px solid var(--zone-line) }
.test-arms,.fresh { display:grid; grid-template-columns:1fr 1fr; gap:var(--gutter) }
.arm-test,.fresh-test,.fresh-control { min-width:0 }
.arm-test+.arm-test,.fresh-control { border-left:1px solid var(--rule); padding-left:var(--gutter) }
.arm-test:first-child,.fresh-test { padding-right:var(--gutter) }
.test-arms,.fresh { gap:0 }
.arm-heading,.measured { display:flex; align-items:baseline; justify-content:space-between; gap:8px; flex-wrap:wrap }
.arm-heading h3 span { white-space:nowrap; font-family:var(--mono); font-weight:500; margin-left:2px }
.measured { color:var(--sub); font-size:14px; justify-content:flex-start }
.measured .num { font-size:16px; font-weight:600; color:var(--ink) }
.test-columns { display:grid; grid-template-columns:minmax(0,1fr) 19% 19% 18%; text-align:right; align-items:center; column-gap:5px }
.test-columns > *:first-child { text-align:left }
.test-labels { margin-top:22px; padding:0 0 6px; font-size:13px; color:var(--sub); border-bottom:1px solid var(--faint) }
.test-line { padding-top:16px }
.test-line .num { font-size:16px; letter-spacing:-.02em }
.reading-median .num { color:var(--color); font-weight:600 }
.reading-name { font-size:16px; letter-spacing:-.01em }
.conclusion { display:inline-flex; align-items:center; justify-content:center; justify-self:end; gap:4px; border-radius:4px; padding:4px 8px; min-width:68px; font-size:14px; line-height:1.26 }
.conclusion .icon { width:15px; height:15px }
.pass { color:var(--good); background:var(--good-bg) }
.fail { color:var(--bad); background:var(--bad-bg) }
.rail,.ticks { position:relative; margin-inline:12px }
.rail { height:42px; margin-top:6px }
.rail > * { position:absolute; top:50%; transform:translate(-50%,-50%) }
.rail .rail-line { width:100%; height:1px; left:50%; background:var(--zero) }
.within { height:25px; border-inline:1px solid var(--zone-line); background:var(--shade) }
.r-tick { height:9px; width:1px; background:var(--zero) }
.target { height:37px; width:2px; background:var(--ink) }
.reading { width:15px; height:15px; border-radius:50%; border:2px solid var(--paper); background:var(--color); box-shadow:0 0 0 1px var(--color) }
.ticks { font:400 13px/1 var(--mono); height:19px; color:var(--sub) }
.ticks span { position:absolute; transform:translateX(-50%) }
.axis-label { text-align:center; font-size:14px; margin-top:1px; font-weight:500 }
.fraction,.endpoints { margin-top:20px; font-size:16px; line-height:1.45; letter-spacing:-.006em; text-wrap:pretty }
.fraction strong { color:var(--amber); white-space:nowrap }
.control-note { background:var(--elev); margin-top:26px; display:flex; align-items:center; padding:20px 24px; gap:28px; border-radius:5px }
.control-stat { display:flex; flex-direction:column; font-size:15px; font-weight:500; gap:4px; flex:none }
.control-stat strong { font-size:26px; letter-spacing:-.04em; line-height:1.15; font-weight:500 }
.explanation { font-size:15px; line-height:1.55; border-left:1px solid var(--rule); padding-left:28px }
.ctrl-title { gap:12px; flex-wrap:wrap }
.ctrl-title .rho { font:500 15px var(--mono) }
.fresh-key { margin-top:12px }
.fresh-key .test-key { font-size:14px; gap:6px 14px }
.half-test { margin-top:21px; padding-top:19px; border-top:1px solid var(--rule) }
.fresh-values { display:grid; grid-template-columns:1.18fr 1.12fr 1fr auto; gap:8px; margin-top:17px; align-items:end }
.fresh-values div { display:flex; flex-direction:column; gap:2px }
.fresh-values div>span { color:var(--sub); font-size:14px }
.fresh-values strong .num { font-size:19px; color:var(--color,var(--ink)); font-weight:500; letter-spacing:-.035em }
.fresh-values .conclusion { margin-bottom:2px }
.ctrl-data { padding:19px 0 17px; border-bottom:1px solid var(--faint); gap:10px; flex-wrap:wrap }
.ctrl-data .stepper { gap:14px }
.ctrl-data .step-label { font-size:16px }
.ctrl-data .gen { font-size:17px }
.ctrl-values { flex-direction:column; align-items:flex-end; gap:4px }
.fresh-median { display:flex; align-items:baseline; color:var(--sub); gap:8px; font-size:13px }
.ctrl-values .read-value { font-size:26px }
.ctrl-values .read-span { gap:6px }
.ctrl-values .interval { font-size:13px }
.fresh-control .plot { height:clamp(218px,29svh,278px) }
.fresh-control .plot-heading { margin-top:16px }
.fresh-control .plot-caption { display:none }
.endpoints { color:var(--sub); font-size:15px; margin-top:18px }
.endpoints strong { color:var(--ink); font-family:var(--mono); font-size:.98em }

@media (max-height:810px) {
  .figure { --top-gap:19px }
  h1 { font-size:clamp(29px,3.7cqi,40px); margin-top:13px }
  [role=tablist] { margin-top:15px }
  [role=tab] { padding-block:10px 12px }
  .plot-heading { margin-top:17px }
  .plot { height:clamp(275px,40svh,325px) }
  .measure { padding-block:9px; gap:4px }
  .ledger { padding-top:10px }
  footer { margin-top:18px; padding-top:12px }
  .section-header { margin-bottom:20px }
  .control-note { margin-top:19px; padding-block:14px }
  .test-line { padding-top:11px }
  .fraction,.endpoints { margin-top:14px }
  .half-test { margin-top:14px; padding-top:14px }
  .fresh-values { margin-top:12px }
  .ctrl-data { padding-block:15px }
}
@container amplifier (max-width:1000px) {
  .toolbar,.arm { gap:10px }
  .switch button { min-width:49px; padding-inline:12px }
  .views button { padding-inline:10px }
  .arm-heading { flex-direction:column; gap:5px }
  .test-columns { grid-template-columns:minmax(0,1fr) 18.5% 18.5% 19%; gap:3px }
  .test-line .num,.reading-name { font-size:15px }
  .reading-name { gap:6px }
  .fresh-values strong .num { font-size:17px }
  .fresh-values div>span,.fresh-key .test-key { font-size:13px }
  .ctrl-data { gap:15px }
  .ctrl-data .stepper { width:100% }
  .ctrl-values { flex-direction:row; gap:12px; width:100%; align-items:baseline }
  .ctrl-values .read-value { font-size:23px }
  .arm .rho { display:none }
}
@container amplifier (max-width:845px) {
  .paths { grid-template-columns:1fr; grid-template-areas:"tools" "nav" "plot" "ledger" }
  .ledger,.path-nav { padding:0; border:0 }
  .toolbar { gap:12px }
  .arm .rho { display:inline }
  .path-nav { padding-top:12px }
  .plot-heading { margin-top:12px }
  .paths .plot { height:clamp(266px,38svh,346px) }
  .plot-caption { display:none }
  .ledger { padding-top:16px }
  .ledger-head,.measure {
    display:grid; grid-template-columns:1fr 19% 33%; align-items:center;
    gap:8px; text-align:right; padding:9px 0;
  }
  .ledger-head { color:var(--sub); font-size:13px; padding:0 0 5px }
  .ledger-head span:first-child,.measure-name { text-align:left }
  .measure-name { gap:8px }
  .measure-name .formula { margin-left:0 }
  .read-value { font-weight:500; font-size:19px }
  .read-span { justify-content:flex-end }
  .interval { font-size:16px }
  .half-label { display:none }
}
@container amplifier (max-width:845px) and (min-width:690px) {
  .figure { --gutter:18px }
  .section-header { margin-bottom:20px }
  .test-key,.fresh-key .test-key { font-size:13px; gap:6px 16px }
  .arm-heading h3 { font-size:17px }
  .fresh-values div>span,.test-labels { font-size:12px }
  .fresh-values strong .num { font-size:16px }
  .test-line .num { font-size:14px }
  .reading-name { font-size:14px; gap:6px }
  .conclusion { min-width:55px; font-size:13px; padding:4px; gap:2px }
  .fresh-values { gap:6px }
  .fraction,.endpoints { font-size:15px }
  .control-note { padding:16px 18px; gap:20px }
  .explanation { padding-left:20px; font-size:14px }
}
@container amplifier (max-width:689px) {
  .section-header { margin-bottom:20px }
  .test-arms,.fresh { grid-template-columns:1fr }
  .arm-test:first-child,.fresh-test { padding-right:0 }
  .arm-test+.arm-test,.fresh-control { margin-top:20px; padding:22px 0 0; border-left:0; border-top:1px solid var(--rule) }
  .arm-heading { flex-direction:row; gap:6px 14px }
  .test-line { padding-top:12px }
  .test-labels { margin-top:12px }
  .test-line .num,.reading-name { font-size:16px }
  .fraction,.endpoints { margin-top:13px; font-size:15px }
  .control-note { padding:17px 18px; gap:18px }
  .explanation { font-size:14px; padding-left:18px }
  .control-stat { font-size:14px }
  .fresh-values strong .num { font-size:19px }
  .fresh-values div>span,.fresh-key .test-key { font-size:14px }
  .ctrl-data .stepper,.ctrl-values { width:auto }
  .ctrl-data { padding:12px 0 }
  .ctrl-values { flex-direction:column; align-items:flex-end; gap:4px }
  .fresh-control .plot { height:240px }
  .half-test { margin-top:15px; padding-top:15px }
}
@container amplifier (max-width:650px) {
  .figure { --top-gap:18px }
  .mast { gap:10px; flex-wrap:wrap }
  .theme { margin-left:auto; height:34px; width:34px }
  .wordmark { gap:10px }
  .wordmark strong { font-size:17px }
  .wordmark span { font-size:11px; padding-left:10px; line-height:14px }
  .counts { font-size:13px; gap:8px }
  .counts b { font-size:13px }
  .counts span+span::before { margin-right:3px }
  h1 { font-size:clamp(28px,6.8cqi,34px); margin-top:15px; letter-spacing:-.036em }
  .subtitle { font-size:15px }
  [role=tablist] { justify-content:space-between; gap:12px; margin-top:15px }
  [role=tab] { font-size:15px; line-height:1.2; padding:12px 0; white-space:normal; text-align:left; justify-content:flex-start; gap:7px }
  [role=tab] .idx { display:none }
  .toolbar { gap:8px }
  .arm { font-size:14px; gap:8px }
  .switch button { padding:0 10px; min-width:45px; height:38px }
  .step-label { font-size:16px }
  .gen { font-size:17px }
  .interval-key,.test-key { font-size:13px; gap:6px 14px }
  .measure-name { font-size:15px }
  .measure-name .formula { display:none }
  .interval { font-size:14px }
  .read-value { font-size:17px }
  footer { flex-direction:column; gap:12px; margin-top:18px; padding-top:14px }
  .source,.source span { font-size:12px }
  .control-note { display:block }
  .control-stat { flex-direction:row; align-items:center; justify-content:space-between; gap:6px }
  .control-stat strong { font-size:21px }
  .explanation { border:none; margin-top:10px; padding:0 }
}
@container amplifier (max-width:510px) {
  header { display:flex; flex-direction:column; position:relative }
  .mast { display:contents }
  .theme { position:absolute; right:0; top:0 }
  .wordmark { height:34px }
  .counts { order:3; margin:11px 0 0; gap:12px }
  .counts span+span::before { margin-right:7px }
  .subtitle { font-size:14px }
  h1 { margin-top:13px; font-size:clamp(26px,7.8cqi,32px); line-height:1.1 }
  [role=tablist] { gap:4px; display:grid; grid-template-columns:.98fr 1.11fr .98fr }
  [role=tab] { display:block; font-size:15px; padding:8px 6px 10px 0; text-wrap:balance }
  .arm { display:contents }
  .arm > span { grid-column:1/-1 }
  .run { margin:0; font-size:12px }
  .plot-heading strong { display:flex; align-items:baseline; gap:5px }
  .toolbar { display:grid; grid-template-columns:auto auto; gap:7px 10px; justify-content:space-between; width:100%; font-size:14px }
  .switch button { font-size:14px; padding:0 9px; min-width:39px }
  .arm button span { font-size:13px }
  .views button { font-size:13px; gap:4px; padding-inline:8px }
  .views .icon { width:15px; height:15px }
  .path-nav { padding-top:11px }
  .plot-heading { margin:12px 0 4px; font-size:13px }
  .interval-key { gap:12px; font-size:12px }
  .interval-key span { gap:6px }
  .sample-band { height:14px; width:9px }
  .sample-dot { width:8px; height:8px }
  .paths .plot { height:clamp(245px,31svh,292px) }
  .drawing text { font-size:12px }
  .drawing .axis-title { font-size:13px }
  .ledger-head,.measure { grid-template-columns:1fr 19% 35%; gap:4px; padding-block:8px }
  .ledger-head { padding:0 0 5px; font-size:12px }
  .measure-name .long { display:none }
  .measure-name .short { display:inline }
  .measure-name { font-size:14px; gap:6px }
  .mark { width:8px; height:8px }
  .read-value { font-size:16px }
  .interval { font-size:14px }
  h3 { font-size:17px }
  .arm-heading { flex-direction:column; gap:5px }
  .measured { font-size:14px }
  .measured .num { font-size:15px }
  .section-header { margin-bottom:19px }
  .test-labels { margin-top:14px; font-size:12px }
  .test-columns { grid-template-columns:1fr 18% 18% 18%; gap:3px }
  .test-line .num { font-size:14px }
  .reading-name { font-size:14px; letter-spacing:-.017em; gap:5px }
  .conclusion { font-size:13px; gap:2px; min-width:55px; padding:3px 5px }
  .conclusion .icon { width:13px; height:13px }
  .test-key { font-size:13px; gap:7px 10px }
  .test-key span { gap:5px }
  .target-symbol { margin:0 3px }
  .zone-symbol { width:16px; height:12px }
  .rail { height:37px }
  .target { height:32px }
  .within { height:22px }
  .reading { width:13px; height:13px }
  .ticks { font-size:12px; height:16px }
  .axis-label { font-size:13px }
  .control-note { padding:14px }
  .fresh-key .test-key { font-size:13px }
  .fresh-values { gap:5px; margin-top:12px }
  .fresh-values strong .num { font-size:16px }
  .fresh-values div>span { font-size:13px }
  .ctrl-data .stepper,.ctrl-values { width:100% }
  .ctrl-values { flex-direction:row; align-items:baseline }
  .ctrl-data { gap:9px; flex-wrap:wrap }
  .ctrl-values { gap:5px }
  .fresh-median { gap:5px; font-size:12px }
}
@container amplifier (max-width:382px) {
  .run { display:none }
  .switch button { min-width:40px; padding-inline:8px }
  .arm button span { font-size:12px }
  .views button { min-width:44px; padding-inline:8px }
  .views .icon { display:block }
}
@container amplifier (max-width:345px) {
  .switch button { min-width:38px; padding-inline:7px; gap:4px }
  .views .icon { display:none }
  .views button { min-width:41px; padding-inline:7px }
  .measure-name,.reading-name { font-size:13px }
  .interval { font-size:12px }
  .read-value { font-size:14px }
  .test-columns { grid-template-columns:1fr 17% 17% 19%; gap:2px }
  .test-line .num { font-size:13px }
  .ctrl-values .read-value { font-size:19px }
  .fresh-values { grid-template-columns:1.15fr 1.3fr .85fr auto }
  .conclusion { min-width:48px; font-size:12px; padding:3px }
  .fresh-values div>span,.test-key { font-size:12px }
  .fresh-values strong .num { font-size:15px }
  .ctrl-values .read-span { font-size:12px }
  .control-note { padding:12px }
  .control-stat { font-size:13px }
  .control-stat strong { font-size:18px }
  .stepper { gap:5px }
  .ctrl-title { gap:6px }
  .ctrl-title .rho { font-size:14px }
  .ctrl-values .read-value { font-size:19px }
}
@container amplifier (max-width:308px) {
  .test-line .mark,.measure-name .mark { display:none }
  .views button { min-width:40px; padding-inline:5px }
  .measure-name,.reading-name { font-size:12px }
  .interval,.test-line .num { font-size:11px }
  .read-value { font-size:13px }
  .ctrl-values { flex-wrap:wrap }
  .arm button span { font-size:11px }
  .source,.source span { font-size:11px }
  .interval-key { gap:8px; font-size:11px }
}
@media print {
  .figure { print-color-adjust:exact; -webkit-print-color-adjust:exact }
  .theme,.arrows,.plot-caption,.guide,summary { display:none }
  .arm-test,.fresh-test,.fresh-control,.paths { break-inside:avoid }
}
`;

  const {header, design, tier_1_frozen: frozen, tier_2_corrected: corrected, tier_3_fresh: fresh} = data;
  const arms = design.nominal_rho_values.map(rho => rho.toFixed(1));
  const tested = arms.filter(key => Object.hasOwn(frozen.arms, key));
  const control = arms[0];
  const controlRows = fresh.control_arm_background;
  const first = controlRows.find(row => row.generation === 1);
  const last = controlRows[controlRows.length - 1];
  const measures = [
    {key:'V',    color:'blue',  name:'Total score variance', short:'Total', sym:'<i>V</i>'},
    {key:'V_A',  color:'green', name:'Allelic part', short:'Allelic', sym:'<i>V</i><sub>A</sub>'},
    {key:'V_LD', color:'amber', name:'Disequilibrium part', short:'Disequilibrium', sym:'<i>V</i><sub>LD</sub>'}
  ];
  const background = {key:'V_LD_over_V_A0', color:'green', name:'Control ratio'};
  const [total, allelic, diseq] = measures;
  const frozenFormula = `${diseq.sym}(1) / ${allelic.sym}(0)`;
  const dOne = '<i>D</i>(1)';
  const tabs = ['Variance paths','Generation 1 test','Half prediction'];
  const num = (n, digits=4) => n.toFixed(digits).replace('-', '−');
  const range = pair => pair.map(n => num(n)).join(' to ');
  const numTag = n => `<span class="num" title="${n}">${num(n)}</span>`;
  const symbol = name => `<svg aria-hidden="true" class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8">${{
    prev:'<path d="m15 5-7 7 7 7"/>',
    next:'<path d="m9 5 7 7-7 7"/>',
    dark:'<path d="M20.6 14.2A9 9 0 0 1 9.8 3.4a9 9 0 1 0 10.8 10.8Z"/>',
    light:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.4 1.4m11.2 11.2L19 19M5 19l1.4-1.4M17.6 6.4 19 5"/>',
    angled:'<path d="m12 2 9 5v10l-9 5-9-5V7zM3 7l9 5 9-5M12 12v10"/>',
    flat:'<path d="M4 3v17h17M8 13v3m5-8v8m5-12v12"/>',
    pass:'<path d="m4.5 12.7 5 5 10-11" stroke-width="2.8"/>',
    fail:'<path d="m6 6 12 12M6 18 18 6" stroke-width="2.8"/>',
    info:'<circle cx="12" cy="12" r="9"/><path d="M12 11v5m0-9v.3" stroke-width="2.2"/>',
    more:'<path d="m6 9 6 6 6-6"/>'
  }[name]}</svg>`;

  function navigation() {
    const [title, subtitle] = header.study.split(': ');
    return `<header>
      <div class="mast">
        <div class="wordmark"><strong>CORG</strong><span>Research</span></div>
        <div class="counts"><span><b>${design.founders_diploid}</b> founders</span><span><b>${design.replicates_per_arm}</b> replicates per arm</span></div>
        <button type="button" class="theme icon-button" data-action="theme" aria-label="Switch appearance"></button>
      </div>
      <h1>${title}</h1>
      <p class="subtitle">${subtitle[0].toUpperCase()+subtitle.slice(1)}.</p>
    </header>
    <div role="tablist" aria-label="Study analysis">
      ${tabs.map((label, index)=>`<button type="button" id="tab-${index}" data-tab="${index}" role="tab" aria-controls="analysis"><span aria-hidden="true" class="idx">0${index+1}</span><span>${label}</span></button>`).join('')}
    </div>
    <section id="analysis" role="tabpanel" tabindex="0"></section>
    <footer>
      <details>
        <summary>${symbol('info')}How to read this figure ${symbol('more')}</summary>
        <div class="guide"></div>
      </details>
      <div class="source">Concept DOI <span>${header.concept_doi}</span></div>
    </footer>
    <div role="status" class="sr" aria-live="polite" aria-atomic="true"></div>`;
  }

  function guide(scene) {
    const arm = `The mating arm (ρ) is the target mate correlation for the run. The measured (realized) mate correlation comes from the scores of the parents actually paired in that generation.`;
    const parts = `Total score variance (${total.sym}) is the sum of the allelic part (${allelic.sym}) and the disequilibrium part (${diseq.sym}) in each replicate. The figure shows their separate medians, which need not add up exactly.`;
    const adjusted = `To get the drift-corrected ratio ${dOne}, the study subtracts the control’s generation 1 disequilibrium part from the arm’s in each replicate and divides by that replicate’s founder allelic variance. The figure shows the median of those ratios.`;
    const pages = [
      [`These paths come from the pre-registered run. ${arm} The control arm is ρ = ${control}.`,
       parts,
       'Each band extends from the lower to the upper quartile. In 3D, the three rows run from total variance at the back to disequilibrium at the front. Choose Flat to compare the heights on one plane. Select a generation or focus the plot and use the arrow keys. Home and End jump to the first and last generations.'],
      [`${arm} Both readings use the same replicates and the same measured correlation in each arm.`,
       `The frozen ratio, ${frozenFormula}, divides the generation 1 disequilibrium part by the founder allelic variance. ${adjusted}`,
       'The gap is the absolute difference between the median reading and the measured mate correlation. The results refer only to the generation 1 test.'],
      [`${arm} The fresh run used new replicates. The prediction is half the measured generation 1 mate correlation for that run.`,
       adjusted,
       'The control ratio divides the control’s disequilibrium part at each generation by the founder allelic variance. Its bands run from the lower to the upper quartile. Stepping through this background leaves the generation 1 test fixed.']
    ];
    return pages[scene].map(s=>`<p>${s}</p>`).join('');
  }

  const steps = context => `<div class="stepper">
    <span class="step-label">Generation <b class="gen"></b></span>
    <div class="arrows">
      <button type="button" class="icon-button" data-step="-1" aria-label="Previous ${context}generation" title="Previous generation">${symbol('prev')}</button>
      <button type="button" class="icon-button" data-step="1" aria-label="Next ${context}generation" title="Next generation">${symbol('next')}</button>
    </div>
  </div>`;

  const intervalLegend = `<div class="interval-key"><span><b class="sample-dot"></b>Median</span><span><b class="sample-band"></b>Middle half</span></div>`;
  const scenePlot = isControl => `<div class="plot-wrap">
    <div class="plot-heading"><strong>${isControl?'Control ratio':'Score variance <span class="run">· Frozen run</span>'}</strong>${intervalLegend}</div>
    <div class="plot" tabindex="0" role="slider" aria-orientation="horizontal" aria-label="${isControl?'Fresh control generation':'Frozen run generation'}" aria-describedby="plot-help">
      <svg class="drawing" aria-hidden="true" xmlns="http://www.w3.org/2000/svg"></svg>
    </div>
    <div class="plot-caption" id="plot-help"><span class="depth-help"></span>Select a generation on the plot or use the arrows.</div>
  </div>`;

  function pathScene(state) {
    return `<div class="paths">
      <div class="path-tools">
        <div class="toolbar">
          <div class="arm">
            <span>Mating arm <span class="rho">(ρ)</span></span>
            <div class="switch" role="group" aria-label="Mating arm">
              ${arms.map(key=>`<button type="button" data-arm="${key}" aria-label="${key}${key===control?' control':''}" aria-pressed="${key===state.arm}">${key}${key===control?' <span>control</span>':''}</button>`).join('')}
            </div>
          </div>
          <div class="switch views" role="group" aria-label="View of variance paths">
            <button type="button" data-depth="0" aria-label="Flat view" title="Compare heights on a common plane" aria-pressed="${!state.depth}">${symbol('flat')}Flat</button>
            <button type="button" data-depth="1" aria-label="3D view" title="Show the measures in three rows" aria-pressed="${state.depth}">${symbol('angled')}3D</button>
          </div>
        </div>
      </div>
      <div class="path-nav">${steps('')}</div>
      ${scenePlot(false)}
      <div class="ledger">
        <div class="ledger-head"><span>Measure</span><span>Median</span><span>Middle half</span></div>
        ${measures.map(m=>`<div class="measure ${m.color}" data-key="${m.key}">
          <div class="measure-name"><span class="mark"></span><span class="long">${m.name}</span><span class="short">${m.short}</span><span class="formula">${m.sym}</span></div>
          <strong class="read-value"></strong>
          <div class="read-span"><span class="half-label">Middle half</span><span class="interval"></span></div>
        </div>`).join('')}
      </div>
    </div>`;
  }

  const result = pass => `<strong class="conclusion ${pass?'pass':'fail'}">${symbol(pass?'pass':'fail')}${pass?'Pass':'Fail'}</strong>`;
  const bandsKey = (target,tol) => `<div class="test-key">
    <span><b class="target-symbol"></b>${target}</span>
    <span><b class="zone-symbol"></b>Tolerance ±${num(tol,2)}</span>
  </div>`;

  // Each test has one measured point, one prediction and one recorded tolerance.
  // The band uses the tolerance as a width. No endpoints are stored as observations.
  // The two test scenes have independent coordinate scales.
  function comparison(reading,target,tol,kind,scale,axis,caption) {
    const pos = v => (100*v/scale)+'%';
    const ticks = Array.from({length: Math.round(scale/tol)+1}, (_,i)=>i*tol);
    return `<div class="rail ${kind}" data-observed="${reading}" data-target="${target}" data-tolerance="${tol}" aria-hidden="true">
      <div class="rail-line"></div>
      <div class="within" style="left:${pos(target)};width:${pos(2*tol)}"></div>
      ${ticks.map(v=>`<span class="r-tick" style="left:${pos(v)}"></span>`).join('')}
      <div class="target" style="left:${pos(target)}"></div>
      <span class="reading" style="left:${pos(reading)}"></span>
    </div>${axis?`<div class="ticks" aria-hidden="true">${ticks.map(v=>`<span style="left:${pos(v)}">${num(v,1)}</span>`).join('')}</div><div class="axis-label">${caption}</div>`:''}`;
  }

  function armHeading(key, observed) {
    return `<div class="arm-heading"><h3>Mating arm <span>ρ = ${key}</span></h3><div class="measured"><span>Measured mate correlation</span> ${numTag(observed)}</div></div>`;
  }

  function firstTest(key) {
    const a=frozen.arms[key], b=corrected.arms[key].condition_i_corrected;
    const types=[
      {label:'Frozen ratio',c:'blue',reading:a.ld_ratio_gen1_median,target:a.realized_rho_gen1_median,record:a.condition_i},
      {label:'Drift-corrected',c:'amber',reading:b.median_D_gen1,target:b.median_realized_rho_gen1,record:b}
    ];
    const max=design.nominal_rho_values.at(-1);
    return `<article class="arm-test">
      ${armHeading(key, a.realized_rho_gen1_median)}
      <div class="test-columns test-labels" aria-hidden="true"><span>Reading</span><span>Median</span><span>Gap</span><span>Result</span></div>
      ${types.map((t,i)=>`<div class="test-line ${t.c}">
        <div class="test-columns">
          <strong class="reading-name"><b class="mark"></b>${t.label}</strong>
          <span class="reading-median"><span class="sr">Median </span>${numTag(t.reading)}</span>
          <span><span class="sr">Absolute gap </span>${numTag(t.record.abs_deviation)}</span>
          ${result(t.record.pass)}
        </div>
        ${comparison(t.reading,t.target,t.record.tolerance,t.c,max,i===1,'Ratio or mate correlation')}
      </div>`).join('')}
      <p class="fraction">The corrected ratio is <strong title="${b.fraction_of_realized_rho}">${num(b.fraction_of_realized_rho,2)} times</strong> the measured mate correlation.</p>
    </article>`;
  }

  function testScene() {
    const base=corrected.control_arm_background.find(r=>r.generation===1).median_V_LD_over_V_A0;
    return `<div class="tests">
      <div class="section-header">
        <h2>Two readings of the same replicates</h2>
        ${bandsKey('Measured mate correlation',frozen.arms[tested[0]].condition_i.tolerance)}
      </div>
      <div class="test-arms">${tested.map(firstTest).join('')}</div>
      <div class="control-note">
        <div class="control-stat"><span>Control background <span class="rho">(ρ = ${control})</span></span><strong title="${base}">${num(base)}</strong></div>
        <div class="explanation">The frozen ratio is ${frozenFormula}. To get ${dOne}, the study subtracts the control’s generation 1 disequilibrium part in each replicate before dividing by founder allelic variance and taking the median.</div>
      </div>
    </div>`;
  }

  function halfTest(key) {
    const row = fresh.arms[key].condition_i_tier3;
    const scale = Math.ceil((Math.max(...tested.map(k=>fresh.arms[k].condition_i_tier3.half_prediction))+row.tolerance)/row.tolerance)*row.tolerance;
    return `<article class="half-test">
      ${armHeading(key, row.median_realized_rho_gen1)}
      <div class="fresh-values">
        <div><span>Half prediction</span><strong>${numTag(row.half_prediction)}</strong></div>
        <div class="amber"><span>Corrected ${dOne}</span><strong>${numTag(row.median_D_gen1)}</strong></div>
        <div><span>Gap</span><strong>${numTag(row.abs_deviation)}</strong></div>
        ${result(row.pass)}
      </div>
      ${comparison(row.median_D_gen1,row.half_prediction,row.tolerance,'amber',scale,true,'Corrected ratio or half prediction')}
    </article>`;
  }

  function freshScene() {
    const tol = fresh.arms[tested[0]].condition_i_tier3.tolerance;
    return `<div class="fresh">
      <section class="fresh-test">
        <h2>Generation 1 on fresh replicates</h2>
        <div class="fresh-key">${bandsKey('Half the measured mate correlation',tol)}</div>
        ${tested.map(halfTest).join('')}
      </section>
      <section class="fresh-control">
        <div class="ctrl-title"><h2>Fresh control background</h2><span class="rho">ρ = ${control}</span></div>
        <div class="ctrl-data">
          ${steps('control ')}
          <div class="ctrl-values green">
            <div class="fresh-median">Median <strong class="read-value"></strong></div>
            <span class="read-span">Middle half <span class="interval"></span></span>
          </div>
        </div>
        ${scenePlot(true)}
        <p class="endpoints">The median control ratio rises from <strong>${num(first.median_V_LD_over_V_A0)}</strong> at generation ${first.generation} to <strong>${num(last.median_V_LD_over_V_A0)}</strong> at generation ${last.generation}.</p>
      </section>
    </div>`;
  }


  /* Orthographic chart. The oblique view assigns the three measures to parallel
   * rows. Flat view keeps the same horizontal separation but removes depth.
   * Only grid lines cross generation boundaries. Each data glyph stands alone.
   */
  function draw(svg, rows, active, isFresh, depth) {
    const {width:w,height:h}=svg.getBoundingClientRect();
    if (w<1 || h<1) return;
    const series = isFresh ? [background] : measures;
    const angled = depth && !isFresh;
    const rowLeft = isFresh ? 34 : w<460 ? 19 : 30;
    const rowRight = w<460 ? 3 : 10;
    const step = (w-rowLeft-rowRight)/rows.length;
    const span = isFresh ? 0 : step*.28;
    const top = 12;
    const floor = h-65;
    const rise = angled ? Math.min(24,step*.32,(floor-top)*.078) : 0;
    const chartHeight=floor-top-rise*2;
    const tickStep = isFresh ? .2 : 1;
    // Fixed across all three frozen arms, even when viewing a smaller range.
    const maxValue = isFresh ?
      Math.max(...rows.map(r=>r.iqr_V_LD_over_V_A0[1])) :
      Math.max(...Object.values(frozen.by_arm_trajectories).flatMap(a=>a.trajectory.flatMap(t=>measures.map(m=>t['iqr_'+m.key][1]))));
    const topTick = Math.ceil(maxValue/tickStep);
    const x = (i,z=1) => rowLeft + (i+.5)*step + (z-1)*span;
    const y = (v,z=0) => top + (1-v/(topTick*tickStep))*chartHeight + z*rise;
    const left = rowLeft + (angled?step*.09:0), right = w-rowRight - (angled?step*.65:0);
    const skew=angled?span*2:0;
    const bandWidth = isFresh?Math.min(22,step*.49):Math.min(17,step*.215);
    const radius = isFresh?Math.min(6.2,step*.195):Math.min(5.7,step*.099);
    const line = (x1,y1,x2,y2,cls='grid')=>`<line class="${cls}" x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}"/>`;
    const box = (x,y,width,height,cls,rx=0)=>`<rect class="${cls}" x="${x}" y="${y}" width="${width}" height="${height}" rx="${rx}"/>`;
    const text = (x,y,t,cls,anchor='middle')=>`<text class="${cls}" x="${x}" y="${y}" text-anchor="${anchor}" dominant-baseline="central">${t}</text>`;
    const side = (x1,x2,v0,v1,cls)=>`<path d="M ${x1} ${y(v0)} H ${x2} L ${x2+skew} ${y(v1,2)} H ${x1+skew} Z" class="${cls}"/>`;
    const n = rows.findIndex(r=>r.generation===active);
    const selectedX = x(n);
    let html = `<defs>
      <radialGradient id="shine" cx="32%" cy="22%" r="82%">
        <stop offset="0" stop-color="#fff" stop-opacity=".65"/>
        <stop offset=".46" stop-color="#fff" stop-opacity="0"/>
        <stop offset=".78" stop-color="#09122d" stop-opacity=".045"/>
        <stop offset="1" stop-color="#06122b" stop-opacity=".34"/>
      </radialGradient>
    </defs>`;
    if (angled) {
      html+=side(left,right,0,0,'base');
      html+=`<path d="M ${left} ${top} l ${skew} ${2*rise} V ${floor} l ${-skew} ${-2*rise} Z" class="wall"/>`;
      html+=line(left,top,left+skew,top+2*rise,'edge');
      html+=line(left+skew,top+2*rise,left+skew,floor,'edge');
      html+=line(left+skew,floor,right+skew,floor,'edge');
      html+=line(right, y(0),right+skew, floor,'edge');
      for(let i=0;i<rows.length;i++) html+=line(x(i,0),y(0),x(i,2),floor,'floor-grid');
      html+=line(left+span,y(0,1),right+span,y(0,1),'floor-grid');
    }
    const hiWidth = step*(isFresh ? .81 : .89);
    const clipTop=top-6;
    html+=box(selectedX-hiWidth/2,clipTop,hiWidth,floor-clipTop+11,'column-glow',5);
    for(let i=0;i<=topTick;i++){
      const v=i*tickStep, yy=y(v);
      html+=line(left,yy,right,yy,i===0?'zero':'grid');
      if(angled) {
        html+=line(left,yy,left+skew,y(v,2),'edge');
        html+=line(selectedX-span,yy,selectedX+span,y(v,2),'slice');
      }
      html+=text(rowLeft-(w<460?6:10),yy,isFresh?num(v,1):num(v,0),'scale','end');
    }
    html+=line(left,y(0),left,top,'edge');
    rows.forEach((row, idx)=>{
      const selected = idx===n;
      const tx=x(idx);
      html+=`<g class="column${selected?' chosen':''}" data-generation="${row.generation}">`;
      html+=box(tx-step*.5,top-6,step,h-top-20,'pick');
      if(!selected) html+=box(tx-hiWidth/2,clipTop,hiWidth,floor-clipTop+11,'hover-zone',5);
      if(!angled) html+=line(tx,top,tx,floor,'v-grid');
      for(const [z,m] of series.entries()){
        const cx=x(idx,z);
        const med=row['median_'+m.key], [lo,hi]=row['iqr_'+m.key];
        const a=y(hi,z), b=y(lo,z), cy=y(med,z);
        const half=bandWidth/2, r=radius*(selected?1.06:1);
        const tip=`Generation ${row.generation} · ${m.name} · Median ${num(med)} · Middle half ${range([lo,hi])}`;
        html+=`<g class="data-mark ${m.color}" data-measure="${m.key}" data-median="${med}" data-low="${lo}" data-high="${hi}"><title>${tip}</title>`;
        html+=box(cx-half,a,bandWidth,b-a,'quartile');
        if(angled) {
          const ry=Math.min(half*.30,(b-a)*.11);
          html+=`<ellipse cx="${cx}" cy="${a}" rx="${half}" ry="${ry}" class="cap"/>
            <ellipse cx="${cx}" cy="${b}" rx="${half}" ry="${ry}" class="cap"/>
            <rect x="${cx-half*.60}" y="${a}" width="${half*.48}" height="${b-a}" class="glint"/>`;
        } else {
          html+=line(cx-half,a,cx+half,a,'whisker')+line(cx-half,b,cx+half,b,'whisker');
        }
        if(selected) html+=`<circle class="ring" cx="${cx}" cy="${cy}" r="${r+Math.min(2.5,step*.03)}"/>`;
        html+=`<circle class="bead" cx="${cx}" cy="${cy}" r="${r}" stroke-width="${Math.min(1.5,r*.235)}"/>`;
        if(angled) html+=`<circle cx="${cx}" cy="${cy}" r="${r*.90}" fill="url(#shine)"/>`;
        html+='</g>';
      }
      const labelY=h-39;
      const size=Math.min(28,step*.94);
      if(selected) html+=box(tx-size/2,labelY-12,size,24,'active-label',4);
      html+=text(tx,labelY,row.generation,selected?'chosen-num':'scale');
      html+='</g>';
    });
    html+=text(rowLeft+rows.length*step/2,h-10,'Generation','axis-title');
    svg.setAttribute('viewBox',`0 0 ${w} ${h}`);
    svg.innerHTML=html;
  }


  function mount(host) {
    if(host.hasAttribute('data-ready') || host.shadowRoot) return;
    const root = host.attachShadow({mode:'open'});
    const standalone = host.hasAttribute('data-standalone');
    const state = {scene:0, arm:arms.at(-1), depth:false, pathGen:design.generations, freshGen:first.generation};
    root.innerHTML = `<style>${css}</style><div class="figure">${navigation()}</div>`;
    const $ = selector => root.querySelector(selector);
    const all = selector => [...root.querySelectorAll(selector)];
    const panel = $('#analysis');
    const status = $('[role=status]');
    const scheme = window.matchMedia('(prefers-color-scheme: dark)');
    let manual = null, observer, pointer;
    function appearance(){
      const themeHost = host.closest('[data-theme="dark"], [data-theme="light"], .dark, .light');
      const siteSwitch = document.querySelector('input[type="checkbox"]#theme');
      const site = themeHost ? themeHost.getAttribute('data-theme') || (themeHost.classList.contains('dark')?'dark':'light') :
        siteSwitch ? (siteSwitch.checked?'dark':'light') : null;
      const theme=manual || site || (scheme.matches?'dark':'light');
      $('.figure').dataset.appearance=theme;
      if(standalone) document.documentElement.dataset.appearance=theme;
      const next = theme==='dark'?'light':'dark';
      const button = $('.theme');
      button.innerHTML = symbol(next);
      button.title = `Use ${next} appearance`;
      button.setAttribute('aria-label',button.title);
    }
    scheme.addEventListener('change',appearance);
    if(!standalone) {
      const watcher = new MutationObserver(appearance);
      for(let p=host;p;p=p.parentElement) watcher.observe(p,{attributes:true,attributeFilter:['data-theme','class']});
      document.querySelector('input[type="checkbox"]#theme')?.addEventListener('change',appearance);
    }
    appearance();

    const currentRows = () => state.scene===2 ? controlRows : frozen.by_arm_trajectories[state.arm].trajectory;
    const currentGen = () => state.scene===2 ? state.freshGen : state.pathGen;
    function redraw(){
      const svg=$('.drawing');
      if(svg) draw(svg,currentRows(),currentGen(),state.scene===2,state.depth);
    }
    function update(announce=true){
      const rows=currentRows(), active=currentGen(), row=rows.find(r=>r.generation===active);
      const freshView=state.scene===2;
      const plot=$('.plot');
      $('.depth-help').textContent = !freshView && state.depth ? 'The rows run from total at the back to disequilibrium at the front. ' : '';
      $('.gen').textContent=active;
      $('[data-step="-1"]').disabled = row === rows[0];
      $('[data-step="1"]').disabled = row === rows.at(-1);
      for(const b of all('[data-arm]')) b.setAttribute('aria-pressed',b.dataset.arm===state.arm);
      for(const b of all('[data-depth]')) b.setAttribute('aria-pressed',Boolean(+b.dataset.depth)===state.depth);
      const readings=[];
      for(const m of (freshView?[background]:measures)){
        const element = freshView ? $('.ctrl-values') : $(`[data-key="${m.key}"]`);
        const med=row['median_'+m.key], quartiles=row['iqr_'+m.key];
        const value=element.querySelector('.read-value'), span=element.querySelector('.interval');
        value.textContent=num(med);
        value.title=String(med);
        span.textContent=range(quartiles);
        span.title=quartiles.join(' to ');
        readings.push(`${m.name} ${num(med)}, middle half ${num(quartiles[0])} to ${num(quartiles[1])}`);
      }
      const spoken = `${freshView?'Fresh control':'Mating arm '+state.arm}, generation ${active}. ${readings.join('. ')}.`;
      plot.setAttribute('aria-valuemin',rows[0].generation);
      plot.setAttribute('aria-valuemax',rows.at(-1).generation);
      plot.setAttribute('aria-valuenow',active);
      plot.setAttribute('aria-valuetext',spoken);
      if(announce && root.activeElement!==plot) status.textContent=spoken;
      redraw();
    }

    function selectGen(gen) {
      if(gen===currentGen() || !currentRows().some(r=>r.generation===gen)) return;
      if(state.scene===2) state.freshGen=gen;
      else state.pathGen=gen;
      update();
    }
    function offset(by){
      const rows=currentRows(), i=rows.findIndex(r=>r.generation===currentGen());
      if(rows[i+by]) selectGen(rows[i+by].generation);
    }
    function selectScene(idx) {
      state.scene=idx;
      status.textContent='';
      const buttons=all('[role=tab]');
      buttons.forEach((t,i)=>{
        t.setAttribute('aria-selected',i===idx);
        t.tabIndex=i===idx?0:-1;
      });
      panel.setAttribute('aria-labelledby',buttons[idx].id);
      if(observer) observer.disconnect();
      panel.innerHTML = idx===0 ? pathScene(state) : idx===1 ? testScene() : freshScene();
      $('.guide').innerHTML=guide(idx);
      if(idx===1) return;
      update(false);
      if('ResizeObserver' in window) {
        observer=new ResizeObserver(redraw);
        observer.observe($('.plot'));
      }
    }
    root.addEventListener('click',e=>{
      const b=e.target.closest('button');
      if(!b || b.disabled) return;
      const d=b.dataset;
      if(d.action==='theme'){
        manual=$('.figure').dataset.appearance==='dark'?'light':'dark';
        appearance();
      } else if('tab' in d) {
        if(+d.tab!==state.scene) selectScene(+d.tab);
      } else if('arm' in d) {
        state.arm=d.arm;
        update();
      } else if('depth' in d) {
        state.depth=!!+d.depth;
        update(false);
      } else if('step' in d) {
        offset(+d.step);
        if(b.disabled && e.detail===0) $('.plot').focus({preventScroll:true});
      }
    });

    root.addEventListener('keydown', e=>{
      if(e.altKey || e.metaKey || e.ctrlKey) return;
      if(e.target.matches('[role=tab]')){
        const go={ArrowRight:(state.scene+1)%tabs.length,ArrowLeft:(state.scene+tabs.length-1)%tabs.length,Home:0,End:tabs.length-1};
        if(!Object.hasOwn(go,e.key)) return;
        e.preventDefault();
        selectScene(go[e.key]);
        $(`#tab-${state.scene}`).focus();
        return;
      }
      if(!e.target.closest('.plot,.stepper')) return;
      const rows=currentRows();
      switch(e.key) {
        case 'Home': selectGen(rows[0].generation); break;
        case 'End': selectGen(rows.at(-1).generation); break;
        case 'ArrowLeft': case 'ArrowDown': case 'PageDown': offset(-1); break;
        case 'ArrowRight': case 'ArrowUp': case 'PageUp': offset(1); break;
        default: return;
      }
      e.preventDefault();
      if(e.target.closest('button')?.disabled) $('.plot').focus({preventScroll:true});
    });
    function pick(event,plot) {
      // Hit regions are the eleven discrete columns. Never synthesize a row.
      const hits=plot.querySelectorAll('.pick');
      const hit=[...hits].find(p=>event.clientX<p.getBoundingClientRect().right) || hits[hits.length-1];
      if(hit) selectGen(Number(hit.parentElement.dataset.generation));
    }
    panel.addEventListener('pointerdown',e=>{
      const graph=e.target.closest('.plot');
      if(!graph || !e.isPrimary || e.button!==0) return;
      pointer=e.pointerId;
      graph.setPointerCapture(pointer);
      graph.focus({preventScroll:true});
      pick(e,graph);
    });
    panel.addEventListener('pointermove',e=>{
      const graph=e.target.closest('.plot');
      if(graph && e.pointerId===pointer && graph.hasPointerCapture(pointer)) pick(e,graph);
    });
    panel.addEventListener('lostpointercapture',()=>{pointer=undefined;});
    if(!('ResizeObserver' in window)) window.addEventListener('resize',redraw);
    window.addEventListener('beforeprint',redraw);
    window.addEventListener('afterprint',redraw);
    selectScene(0);
    host.setAttribute('data-ready','');
  }

  function init(){
    document.querySelectorAll('[data-mating-amplifier],#mating-amplifier,#mating-amplifier-3d').forEach(mount);
  }
  init();
  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',init,{once:true});
})();
