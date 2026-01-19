/**
 * Writes environment.prod.ts with API_URL from process.env.
 * Run before ng build so the production build uses the correct backend URL.
 * Set API_URL in Vercel (or in the shell) to your backend, e.g. https://your-app.railway.app/api
 */
const fs = require('fs');
const path = require('path');

const apiUrl = process.env.API_URL || '/api';
const outPath = path.join(__dirname, '..', 'src', 'environments', 'environment.prod.ts');
const content = `export const environment = {
  production: true,
  apiUrl: '${apiUrl.replace(/'/g, "\\'")}'
};
`;

fs.writeFileSync(outPath, content, 'utf8');
console.log('[set-env] environment.prod.ts written with apiUrl:', apiUrl);
