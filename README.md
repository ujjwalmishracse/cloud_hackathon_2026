# CloudWise

## Project overview

**CloudWise — Smart Cloud Cost & Service Advisor**
Problem 2 · CloudWise
Student name: [Your name]

Roll number: [Your roll number]

Plan cloud workloads, compare simulated costs, and analyze scaling with saved PostgreSQL scenarios.

## System parameters

All rates and parameters live in `src/config/cloudConfig.ts`.

| Parameter | Value |
|---|---|
| Target utilization | 70% |
| Minimum instances | 1 |
| Scale-up delay | 1 hour |
| Billing month | 30 days / 720 hours |
| IaaS Small / Medium / Large | ₹4 / ₹8 / ₹16 per hour, 100 / 200 / 400 req/s |
| Reserved IaaS | 40% discount, billed for 720 hours |
| PaaS | ₹6 per hour, 150 req/s |
| SaaS | ₹150 per user per month |
| On-premise | ₹240,000 over 36 months + ₹3,000 monthly upkeep per 400 req/s server |
| Storage / transfer | ₹2 per GB-month / ₹5 per GB |

Prices are fictional ABES Cloud rates. No cloud resources are purchased by the calculator.

## Technical architecture

Next.js App Router serves the React interface and server-side REST handlers. Tailwind CSS and custom styles provide the interface. TypeScript implements the deterministic calculation engine, Zod validates input, Recharts displays results, and the PostgreSQL `pg` client connects to Neon using environment variables. SQL migrations live in `migrations/`.

```text
Browser → Next.js pages → REST route handlers → PostgreSQL client → Neon
                         ↓
                 validation + cost and scaling engine
```

The service recommendation covers IaaS, PaaS and SaaS. Deployment rules cover public, private, hybrid and community clouds. See `/how-we-decide` for the rules. Vercel can host the Next.js application.

In simple Hinglish, browser request Next.js API ko bhejta hai. Backend input validate karke cost calculate karta hai aur Neon mein scenario save karta hai. Results page saved data API se dobara load karta hai.

## Proof of zero cost

The application can run locally with free software and a Neon Free plan. Vercel Hobby is an option for eligible deployments. No payment details or paid plan are required by this setup. Free plans have usage limits. Verify the selected plan in your account before deploying.

## Scaling to 800 users

Next.js server instances can scale with demand on a serverless host. Database connections and query throughput can become bottlenecks first. The app uses a small connection pool and Neon’s pooled endpoint for web traffic. Monitor connection limits and response times under load. The 800-user workload has not been load-tested.

## Setup and API

Requirements include Node.js 20.9 or newer, npm, and a Neon PostgreSQL project.

```powershell
npm install
if (!(Test-Path .env.local)) { Copy-Item .env.example .env.local }
# Edit .env.local securely before continuing.
npm run db:check
npm run db:migrate
npm run dev
```

Open http://localhost:3000. For an existing linked Neon project, the CLI may already have populated `.env.local`; **do not overwrite it** with the example. Otherwise open the [Neon Console](https://console.neon.tech/), select your project and branch, and use **Connect** to copy the pooled PostgreSQL connection string into `DATABASE_URL` in `.env.local`. Keep SSL enabled. Optionally set `DATABASE_URL_UNPOOLED` to the direct connection string for migrations. Set `ROLL_NO` to your real roll number and optionally `GIT_COMMIT_SHA` to the actual commit hash. Health reports null when either is unavailable.

Never commit environment files. For Vercel, add the same variables under Project Settings → Environment Variables, and run migrations against the intended database before deploying. The app reads credentials on the server only.

| Method | Endpoint | Purpose |
|---|---|---|
| POST | `/api/estimate` | Calculate and save a workload |
| POST | `/api/scenarios` | Calculate and save a workload |
| GET | `/api/scenarios` | List saved scenarios |
| GET | `/api/scenarios/[id]` | Retrieve a scenario |
| DELETE | `/api/scenarios/[id]` | Delete a scenario |
| GET | `/health` or `/api/health` | Check application and database status |

Example request to either POST endpoint

```json
{
  "scenarioName": "Campus portal",
  "users": 800,
  "storageGb": 20,
  "dataTransferGb": 10,
  "osControlRequired": false,
  "campusDataRequired": true,
  "trafficCurve": [5,5,5,5,5,5,20,40,80,100,120,120,100,100,90,80,60,40,20,15,10,10,5,5],
  "hostingPreference": "managed",
  "sharedOrganizations": false
}
```

The response is HTTP 201 with `scenario` containing the saved input, ID, timestamps, recommendation, costs and elasticity results, plus `costBreakdown` containing the five cost entries. Invalid input returns 400, missing records 404, and database failures 503. Scenario links use `/scenario/[id]`.

```powershell
npm run typecheck
npm run lint
npm test
npm run build
npm start
```

The scenario API is public and permits deletion by ID. Add authentication and authorization before using it with private or multi-user data. Share links expose the saved workload to anyone with the URL.

## Important links

- Neon project https://console.neon.tech/app/projects/snowy-frost-31059319/
- GitHub repository: [add URL]
- Vercel deployment: [add URL]

## Declaration and AI tools used

ChatGPT Codex assisted with development, testing and documentation.
