import fs from 'node:fs';

export function getBuildName(mode: string) {
  const pkg = JSON.parse(fs.readFileSync('./package.json', 'utf8'));
  const name = pkg.name?.replace(/[^a-z0-9-_]/gi, '') || 'ext';
  const version = pkg.version?.replace(/[^0-9]/g, '_') || '0_0_0';
  const now = new Date();
  const hh = now.getHours().toString().padStart(2, '0');
  const MM = now.getMinutes().toString().padStart(2, '0');
  const dd = now.getDate().toString().padStart(2, '0');
  const mm = (now.getMonth() + 1).toString().padStart(2, '0');
  const yy = now.getFullYear().toString().slice(-2);
  const formattedDate = `${hh}_${MM}_${dd}_${mm}_${yy}`;
  return `${name}-${version}-${mode}-${formattedDate}`;
}
