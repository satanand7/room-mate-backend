import { createRequire } from 'module';
const require = createRequire(import.meta.url);

const UAParser = require('ua-parser-js');

export const deviceInfoMiddleware = (req, res, next) => {
  const userAgent = req.headers['user-agent'] || '';
  const acceptLanguage = req.headers['accept-language'] || '';

  const ip = req.ip || req.headers['x-forwarded-for'] || req.connection.remoteAddress;

  const parser = new UAParser(userAgent);
  const { browser, os, device } = parser.getResult();

  req.deviceInfo = {
    ip,
    userAgent,
    browser: browser?.name + ' ' + browser?.version,
    os: os?.name + ' ' + os?.version,
    device: device?.model || 'Unknown',
    language: acceptLanguage.split(',')[0] || 'Unknown',
  };

  next();
};