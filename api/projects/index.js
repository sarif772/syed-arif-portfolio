import {
  readProjects,
  saveProjects,
  isStorageConfigured,
  isAuthorized,
  parseBody,
  normalizeArray,
  generateSlug,
  setCorsHeaders,
} from '../_lib/projectsStore.js';

export default async function handler(req, res) {
  setCorsHeaders(res);

  if (req.method === 'OPTIONS') {
    return res.status(204).end();
  }

  if (req.method === 'GET') {
    try {
      const projects = await readProjects();
      const { category, featured } = req.query || {};
      let filtered = projects;

      if (category && String(category).toLowerCase() !== 'all') {
        filtered = filtered.filter(
          (p) => p.category?.toLowerCase() === String(category).toLowerCase()
        );
      }

      if (featured !== undefined) {
        const isFeatured = featured === 'true';
        filtered = filtered.filter((p) => Boolean(p.featured) === isFeatured);
      }

      return res.status(200).json({
        success: true,
        count: filtered.length,
        storageConfigured: isStorageConfigured(),
        data: filtered,
      });
    } catch (error) {
      console.error('Error reading projects:', error);
      return res.status(500).json({
        success: false,
        message: 'Failed to retrieve project information.',
        error: error.message,
      });
    }
  }

  if (req.method === 'POST') {
    if (!isAuthorized(req)) {
      return res.status(403).json({
        success: false,
        message: 'Unauthorized: Valid admin credentials required.',
      });
    }

    if (!isStorageConfigured()) {
      return res.status(503).json({
        success: false,
        message:
          'Cloud database is not connected yet. Connect Upstash Redis in Vercel Storage and redeploy.',
      });
    }

    try {
      const body = parseBody(req);
      const {
        title,
        subtitle,
        period,
        category,
        featured,
        badge,
        description,
        longDescription,
        researchDirection,
        tags,
        link,
        highlights,
      } = body;

      if (!title || !description) {
        return res.status(400).json({
          success: false,
          message: 'Title and Description are required.',
        });
      }

      const projects = await readProjects();

      const baseSlug = generateSlug(title);
      let uniqueSlug = baseSlug;
      let counter = 1;
      while (projects.some((p) => p.id === uniqueSlug)) {
        uniqueSlug = `${baseSlug}-${counter++}`;
      }

      const newProject = {
        id: uniqueSlug,
        title: String(title).trim(),
        subtitle: subtitle ? String(subtitle).trim() : '',
        period: period ? String(period).trim() : new Date().getFullYear().toString(),
        category: category ? String(category).trim() : 'GenAI',
        featured: Boolean(featured),
        badge: badge ? String(badge).trim() : Boolean(featured) ? 'Featured Research' : '',
        description: String(description).trim(),
        longDescription: longDescription
          ? String(longDescription).trim()
          : String(description).trim(),
        researchDirection: researchDirection ? String(researchDirection).trim() : '',
        tags: normalizeArray(tags),
        link: link ? String(link).trim() : '',
        highlights: normalizeArray(highlights),
      };

      const updatedProjects = [newProject, ...projects];
      await saveProjects(updatedProjects);

      return res.status(201).json({
        success: true,
        message: 'Project created successfully!',
        data: newProject,
      });
    } catch (error) {
      console.error('Error creating project:', error);
      return res.status(500).json({
        success: false,
        message: error.message || 'Failed to create project.',
      });
    }
  }

  return res.status(405).json({
    success: false,
    message: `Method ${req.method} not allowed.`,
  });
}
