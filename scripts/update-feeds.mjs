import { readFile, writeFile } from 'node:fs/promises';
import { site } from '../src/content.js';
import { zhSite } from '../src/content.zh.js';
import { loadPosts } from '../src/blog/posts.js';
import { publicRecords, synchronizeUpdates } from '../src/subscriptions.js';

const path = new URL('../content/updates.json', import.meta.url);
let previous = null;
try { previous = JSON.parse(await readFile(path, 'utf8')); }
catch (error) { if (error.code !== 'ENOENT') throw error; }
const localized = await Promise.all([site, zhSite].map(async base => publicRecords(base, await loadPosts(base.locale))));
const { ledger, changed } = synchronizeUpdates(localized.flat(), previous, new Date().toISOString());
if (changed.length || !previous) await writeFile(path, JSON.stringify(ledger, null, 2) + '\n');
console.log(changed.length ? `Recorded ${changed.length} public content revisions in content/updates.json. Include this file in the same commit as the content changes.` : 'No public content changed; subscription versions and dates remain unchanged.');
