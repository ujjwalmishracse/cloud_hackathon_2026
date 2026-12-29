# Glossary

Definitions of domain and technical terms as used in the CloudWise codebase.

| Term | Definition |
|---|---|
| **ABES Cloud Rate Card** | Fictional simulated pricing table stored in `src/config/cloudConfig.ts` (values in INR). No real cloud billing occurs. |
| **Amortized CapEx** | In the On-premise formula, the ₹240,000 server purchase cost spread evenly over `36` months (`₹6,666.67/month`) before adding `₹3,000/month` upkeep. |
| **Community Cloud** | Deployment model recommended when `campusDataRequired` is `false` and `sharedOrganizations` is `true`. |
| **Dynamic Instance-Hours** | Sum of `active` VM counts across all 24 hours under the 1-hour delayed scaling simulation. |
| **Effective Capacity** | Nominal instance capacity multiplied by target utilization (`0.7`), used by `instances()` to compute desired counts. |
| **Fixed Instance-Hours** | `peakInstances × 24`; represents keeping peak capacity provisioned all day. |
| **Hybrid Cloud** | Deployment model recommended when `campusDataRequired` is `true` and peak traffic exceeds `280 req/s` (`400 × 0.7`). |
| **IaaS** | Infrastructure as a Service; selected when `osControlRequired` is `true`. |
| **On-demand IaaS** | Monthly IaaS estimate summing ideal hourly `desired` instances × selected VM hourly rate × `30` days. |
| **PaaS** | Platform as a Service; default service model for `"managed"` hosting when OS control is not required (`₹6/hr` per `150 req/s` instance). |
| **Pooled Connection (`DATABASE_URL`)** | PgBouncer/Neon pooled PostgreSQL URL intended for serverless/web traffic. |
| **Private Cloud** | Deployment model recommended when `campusDataRequired` is `true` and peak traffic is `<= 280 req/s`. |
| **Public Cloud** | Default deployment model when neither `campusDataRequired` nor `sharedOrganizations` is enabled. |
| **Reserved IaaS** | Peak VM instance count billed for all `720` hours/month with a `40%` discount (`reservedDiscount: 0.4`). |
| **SaaS** | Software as a Service; selected when `osControlRequired` is `false` and `hostingPreference` is `"subscription"` (`₹150/user/month`). |
| **Scenario** | A persisted workload input together with its calculated `recommendation`, `costs`, and `elasticity` snapshot in the `scenarios` table. |
| **SLA Breach Hour** | Any hour (`0..23`) in the elasticity simulation where `traffic > active * vm.capacity` (`shortage > 0`). |
| **Unpooled Connection (`DATABASE_URL_UNPOOLED`)** | Optional direct PostgreSQL URL preferred by `scripts/migrate.ts` for DDL migrations. |
| **Unused Capacity (`unused`)** | For a given hour, `Math.max(0, capacity - traffic)` in requests per second. |
| **Waste Percent (`wastePercent`)** | Total `unused` req/s divided by total provisioned `capacity` req/s across the 24-hour day, expressed as a percentage (`0–100`). |
