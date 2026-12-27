import { config } from "dotenv";
// Match Next.js local development precedence. Existing process variables take priority.
config({ path: ".env.local", quiet: true });
config({ path: ".env", quiet: true });
