# Usage Walkthrough

This guide walks through the end-to-end user workflow in the CloudWise web interface.

## 1. Check Workspace Status

Open `http://localhost:3000`. In the top-right corner of the header bar, confirm the status dot turns green and reads **Database connected**. If it reads **Database unavailable**, check [Troubleshooting](./troubleshooting.md).

## 2. Create a Workload Estimate

1. Click **New estimate** in the sidebar (or the hero button on the Dashboard).
2. Enter:
   - **Scenario name** (1–120 characters, e.g., `Campus portal`).
   - **Number of users** (positive whole number, e.g., `800`).
   - **Storage (GB)** and **Monthly transfer (GB)** (0 or greater).
   - **Hosting preference**: choose *Managed application hosting* (`PaaS` default) or *Managed subscription application* (`SaaS`).
3. Toggle requirement checkboxes as needed:
   - **OS-level control required** (forces `IaaS`).
   - **Data must remain on campus** (selects `Private` or `Hybrid`).
   - **Organizations share requirements** (selects `Community` when campus data is not required).
4. Under **Hourly traffic**, choose a template (`College ERP`, `Food Delivery`, `E-commerce`, or `Normal Office Workload`) and optionally adjust any individual hour (`00:00`–`23:00`). The live area chart updates immediately.
5. Click **Calculate and save**. CloudWise validates the input on both client and server, persists the result to PostgreSQL, and redirects to `/results/[id]`.

## 3. Review Results and Charts

On `/results/[id]` (or `/scenario/[id]`):
- **Recommendation card**: Shows the selected service model, deployment model, rationale, trade-off notes, and links to `/how-we-decide`.
- **Key metrics**: Displays the lowest monthly estimate, scaling savings vs fixed peak capacity, and any SLA breach hours.
- **Monthly cost breakdown table**: Lists Compute/Subscription, Storage, Transfer, and Total (INR) for all 5 options.
- **Elasticity summary & charts**: Shows VM tier, peak req/s, fixed vs dynamic instance-hours, waste percentage, and 4 interactive charts.

## 4. Share a Scenario

Click **Share scenario** to generate and copy the `/scenario/[id]` URL. The URL is also displayed in a notice banner so you can open or copy it manually if clipboard permissions are blocked.

> Anyone with the URL can view the saved scenario.

## 5. Compare Two Scenarios

1. Open **Compare** (`/compare`) in the sidebar.
2. Select two distinct saved scenarios from the dropdowns.
3. Review the side-by-side table covering users, recommendation, peak req/s, SLA breach hours, scaling savings, and monthly totals for all 5 options.

## 6. Manage Saved Scenarios

Open **Saved scenarios** (`/scenarios`) to view all persisted scenarios ordered newest first. Click a scenario name to open it, or click the trash icon and confirm deletion to permanently remove it.

## 7. Review Methodology

Open **How we decide** (`/how-we-decide`) at any time to inspect the decision rules and active pricing assumptions rendered directly from `cloudConfig.ts`.
