import { existsSync } from 'node:fs';
import { resolve } from 'node:path';
import { site } from '../data/site';

// Expose only documents that actually exist in the public assets.
export function getDocuments(locale) {
  return [
    { url: site.resumeUrl[locale], label: locale === 'ko' ? '이력서 PDF' : 'Resume PDF' },
  ].filter(doc => doc.url?.startsWith('/') && !doc.url.includes('..') && existsSync(resolve('public', '.' + doc.url)));
}
