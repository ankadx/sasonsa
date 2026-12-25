/* Sasonsa · yeni sürüm yayınla
   Kullanım: package.json içindeki "version" alanını artırın (ör. 1.0.1 → 1.0.2), sonra:  npm run release
   Kurulum ve taşınabilir exe'leri üretir, GitHub'daki ankadx/sasonsa-surumler deposuna yeni sürüm olarak yükler.
   Kurulu uygulamalar bir sonraki açılışta (ya da en geç 4 saat içinde) güncellemeyi kendiliğinden alır.
   Sürüm notu (isteğe bağlı): SASONSA_NOTES="Yenilikler…" npm run release
   Gerekli: `gh auth login` ile giriş yapılmış GitHub CLI (ankadx organizasyonunda yazma yetkisiyle). */
const { execSync, spawnSync } = require('child_process');
const path = require('path');

const root = path.join(__dirname, '..');
const pkg = require(path.join(root, 'package.json'));
const { owner, repo } = pkg.build.publish[0];
const tag = 'v' + pkg.version;
const sh = cmd => execSync(cmd, { cwd: root, stdio: ['ignore', 'pipe', 'pipe'] }).toString().trim();

let token = process.env.GH_TOKEN || process.env.GITHUB_TOKEN;
if (!token) {
  try { token = sh('gh auth token'); } catch {}
}
if (!token) {
  console.error('GitHub yetkisi bulunamadı. Önce "gh auth login" çalıştırın ya da GH_TOKEN ortam değişkenini ayarlayın.');
  process.exit(1);
}

let exists = false;
try { sh(`gh release view ${tag} -R ${owner}/${repo}`); exists = true; } catch {}
if (exists) {
  console.error(`${tag} zaten yayınlanmış. package.json içindeki "version" alanını artırıp tekrar deneyin.`);
  process.exit(1);
}

console.log(`Sasonsa ${tag} hazırlanıyor…`);
const dist = path.join(root, pkg.build.directories.output || 'dist');
require('fs').rmSync(dist, { recursive: true, force: true });
const bin = path.join(root, 'node_modules', '.bin', process.platform === 'win32' ? 'electron-builder.cmd' : 'electron-builder');
const b = spawnSync(bin, ['--win', 'nsis', 'portable', '--publish', 'never'], { cwd: root, stdio: 'inherit', shell: true });
if (b.status !== 0) process.exit(b.status || 1);

// Büyük dosyaları GitHub CLI ile yükle (electron-builder'ın yükleyicisi 100 MB üstünde kopabiliyor)
const files = ['latest.yml', `Sasonsa-Kurulum-${pkg.version}.exe`, `Sasonsa-Kurulum-${pkg.version}.exe.blockmap`, `Sasonsa-Tasinabilir-${pkg.version}.exe`];
const notes = process.env.SASONSA_NOTES || `Sasonsa ${pkg.version}`;
console.log(`\n${owner}/${repo} deposuna yükleniyor (birkaç dakika sürebilir)…`);
const u = spawnSync('gh', ['release', 'create', tag, '-R', `${owner}/${repo}`, '--title', `Sasonsa ${pkg.version}`, '--notes', notes, ...files.map(f => path.join(dist, f))],
  { cwd: root, stdio: 'inherit', env: { ...process.env, GH_TOKEN: token } });
if (u.status !== 0) {
  console.error(`Yükleme tamamlanamadı. Yarım kalan sürümü silip tekrar deneyin:  gh release delete ${tag} -R ${owner}/${repo} --cleanup-tag -y`);
  process.exit(u.status || 1);
}
console.log(`\nTamam: https://github.com/${owner}/${repo}/releases/tag/${tag}`);
