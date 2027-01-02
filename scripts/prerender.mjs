import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const distDir = path.join(rootDir, 'dist');
const ssrDir = path.join(rootDir, 'dist-ssr');

const templatePath = path.join(distDir, 'index.html');
const template = fs.readFileSync(templatePath, 'utf-8');

const serverEntryUrl = pathToFileURL(path.join(ssrDir, 'entry-server.js')).href;
const { render } = await import(serverEntryUrl);

function injectHtml(baseHtml, appHtml) {
  if (!baseHtml.includes('<div id="root"></div>')) {
    throw new Error('Could not find <div id="root"></div> placeholder in dist/index.html');
  }
  return baseHtml.replace('<div id="root"></div>', `<div id="root">${appHtml}</div>`);
}

function applySignupMeta(html) {
  const signupTitle = 'Start your 14-day free trial | Servton';
  const signupDesc =
    'Create your Servton account. Try Starter ($45 a month) or Pro ($119 a month) free for 14 days, no credit card needed.';
  const signupUrl = 'https://www.servton.com/signup';

  return html
    .replace(/<title>[\s\S]*?<\/title>/, `<title>${signupTitle}</title>`)
    .replace(
      /<meta\s+name="description"\s+content="[\s\S]*?"\s*\/>/,
      `<meta name="description" content="${signupDesc}" />`
    )
    .replace(
      /<meta\s+property="og:title"\s+content="[\s\S]*?"\s*\/>/,
      `<meta property="og:title" content="${signupTitle}" />`
    )
    .replace(
      /<meta\s+property="og:description"\s+content="[\s\S]*?"\s*\/>/,
      `<meta property="og:description" content="${signupDesc}" />`
    )
    .replace(
      /<meta\s+property="og:url"\s+content="[\s\S]*?"\s*\/>/,
      `<meta property="og:url" content="${signupUrl}" />`
    )
    .replace(
      /<meta\s+name="twitter:title"\s+content="[\s\S]*?"\s*\/>/,
      `<meta name="twitter:title" content="${signupTitle}" />`
    )
    .replace(
      /<meta\s+name="twitter:description"\s+content="[\s\S]*?"\s*\/>/,
      `<meta name="twitter:description" content="${signupDesc}" />`
    )
    .replace(
      /<link\s+rel="canonical"\s+href="[\s\S]*?"\s*\/>/,
      `<link rel="canonical" href="${signupUrl}" />`
    );
}

// 1. Pre-render home page -> dist/index.html
const homeAppHtml = render('/');
const homeHtml = injectHtml(template, homeAppHtml);
fs.writeFileSync(templatePath, homeHtml, 'utf-8');

// 2. Pre-render signup page -> dist/signup/index.html
const signupAppHtml = render('/signup');
const signupHtml = injectHtml(applySignupMeta(template), signupAppHtml);
const signupDir = path.join(distDir, 'signup');
fs.mkdirSync(signupDir, { recursive: true });
fs.writeFileSync(path.join(signupDir, 'index.html'), signupHtml, 'utf-8');

// Clean temporary SSR bundle
fs.rmSync(ssrDir, { recursive: true, force: true });

console.log('Pre-rendered dist/index.html and dist/signup/index.html successfully.');
