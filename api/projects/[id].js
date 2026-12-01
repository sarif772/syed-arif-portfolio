import {
  readProjects,
  saveProjects,
  isStorageConfigured,
  isAuthorized,
  parseBody,
  normalizeArray,
  setCorsHeaders,
} from '../_lib/projectsStore.js';

export default async function handler(req, res) {
  setCorsHeaders(res);

  if (req.method === 'OPTIONS') {
    return res.status(204).end();
  }

  const { id } = req.query || {};

  if (req.method === 'GET') {
    try {
      const projects = await readProjects();
      const project = projects.find((p) => p.id === id);

      if (!project) {
        return res.status(404).json({
          success: false,
          message: `Project with ID '${id}' not found.`,
        });
      }

      return res.status(200).json({
        success: true,
        data: project,
      });
    } catch (error) {
      console.error('Error fetching project by ID:', error);
      return res.status(500).json({
        success: false,
        message: 'Failed to retrieve project.',
      });
    }
  }

  if (req.method === 'PUT') {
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
      const projects = await readProjects();
      const index = projects.findIndex((p) => p.id === id);

      if (index === -1) {
        return res.status(404).json({
          success: false,
          message: `Project with ID '${id}' not found.`,
        });
      }

      const existing = projects[index];
      const updated = {
        ...existing,
        ...body,
        id: existing.id,
        featured: body.featured !== undefined ? Boolean(body.featured) : existing.featured,
        tags: body.tags !== undefined ? normalizeArray(body.tags) : existing.tags,
        highlights:
          body.highlights !== undefined ? normalizeArray(body.highlights) : existing.highlights,
      };

      projects[index] = updated;
      await saveProjects(projects);

      return res.status(200).json({
        success: true,
        message: 'Project updated successfully!',
        data: updated,
      });
    } catch (error) {
      console.error('Error updating project:', error);
      return res.status(500).json({
        success: false,
        message: error.message || 'Failed to update project.',
      });
    }
  }

  if (req.method === 'DELETE') {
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
      const projects = await readProjects();
      const exists = projects.some((p) => p.id === id);

      if (!exists) {
        return res.status(404).json({
          success: false,
          message: `Project with ID '${id}' not found.`,
        });
      }

      const filtered = projects.filter((p) => p.id !== id);
      await saveProjects(filtered);

      return res.status(200).json({
        success: true,
        message: 'Project deleted successfully.',
        deletedId: id,
      });
    } catch (error) {
      console.error('Error deleting project:', error);
      return res.status(500).json({
        success: false,
        message: error.message || 'Failed to delete project.',
      });
    }
  }

  return res.status(405).json({
    success: false,
    message: `Method ${req.method} not allowed.`,
  });
}
