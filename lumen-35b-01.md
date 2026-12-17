# Lumen 35B field notes 01 · What counted in 24 hours?

**The GTX 1660 host accounted for 15.93% of weighted work. The RTX 5070 host accounted for 15.57%.** Why so close? A GPU name tells you little about which jobs a whole machine received, finished and got credit for. We measured that last quantity. A controlled GPU benchmark would require matched jobs, clocks and power measurements.

[375 checkpoint rows](./lumen-01-work.csv) · [Six scaling observations](./lumen-01-width.csv) · [Try the accounting demo](https://lumencompute.ai/demo.html?en) · [Whitepaper](https://lumencompute.ai/Lumen-EN.pdf)

## Training activity

From 14:47:04 UTC on Dec 16 to 14:47:04 UTC on Dec 17, 2026, the Lumen 35B experiment recorded **375 checkpoints** (steps 247–621) and **175,457 training tokens**. That is **2.03 training tokens/s** over 86,400 seconds. Each step report recorded changed values. The 35B label describes the underlying model size. The training system updates selected weights, including shared expert outputs across 40 layers and rotating server blocks. It does not update all 35 billion parameters simultaneously. Training tokens count text processed, including any repeated material. They do not measure model quality or represent coins.

The window includes software changes and gaps in observation, including about 626 seconds across a reboot. It describes elapsed time, with no claim of continuous operation. These are internal records. The CSVs let readers reproduce the arithmetic without independently proving the underlying computation.

## How the work was split

| Host or role | Weighted units | Share of all work |
|---|---:|---:|
| RTX 5070 Ti host | 3,060,391.828125 | 41.6400% |
| GTX 1660 host | 1,170,717.546875 | 15.9289% |
| RTX 3070 host | 1,155,845.296875 | 15.7265% |
| RTX 5070 host | 1,144,661.781250 | 15.5744% |
| Mac assistance | 765,444.000000 | 10.4147% |
| Test client sharing a host | 52,530.171875 | 0.7147% |
| Two short test accounts combined | 59.875000 | 0.0008% |
| **Total** | **7,349,650.500000** | **100%** |

This accounting excludes the separate RC2 settlement experiment. The four PC hosts accounted for 88.87% of all work. The 5070 Ti host recorded 2.61 times the weighted work of the 1660 host during this window. These shares describe host assignments and accepted results. They cannot establish GPU efficiency, electricity costs, earnings or a hardware ranking.

The CPU prepares tasks, the GPU runs matrix operations and RAM holds data. Our accounting follows the actual executor. It credits assigned rows and half a unit per validated backward label, separates Mac assistance and transfers accepted tile credit from the original host to the client once. We keep the Mac in the denominator. The main test client contributed 6,857 base tiles and 330 additional tiles that entered training. It ran on an existing PC, so those 7,187 tiles do not represent an independent fifth machine.

## Does splitting the work across more PCs help?

This smaller v14 test sits inside the 24-hour window. All four PCs stayed connected. We varied how many participated in selected forward and backward operations and 36 dynamic tasks. Fixed assignments and other assistance remained in place. We ran widths 1, 2, 4, 4, 2, 1 in that order.

| Participating PCs | Steps | Training tokens | Combined checkpoint intervals | Tokens/s |
|---:|---|---:|---:|---:|
| 1 | 304, 309 | 981 | 479.18 s | 2.047 |
| 2 | 305, 308 | 898 | 424.85 s | 2.114 |
| 4 | 306, 307 | 968 | 446.43 s | 2.168 |

Four participants recorded 5.9% higher throughput than one in these observations. **Two steps per condition cannot establish a scaling law.** The two four-PC steps took 183.49 and 262.95 seconds. Their save times were 9.14 and 75.34 seconds. Saving can overlap computation, so subtracting the save time would misstate throughput. Inputs and update targets varied too.

## Check the numbers

1. Sum the seven columns ending in _units in [the work CSV](./lumen-01-work.csv). Divide each column total by the combined total. Tile counts are already represented in those units.
2. Sum training_tokens and divide by 86,400 for the full window.
3. In [the width CSV](./lumen-01-width.csv), group by participating_internal_pcs. Divide the sum of training_tokens by the sum of checkpoint_interval_seconds within each group.

For miners, what would you measure first in a matched rerun: wall power per credited unit, time waiting for assignments, or bytes transferred per accepted result? [Share a measurement proposal](https://github.com/LumenCompute/lumencompute.github.io/issues).

[LumenCompute](https://lumencompute.ai/) · Base Sepolia research preview. No token sale. Test balances do not convert into production tokens.

