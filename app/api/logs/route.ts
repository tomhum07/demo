import { logger, type ClientLogPayload } from "@/lib/logger";

function isValidLevel(level: string): level is ClientLogPayload["level"] {
  return level === "debug" || level === "info" || level === "warn" || level === "error";
}

export async function POST(request: Request): Promise<Response> {
  try {
    const payload = (await request.json()) as Partial<ClientLogPayload>;

    if (!payload.message || !payload.level || !isValidLevel(payload.level) || !payload.timestamp) {
      return Response.json({ ok: false, error: "Invalid log payload" }, { status: 400 });
    }

    logger.error("Client error received on server", {
      clientLevel: payload.level,
      clientMessage: payload.message,
      clientTimestamp: payload.timestamp,
      pathname: payload.pathname,
      ...payload.context,
    });

    return Response.json({ ok: true });
  } catch (error) {
    logger.error("Failed to process client log payload", {
      errorMessage: error instanceof Error ? error.message : "Unknown error",
    });

    return Response.json({ ok: false, error: "Malformed request body" }, { status: 400 });
  }
}