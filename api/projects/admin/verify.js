import {
  getAdminPassword,
  isStorageConfigured,
  parseBody,
  setCorsHeaders,
} from '../../_lib/projectsStore.js';

export default async function handler(req, res) {
  setCorsHeaders(res);

  if (req.method === 'OPTIONS') {
    return res.status(204).end();
  }

  if (req.method !== 'POST') {
    return res.status(405).json({
      success: false,
      message: `Method ${req.method} not allowed.`,
    });
  }

  try {
    const { password } = parseBody(req);
    const expected = getAdminPassword();

    if (!password || password !== expected) {
      return res.status(401).json({
        success: false,
        message: 'Invalid admin password.',
      });
    }

    return res.status(200).json({
      success: true,
      storageConfigured: isStorageConfigured(),
      message: 'Admin authentication successful.',
    });
  } catch (error) {
    console.error('Admin verification error:', error);
    return res.status(500).json({
      success: false,
      message: 'Authentication failed.',
    });
  }
}
