import type {IncomingMessage, ServerResponse} from 'node:http';
import {processEnquirySubmission} from '../src/server/enquiryService.ts';

const MAX_BODY_BYTES = 32 * 1024;

type VercelLikeRequest = IncomingMessage & {
  body?: unknown;
};

class PayloadTooLargeError extends Error {
  constructor() {
    super('Payload too large');
  }
}

class InvalidJsonError extends Error {
  constructor() {
    super('Invalid JSON payload');
  }
}

function sendJson(res: ServerResponse, statusCode: number, payload: unknown): void {
  res.statusCode = statusCode;
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.setHeader('Cache-Control', 'no-store');
  res.end(JSON.stringify(payload));
}

function extractClientIp(req: IncomingMessage): string {
  const forwarded = req.headers['x-forwarded-for'];
  if (typeof forwarded === 'string' && forwarded.trim()) {
    return forwarded.split(',')[0].trim();
  }
  if (Array.isArray(forwarded) && forwarded.length > 0 && forwarded[0].trim()) {
    return forwarded[0].split(',')[0].trim();
  }
  return req.socket?.remoteAddress || 'unknown';
}

async function parseRequestBody(req: VercelLikeRequest): Promise<Record<string, unknown>> {
  if (req.body !== undefined && req.body !== null) {
    if (typeof req.body === 'string') {
      if (Buffer.byteLength(req.body, 'utf8') > MAX_BODY_BYTES) {
        throw new PayloadTooLargeError();
      }
      try {
        const parsed = JSON.parse(req.body);
        return parsed && typeof parsed === 'object' ? (parsed as Record<string, unknown>) : {};
      } catch {
        throw new InvalidJsonError();
      }
    }
    if (typeof req.body === 'object' && !Array.isArray(req.body)) {
      return req.body as Record<string, unknown>;
    }
    throw new InvalidJsonError();
  }

  return new Promise<Record<string, unknown>>((resolve, reject) => {
    const chunks: Buffer[] = [];
    let totalBytes = 0;

    req.on('data', (chunk: Buffer | string) => {
      const buf = Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk);
      totalBytes += buf.length;
      if (totalBytes > MAX_BODY_BYTES) {
        reject(new PayloadTooLargeError());
        req.destroy();
        return;
      }
      chunks.push(buf);
    });

    req.on('end', () => {
      if (chunks.length === 0) {
        resolve({});
        return;
      }
      const raw = Buffer.concat(chunks).toString('utf8');
      try {
        const parsed = JSON.parse(raw);
        if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
          reject(new InvalidJsonError());
          return;
        }
        resolve(parsed as Record<string, unknown>);
      } catch {
        reject(new InvalidJsonError());
      }
    });

    req.on('error', () => {
      reject(new InvalidJsonError());
    });
  });
}

export default async function handler(
  req: VercelLikeRequest,
  res: ServerResponse,
): Promise<void> {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    sendJson(res, 405, {
      delivered: false,
      status: 'method_not_allowed',
      message: 'Method not allowed. Use POST to submit an enquiry.',
    });
    return;
  }

  let body: Record<string, unknown>;
  try {
    body = await parseRequestBody(req);
  } catch (err) {
    if (err instanceof PayloadTooLargeError) {
      sendJson(res, 413, {
        delivered: false,
        status: 'payload_too_large',
        message: 'Enquiry submission is too large. Please shorten your message and try again.',
      });
      return;
    }
    sendJson(res, 400, {
      delivered: false,
      status: 'validation_error',
      message: 'Invalid request format. Please submit the enquiry form again.',
    });
    return;
  }

  const result = await processEnquirySubmission({
    body,
    clientIp: extractClientIp(req),
    env: process.env,
  });

  sendJson(res, result.statusCode, result.payload);
}
