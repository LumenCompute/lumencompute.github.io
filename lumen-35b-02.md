# Lumen 35B field notes 02 | A faster day with uneven participation

**We processed 37.78% more training tokens in 24 hours. We still missed our consistency target.** In v17, the GTX 1660 and RTX 5070 hosts each supplied about a quarter of the weighted work. The RTX 5070 Ti host dropped from 41.64% to 16.50%. It participated in 440 of 501 checkpoints.

| Wall-clock window | Steps | Training tokens | Tokens/s |
|---|---:|---:|---:|
| [Field notes 01](./lumen-35b-01.md) · 247–621 | 375 | 175,457 | 2.0308 |
| v17 · 641–1141 | 501 | 241,739 | 2.7979 |

Both rates use 86,400 seconds, including delays. The second clock started at checkpoint 640 on 17 Dec 2026 at 15:51:29.885 UTC. The last checkpoint left 76.82 seconds on the clock. We counted only completed steps. The earlier run included a 626-second observation gap across a reboot. Scheduling, layer assignments and availability changed together. These measurements describe throughput only. They cannot isolate a software speedup or show a gain in model quality.

## Where did work land?

| Host or role | Earlier | v17 | Change (pp) | Earlier btLUM/day* | v17 btLUM/day* | Change* |
|---|---:|---:|---:|---:|---:|---:|
| GTX 1660 | 15.9289% | 24.1331% | +8.2042 | 63.7155 | 96.5323 | 32.8167 |
| RTX 3070 | 15.7265% | 24.0635% | +8.3370 | 62.9061 | 96.2542 | 33.3481 |
| RTX 5070 | 15.5744% | 24.4174% | +8.8430 | 62.2975 | 97.6697 | 35.3722 |
| RTX 5070 Ti | 41.6400% | 16.5008% | -25.1392 | 166.5599 | 66.0032 | -100.5567 |
| Shared QA | 0.7147% | 0.0260% | -0.6887 | 2.8589 | 0.1041 | -2.7548 |
| Other test clients | 0.0008% | 0.0012% | +0.0004 | 0.0033 | 0.0050 | 0.0017 |
| Mac assistance | 10.4147% | 10.8579% | +0.4432 | Excluded | Excluded | Excluded |

*The last three columns model a test allocation. Multiply each eligible row’s weighted units by 400 and divide by the larger of 4,000,000 or total units. Mac assistance stays in the denominator and receives no payout. The four PCs share one account. Their rows split its estimate proportionally. Settlement follows a separate clock. No payment or wallet claim is asserted here. Base Sepolia test balances have no production conversion.*

We credit the host that finished each job, count primary rows plus half a unit per validated backward label, and transfer accepted tile credit once. These shares reflect a whole host’s assignments and availability. We did not measure power draw or benchmark individual GPUs.

The shared QA client used an existing PC. It contributed 7,187 tiles in the earlier day and 346 during just steps 642–661 in v17. The difference in exposure rules out a like-for-like client comparison. It also leaves independent miner performance untested.

## Why the run missed its target

- We required at least 2.5 training tokens/s in every rolling hour sampled each minute. **242 of 1,381** overlapping windows fell short. The slowest averaged 2.127 tokens/s.
- All five internal hosts contributed together on 430 of 501 steps. Participation counts in table order for the four PCs were 500, 500, 501 and 440. The Mac contributed on 492 steps. A missing contribution does not establish an outage.
- We recorded 50 live handoffs of final jobs. At step 646 the API switched to standby. The first healthy check followed process exit by about 105 seconds. That step eventually committed.
- Recorded waits for model saves totaled 8,258 seconds, or 9.56% of the day. This measures waiting time, not total write duration. Across 1,981 auxiliary projections, workers took an average 72.71% of each partition. This unweighted mean does not enter the rewards calculation.

## Check the arithmetic

Sum training_tokens in [501 checkpoint rows](./lumen-02-work.csv) and divide by 86,400. Sum each of the seven units columns and divide by their combined total to reproduce [the host comparison](./lumen-02-hosts.csv). Use the earlier [375 rows](./lumen-01-work.csv) for the baseline. Average gpuShare in [the projection log](./lumen-02-projections.csv) separately. These exports let readers check our arithmetic. They cannot independently authenticate the underlying computation.

What would you measure in a mixed fleet before changing the handoff timeout? [Suggest a test](https://github.com/LumenCompute/lumencompute.github.io/issues) · [Whitepaper](https://lumencompute.ai/Lumen-EN.pdf)
