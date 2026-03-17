type LogLevel = "debug" | "info" | "warn" | "error" | "silent";

type LogContext = Record<string, unknown>;

type ClientLogPayload = {
  level: Exclude<LogLevel, "silent">;
  message: string;
  context?: LogContext;
  timestamp: string;
  pathname?: string;
};

const LOG_LEVEL_PRIORITY: Record<LogLevel, number> = {
  debug: 10,
  info: 20,
  warn: 30,
  error: 40,
  silent: 50,
};

function parseLogLevel(rawLevel: string | undefined): LogLevel | null {
  if (!rawLevel) {
    return null;
  }

  const normalized = rawLevel.toLowerCase();
  if (normalized in LOG_LEVEL_PRIORITY) {
    return normalized as LogLevel;
  }

  return null;
}

function resolveLogLevel(): LogLevel {
  const configuredLevel =
    parseLogLevel(process.env.NEXT_PUBLIC_LOG_LEVEL) ?? parseLogLevel(process.env.LOG_LEVEL);

  if (configuredLevel) {
    return configuredLevel;
  }

  if (process.env.NODE_ENV === "test") {
    return "error";
  }

  if (process.env.NODE_ENV === "development") {
    return "debug";
  }

  return "info";
}

function isClient(): boolean {
  return typeof window !== "undefined";
}

function shouldLog(level: LogLevel): boolean {
  const currentLevel = resolveLogLevel();
  return LOG_LEVEL_PRIORITY[level] >= LOG_LEVEL_PRIORITY[currentLevel];
}

function writeClientConsole(level: Exclude<LogLevel, "silent">, prefix: string, context?: LogContext): void {
  if (level === "error") {
    if (context) {
      console.warn(prefix, context);
      return;
    }

    console.warn(prefix);
    return;
  }

  if (level === "warn") {
    if (context) {
      console.warn(prefix, context);
      return;
    }

    console.warn(prefix);
    return;
  }

  if (level === "info") {
    if (context) {
      console.info(prefix, context);
      return;
    }

    console.info(prefix);
    return;
  }

  if (context) {
    console.debug(prefix, context);
    return;
  }

  console.debug(prefix);
}

function sendClientErrorToServer(payload: ClientLogPayload): void {
  const body = JSON.stringify(payload);

  if (typeof navigator !== "undefined" && typeof navigator.sendBeacon === "function") {
    const blob = new Blob([body], { type: "application/json" });
    navigator.sendBeacon("/api/logs", blob);
    return;
  }

  void fetch("/api/logs", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body,
    keepalive: true,
  }).catch(() => {
    console.warn("[LOGGER] Failed to forward client error log to server");
  });
}

function writeServerConsole(level: Exclude<LogLevel, "silent">, prefix: string, context?: LogContext): void {
  if (level === "error") {
    if (context) {
      console.error(prefix, context);
      return;
    }

    console.error(prefix);
    return;
  }

  if (level === "warn") {
    if (context) {
      console.warn(prefix, context);
      return;
    }

    console.warn(prefix);
    return;
  }

  if (level === "info") {
    if (context) {
      console.info(prefix, context);
      return;
    }

    console.info(prefix);
    return;
  }

  if (context) {
    console.debug(prefix, context);
    return;
  }

  console.debug(prefix);
}

function writeLog(level: Exclude<LogLevel, "silent">, message: string, context?: LogContext): void {
  if (!shouldLog(level)) {
    return;
  }

  const timestamp = new Date().toISOString();
  const prefix = `[${timestamp}] [${level.toUpperCase()}] ${message}`;

  if (isClient()) {
    writeClientConsole(level, prefix, context);

    if (level === "error") {
      sendClientErrorToServer({
        level,
        message,
        context,
        timestamp,
        pathname: window.location.pathname,
      });
    }

    return;
  }

  writeServerConsole(level, prefix, context);
}

export const logger = {
  debug: (message: string, context?: LogContext): void => {
    writeLog("debug", message, context);
  },
  info: (message: string, context?: LogContext): void => {
    writeLog("info", message, context);
  },
  warn: (message: string, context?: LogContext): void => {
    writeLog("warn", message, context);
  },
  error: (message: string, context?: LogContext): void => {
    writeLog("error", message, context);
  },
};

export type { ClientLogPayload, LogContext, LogLevel };