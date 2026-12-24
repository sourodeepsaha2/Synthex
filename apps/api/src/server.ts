import { createApp } from "./app.js";
import { env } from "./config/env.js";
import { logger } from "./lib/logger.js";

const app = createApp();

const server = app.listen(env.API_PORT, env.API_HOST, () => {
  logger.info("Synthex API server started", {
    host: env.API_HOST,
    port: env.API_PORT,
    environment: env.NODE_ENV,
  });
});

function shutdown(signal: string): void {
  logger.info("Shutting down Synthex API server", { signal });
  server.close((err) => {
    if (err) {
      logger.error("Error while closing HTTP server", { error: err.message });
      process.exit(1);
    }
    process.exit(0);
  });
}

process.on("SIGINT", () => {
  shutdown("SIGINT");
});
process.on("SIGTERM", () => {
  shutdown("SIGTERM");
});
