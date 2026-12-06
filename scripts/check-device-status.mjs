// A device's support status lives in one place: `device.status` in its page's frontmatter
// (content/docs/devices/<slug>.mdx). Everything else that states it - the page's own Status
// section, the buying guides, the guide pages - is text a reader (or an AI) sees as written, so
// this check fails the build when any of it says something else.
//
//   🟢 = tested, 🟡 = untested ("should work"), ⚪ = unsupported
//
// Checked:
// - the first marker under a device page's "## Status" heading, against that page;
// - any line elsewhere with a marker and links to device pages, against every page it links;
// - every device linked under a "Tested on real hardware" heading must be tested.

import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';

const root = new URL('..', import.meta.url).pathname;
const docsDir = join(root, 'content/docs');
const devicesDir = join(docsDir, 'devices');

const markers = { '🟢': 'tested', '🟡': 'untested', '⚪': 'unsupported' };
const markerPattern = /🟢|🟡|⚪/u;
const deviceLinkPattern = /\]\(\/devices\/([a-z0-9.-]+)(?:#[^)]*)?\)/g;
// The pages devices/meta.json lists (the index, the buying and setup guides) are no device's.
const overviewPages = new Set(JSON.parse(readFileSync(join(devicesDir, 'meta.json'), 'utf8')).pages);

function statusOf(source) {
  const frontmatter = source.match(/^---\n([\s\S]*?)\n---/);
  if (!frontmatter || !/^device:/m.test(frontmatter[1])) return null;
  const status = frontmatter[1].match(/^ {2}status:\s*"?([a-z]+)"?\s*$/m);
  return status ? status[1] : 'untested';
}

const statuses = new Map();
for (const file of readdirSync(devicesDir)) {
  if (!file.endsWith('.mdx')) continue;
  const status = statusOf(readFileSync(join(devicesDir, file), 'utf8'));
  if (status) statuses.set(file.slice(0, -'.mdx'.length), status);
}

function mdxFiles(dir) {
  return readdirSync(dir).flatMap((name) => {
    const path = join(dir, name);
    if (statSync(path).isDirectory()) return mdxFiles(path);
    return name.endsWith('.mdx') ? [path] : [];
  });
}

const problems = [];

for (const path of mdxFiles(docsDir)) {
  const file = relative(root, path);
  const lines = readFileSync(path, 'utf8').split('\n');
  const slug = path.startsWith(devicesDir) ? relative(devicesDir, path).slice(0, -'.mdx'.length) : null;
  const ownStatus = slug ? statuses.get(slug) : undefined;
  let heading = '';
  let statusSectionChecked = false;

  lines.forEach((line, index) => {
    const where = `${file}:${index + 1}`;
    if (/^#{1,6} /.test(line)) {
      heading = line.replace(/^#+ /, '').trim();
      return;
    }

    const marker = line.match(markerPattern)?.[0];
    const linked = [...line.matchAll(deviceLinkPattern)].map((match) => match[1]);

    for (const target of linked) {
      if (!statuses.has(target) && !overviewPages.has(target)) {
        problems.push(`${where}: links /devices/${target}, which has no device page`);
      }
    }

    if (ownStatus && heading === 'Status' && !statusSectionChecked && marker) {
      statusSectionChecked = true;
      if (markers[marker] !== ownStatus) {
        problems.push(`${where}: the Status section says ${markers[marker]}, the frontmatter says ${ownStatus}`);
      }
      return;
    }

    if (marker && linked.length > 0) {
      for (const target of linked) {
        const status = statuses.get(target);
        if (status && markers[marker] !== status) {
          problems.push(`${where}: marks /devices/${target} ${markers[marker]}, its page says ${status}`);
        }
      }
    }

    if (heading === 'Tested on real hardware') {
      for (const target of linked) {
        const status = statuses.get(target);
        if (status && status !== 'tested') {
          problems.push(`${where}: lists /devices/${target} as tested, its page says ${status}`);
        }
      }
    }
  });
}

if (problems.length > 0) {
  console.error('Device status disagrees with the device pages (content/docs/devices/*.mdx, `device.status`):');
  for (const problem of problems) console.error(`  ${problem}`);
  process.exit(1);
}
console.log(`Device status: ${statuses.size} device pages, every status that mentions them agrees.`);
