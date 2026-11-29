const { execFileSync } = require('node:child_process');
const fs = require('node:fs');
const path = require('node:path');

const idsToPackage = new Set(["jakob-city-variations", "jakob-diagonal-ornaments", "jakob_street_skins", "disable-fertilities-jakob", "disable-street-jakob", "disable-railway-jakob"]);
const out = path.resolve('out');
let count = 0;
for (const folder of fs.readdirSync(out, { withFileTypes: true })) {
  if (!folder.isDirectory()) continue;
  const metadata = path.join(out, folder.name, 'modinfo.json');
  if (!fs.existsSync(metadata)) continue;
  const mod = JSON.parse(fs.readFileSync(metadata, 'utf8'));
  if (!idsToPackage.has(mod.ModID)) continue;
  const name = mod.ModName.English.replace(' (Jakob)', '').replace(/ /g, '-').replace(/[,']/g, '');
  const archive = path.join(out, `${name}-${mod.Version}.zip`);
  console.log(`Package ${path.basename(archive)}`);
  execFileSync('tar', ['-ca', '-f', archive, '-C', out, folder.name], { stdio: 'inherit' });
  count++;
}
if (!count) throw new Error('No built mods to package; run the build first.');
