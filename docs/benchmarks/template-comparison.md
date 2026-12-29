# Template Cost and Elasticity Comparison

Quantitative outputs computed directly from `calculate()` (`src/lib/workload.ts`) and `cloudConfig` (`src/config/cloudConfig.ts`) using a uniform baseline of **`users = 800`**, **`storageGb = 20`** (`₹40`), and **`dataTransferGb = 10`** (`₹50`).

## Monthly Total Cost Comparison (INR)

| Profile | Peak (req/s) | On-demand IaaS | Reserved IaaS | PaaS | SaaS | On-premise* | Lowest Option |
|---|---:|---:|---:|---:|---:|---:|---|
| `College ERP` | 210 | **₹5,130** | ₹5,274 | ₹6,030 | ₹120,090 | ₹9,757 | On-demand IaaS |
| `Food Delivery` | 210 | **₹4,530** | ₹5,274 | ₹5,490 | ₹120,090 | ₹9,757 | On-demand IaaS |
| `E-commerce` | 205 | ₹5,490 | **₹5,274** | ₹6,390 | ₹120,090 | ₹9,757 | Reserved IaaS |
| `Normal Office Workload` | 130 | ₹4,050 | **₹3,546** | ₹5,490 | ₹120,090 | ₹9,757 | Reserved IaaS |
| `Campus portal` | 120 | ₹3,930 | **₹3,546** | ₹4,770 | ₹120,090 | ₹9,757 | Reserved IaaS |

*\*Exact On-premise total is `₹9,756.67` (`₹240,000 / 36 + ₹3,000 + ₹40 + ₹50`), rounded to `₹9,757` in UI tables by `money()`.*

## Elasticity Summary

| Profile | VM Tier | Peak VMs | Dynamic Hrs/day | Fixed Hrs/day | Waste (%) | Breach Hrs | Dynamic Savings (INR/mo) |
|---|---|---:|---:|---:|---:|---:|---:|
| `College ERP` | `Small` | 3 | 42 | 72 | 55.3% | 0 | ₹3,600 |
| `Food Delivery` | `Small` | 3 | 37 | 72 | 56.1% | 0 | ₹4,200 |
| `E-commerce` | `Small` | 3 | 45 | 72 | 50.3% | 0 | ₹3,240 |
| `Normal Office Workload` | `Small` | 2 | 33 | 48 | 64.9% | 0 | ₹1,800 |
| `Campus portal` | `Small` | 2 | 32 | 48 | 67.3% | 0 | ₹1,920 |

## Key Observations

- **Spiky vs sustained curves:** `Food Delivery` has the highest peak-to-average ratio, making `On-demand IaaS` (`₹4,530`) ₹744 cheaper than `Reserved IaaS` (`₹5,274`) with `₹4,200` dynamic scaling savings.
- **Sustained traffic favors Reserved:** `E-commerce` sustains higher traffic across more hours (`45` daily instance-hours vs `37`), making `Reserved IaaS` (`₹5,274`) cheaper than `On-demand IaaS` (`₹5,490`).
- **SaaS scales purely with user count:** At `800` users (`₹150/user`), SaaS compute is always `₹120,000/mo` regardless of traffic shape.
