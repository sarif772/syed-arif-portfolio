import { isStorageConfigured, setCorsHeaders } from './_lib/projectsStore.js';

export default function handler(req, res) {
  setCorsHeaders(res);

  return res.status(200).json({
    status: 'ok',
    timestamp: new Date().toISOString(),
    service: 'Syed Arif Hussain Portfolio API (Vercel Serverless)',
    storageConfigured: isStorageConfigured(),
  });
}
