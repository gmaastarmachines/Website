import 'dotenv/config';
import express from 'express';
import fs from 'node:fs';
import http from 'node:http';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {resolveSmtpConfig} from './src/server/enquiryEmail.ts';
import {processEnquirySubmission} from './src/server/enquiryService.ts';
import {injectSeoTagsIntoHtml, resolvePageMetadata} from './src/utils/seoMetadata.ts';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const PORT = Number(process.env.PORT || 3000);
const isProduction = process.env.NODE_ENV === 'production';

function resolveRequestOrigin(req: express.Request): string {
  const envOrigin = (process.env.APP_URL || '').trim().replace(/\/+$/, '');
  if (envOrigin && /^https?:\/\//i.test(envOrigin)) {
    return envOrigin;
  }
  const forwardedProto = req.headers['x-forwarded-proto'];
  const proto =
    typeof forwardedProto === 'string' && forwardedProto.trim()
      ? forwardedProto.split(',')[0].trim()
      : req.protocol || 'http';
  const host = req.get('host');
  return host ? `${proto}://${host}` : '';
}

function extractClientIp(req: express.Request): string {
  const forwarded = req.headers['x-forwarded-for'];
  if (typeof forwarded === 'string' && forwarded.trim()) {
    return forwarded.split(',')[0].trim();
  }
  if (Array.isArray(forwarded) && forwarded.length > 0 && forwarded[0].trim()) {
    return forwarded[0].split(',')[0].trim();
  }
  return req.socket?.remoteAddress || 'unknown';
}

async function startServer() {
  const app = express();
  const httpServer = http.createServer(app);
  app.use(express.json({limit: '32kb'}));

  app.get('/api/enquiries/status', (_req, res) => {
    const smtp = resolveSmtpConfig(process.env);
    const missingOrInvalid = Array.from(
      new Set([...smtp.missingEnvVars, ...smtp.invalidEnvVars]),
    );

    res.setHeader('Cache-Control', 'no-store');
    res.json({
      deliveryConfigured: smtp.configured,
      recipientEmailConfigured: Boolean((process.env.COMPANY_CONTACT_EMAIL || '').trim()),
      requiredEnvVars: smtp.configured ? [] : missingOrInvalid,
    });
  });

  app.post('/api/enquiries', async (req, res) => {
    try {
      const result = await processEnquirySubmission({
        body: req.body && typeof req.body === 'object' ? req.body : {},
        clientIp: extractClientIp(req),
        env: process.env,
      });

      res.setHeader('Cache-Control', 'no-store');
      res.status(result.statusCode).json(result.payload);
    } catch {
      res.setHeader('Cache-Control', 'no-store');
      res.status(500).json({
        delivered: false,
        status: 'delivery_failed',
        message:
          'We could not process your enquiry due to a server error. Please try again later or call Gmaastar Instruments directly.',
      });
    }
  });

  if (isProduction) {
    const distPath = path.resolve(__dirname, 'dist');
    const distIndexPath = path.join(distPath, 'index.html');
    app.use(express.static(distPath, {index: false}));
    app.get('*', (req, res) => {
      const baseHtml = fs.readFileSync(distIndexPath, 'utf-8');
      const metadata = resolvePageMetadata({
        pathname: req.path,
        origin: resolveRequestOrigin(req),
      });
      res.status(200).set({'Content-Type': 'text/html'}).end(injectSeoTagsIntoHtml(baseHtml, metadata));
    });
  } else {
    const {createServer: createViteServer} = await import('vite');
    const vite = await createViteServer({
      server: {
        middlewareMode: true,
        allowedHosts: true,
        ws: {
          server: httpServer,
        },
      },
      appType: 'custom',
    });
    app.use(vite.middlewares);

    app.use('*', async (req, res, next) => {
      try {
        const templatePath = path.resolve(__dirname, 'index.html');
        let template = fs.readFileSync(templatePath, 'utf-8');
        const metadata = resolvePageMetadata({
          pathname: req.originalUrl,
          origin: resolveRequestOrigin(req),
        });
        template = injectSeoTagsIntoHtml(template, metadata);
        template = await vite.transformIndexHtml(req.originalUrl, template);
        res.status(200).set({'Content-Type': 'text/html'}).end(template);
      } catch (err) {
        next(err);
      }
    });
  }

  httpServer.listen(PORT, '0.0.0.0', () => {
    console.log(`Gmaastar Instruments server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
