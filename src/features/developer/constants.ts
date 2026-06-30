export const OPENAPI_SPEC_URL = "/openapi.json";

export const FUTURE_DEVELOPER_FEATURES = [
  { title: "Health Checks", description: "Service uptime and dependency monitoring." },
  { title: "Logs", description: "Centralized application and audit logs." },
  { title: "Backups", description: "Database and asset backup management." },
  { title: "API Keys", description: "Issue and rotate integration credentials." },
  { title: "Database Explorer", description: "Browse schemas and run read-only queries." },
  { title: "Queue Monitor", description: "Inspect background jobs and retries." },
] as const;
