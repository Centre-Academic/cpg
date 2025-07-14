export const environment = process.env.NODE_ENV || 'development';
export const apiVersion = process.env.SANITY_STUDIO_API_VERSION || '2025-06-18';
export const token = process.env.SANITY_STUDIO_ACCESS_TOKEN || '';
export const projectId = process.env.SANITY_STUDIO_PROJECT_ID || '';
export const domain = {
    production: process.env.VERCEL_PROJECT_PRODUCTION_URL,
    development: process.env.VERCEL_BRANCH_URL || 'localhost',
}[environment];
