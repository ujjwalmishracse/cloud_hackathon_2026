# Sample API Request Payloads

Ready-to-send JSON payloads matching `workloadSchema` for testing `POST /api/estimate` and `POST /api/scenarios` against a running CloudWise instance.

## Included Files

| File | Traffic Profile | Service / Deployment | Lowest Monthly Total (INR) |
|---|---|---|---|
| [`campus-portal-request.json`](./campus-portal-request.json) | README example (`peak: 120 req/s`) | `PaaS` / `Private` | ₹3,546 (`Reserved IaaS`) |
| [`college-erp-request.json`](./college-erp-request.json) | `College ERP` (`peak: 210 req/s`) | `PaaS` / `Private` | ₹5,130 (`On-demand IaaS`) |
| [`food-delivery-request.json`](./food-delivery-request.json) | `Food Delivery` (`peak: 210 req/s`) | `PaaS` / `Public` | ₹4,530 (`On-demand IaaS`) |
| [`ecommerce-request.json`](./ecommerce-request.json) | `E-commerce` (`peak: 205 req/s`) | `PaaS` / `Public` | ₹5,274 (`Reserved IaaS`) |
| [`office-workload-request.json`](./office-workload-request.json) | `Normal Office Workload` (`peak: 130 req/s`) | `PaaS` / `Private` | ₹3,546 (`Reserved IaaS`) |

All sample payloads use `users: 800`, `storageGb: 20`, and `dataTransferGb: 10` (`₹40` storage + `₹50` transfer = `₹90` shared add-ons).

## Sending with PowerShell

```powershell
$body = Get-Content -Raw .\docs\examples\college-erp-request.json
Invoke-RestMethod -Method Post `
  -Uri "http://localhost:3000/api/estimate" `
  -ContentType "application/json" `
  -Body $body
```

## Sending with `curl`

```bash
curl -X POST http://localhost:3000/api/estimate \
  -H "Content-Type: application/json" \
  -d @docs/examples/college-erp-request.json
```

> Remember to delete temporary test records created against a shared database using `DELETE /api/scenarios/<returned-id>`.
