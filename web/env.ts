export const domain = {
  production: process.env.VERCEL_PROJECT_PRODUCTION_URL,
  preview: process.env.VERCEL_BRANCH_URL,
  development: 'localhost',
}[process.env.VERCEL_ENV || 'development'];
