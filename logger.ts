import { createLogger, format, transports } from "winston";
import httpContext from "express-http-context";
import { NConst } from "../common/const"

const logger = createLogger({
  level: "info",
  format: format.combine(
    format.timestamp(),
    format.printf(({ timestamp, level, message, ...meta }) => {
      const traceId = httpContext.get(NConst.Log.TRACE_ID) || null;
      const requestId = httpContext.get(NConst.Log.REQUEST_ID) || null;
      const serverId = httpContext.get(NConst.Log.SERVER_ID) || null;
      const serviceName = httpContext.get(NConst.Log.SERVICE_NAME) || null;

      return JSON.stringify({
        timestamp,
        level,
        serverId,
        serviceName,
        traceId,
        requestId,
        message,
        ...meta,
      });
    })
  ),
  transports: [
    new transports.Console()
  ],
});

export default logger;
