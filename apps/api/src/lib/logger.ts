import { env } from "../config/env.js";

type LogLevel = "debug" | "info" | "warn" | "error";

const LEVEL_WEIGHT: Record<LogLevel, number> = {
  debug: 10,
  info: 20,
  warn: 30,
  error: 40,
};

function shouldLog(level: LogLevel): boolean {
  return LEVEL_WEIGHT[level] >= LEVEL_WEIGHT[env.LOG_LEVEL];
}

function writeLog(
  level: LogLevel,
  message: string,
  meta?: Record<string, unknown>,
): void {
  if (!shouldLog(level)) {
    return;
  }

  const entry = {
    timestamp: new Date().toISOString(),
    level,
    service: "api",
    message,
    ...meta,
  };

  const line = JSON.stringify(entry);
  if (level === "error") {
    console.error(line);
  } else if (level === "warn") {
    console.warn(line);
  } else {
    console.log(line);
  }
}

export const logger = {
  debug: (message: string, meta?: Record<string, unknown>) => {
    writeLog("debug", message, meta);
  },
  info: (message: string, meta?: Record<string, unknown>) => {
    writeLog("info", message, meta);
  },
  warn: (message: string, meta?: Record<string, unknown>) => {
    writeLog("warn", message, meta);
  },
  error: (message: string, meta?: Record<string, unknown>) => {
    writeLog("error", message, meta);
  },
};
