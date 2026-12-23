type LogLevel = 'info' | 'warn' | 'error';

interface LogPayload {
  level: LogLevel;
  service: string;
  message: string;
  timestamp: string;
  meta?: Record<string, unknown>;
}

const SERVICE_NAME = 'worker';

function writeLog(
  level: LogLevel,
  message: string,
  meta?: Record<string, unknown>,
): void {
  const payload: LogPayload = {
    level,
    service: SERVICE_NAME,
    message,
    timestamp: new Date().toISOString(),
    ...(meta !== undefined ? { meta } : {}),
  };

  const line = `${JSON.stringify(payload)}\n`;
  if (level === 'error') {
    process.stderr.write(line);
    return;
  }
  process.stdout.write(line);
}

export const logger = {
  info: (message: string, meta?: Record<string, unknown>): void =>
    writeLog('info', message, meta),
  warn: (message: string, meta?: Record<string, unknown>): void =>
    writeLog('warn', message, meta),
  error: (message: string, meta?: Record<string, unknown>): void =>
    writeLog('error', message, meta),
};
