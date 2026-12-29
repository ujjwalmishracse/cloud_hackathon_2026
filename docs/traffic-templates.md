# Traffic Templates

CloudWise ships four built-in 24-hour workload profiles in [`src/config/cloudConfig.ts`](../src/config/cloudConfig.ts). All values represent requests per second (`req/s`) for hours `00:00` through `23:00`.

## Summary Statistics

| Template | Min (req/s) | Peak (req/s) | Peak Hour(s) | 24-Hour Sum | Mean (req/s) |
|---|---:|---:|---|---:|---:|
| `College ERP` | 3 | 210 | `10:00` | 1,877 | 78.21 |
| `Food Delivery` | 4 | 210 | `19:00` | 1,625 | 67.71 |
| `E-commerce` | 8 | 205 | `19:00` | 2,238 | 93.25 |
| `Normal Office Workload` | 3 | 130 | `10:00`, `14:00` | 1,158 | 48.25 |

## Hourly Values (req/s)

| Hour | College ERP | Food Delivery | E-commerce | Normal Office Workload |
|---|---:|---:|---:|---:|
| `00:00` | 8 | 15 | 25 | 3 |
| `01:00` | 5 | 10 | 18 | 3 |
| `02:00` | 4 | 6 | 12 | 3 |
| `03:00` | 3 | 4 | 8 | 3 |
| `04:00` | 3 | 4 | 8 | 3 |
| `05:00` | 8 | 6 | 12 | 4 |
| `06:00` | 30 | 12 | 25 | 8 |
| `07:00` | 75 | 30 | 45 | 30 |
| `08:00` | 140 | 45 | 75 | 80 |
| `09:00` | 190 | 38 | 90 | 120 |
| `10:00` | 210 | 35 | 105 | 130 |
| `11:00` | 180 | 80 | 120 | 125 |
| `12:00` | 145 | 160 | 125 | 85 |
| `13:00` | 170 | 145 | 135 | 115 |
| `14:00` | 195 | 70 | 140 | 130 |
| `15:00` | 175 | 45 | 145 | 125 |
| `16:00` | 120 | 50 | 155 | 100 |
| `17:00` | 75 | 95 | 175 | 50 |
| `18:00` | 45 | 165 | 195 | 18 |
| `19:00` | 30 | 210 | 205 | 8 |
| `20:00` | 24 | 185 | 180 | 5 |
| `21:00` | 18 | 120 | 125 | 4 |
| `22:00` | 14 | 65 | 75 | 3 |
| `23:00` | 10 | 30 | 40 | 3 |

## Using Templates

On `/estimate`, selecting a template replaces all 24 hourly input fields with that template's values and immediately updates the live `TrafficChart` preview. Users can customize any individual hour before submitting.
