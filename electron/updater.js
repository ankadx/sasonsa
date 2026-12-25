/* Sasonsa · otomatik güncelleme
   Kurulu uygulama açılışta ve sonra 4 saatte bir GitHub'daki ankadx/sasonsa-surumler deposuna bakar.
   Yeni sürüm varsa arka planda indirir, bitince kullanıcıya "şimdi yeniden başlat / sonra" diye sorar.
   "Sonra" denirse güncelleme uygulama kapanırken kendiliğinden kurulur. */
const { app, dialog } = require('electron');
const path = require('path'), fs = require('fs');

function log(...a) {
  const line = new Date().toISOString() + ' ' + a.map(x => x instanceof Error ? x.message : String(x)).join(' ') + '\n';
  try { fs.appendFileSync(path.join(app.getPath('userData'), 'guncelleme.log'), line); } catch {}
}

function setup(getWindow) {
  // Geliştirme modunda (npm start) ve taşınabilir sürümde güncelleme yok
  if (!app.isPackaged || process.env.PORTABLE_EXECUTABLE_DIR) return;
  let autoUpdater;
  try { ({ autoUpdater } = require('electron-updater')); } catch (e) { log('electron-updater yüklenemedi', e); return; }

  autoUpdater.logger = { info: m => log('bilgi', m), warn: m => log('uyarı', m), error: m => log('hata', m), debug: () => {} };
  autoUpdater.autoDownload = true;
  autoUpdater.autoInstallOnAppQuit = true;
  autoUpdater.disableWebInstaller = true;

  let asked = false;
  autoUpdater.on('update-downloaded', async info => {
    log('indirildi', info.version);
    // Otomatik testler için: sormadan kur
    if (process.env.SASONSA_UPDATE_TEST) return autoUpdater.quitAndInstall(true, true);
    if (asked) return;
    asked = true;
    const win = getWindow();
    const opts = {
      type: 'info', title: 'Sasonsa güncellemesi', buttons: ['Şimdi yeniden başlat', 'Sonra'], defaultId: 0, cancelId: 1, noLink: true,
      message: 'Sasonsa ' + info.version + ' sürümü hazır.',
      detail: 'Güncellemeyi kurmak için uygulama yeniden başlatılacak. Projeleriniz korunur.\n"Sonra" derseniz güncelleme, uygulamayı kapattığınızda kurulur.'
    };
    const r = win && !win.isDestroyed() ? await dialog.showMessageBox(win, opts) : await dialog.showMessageBox(opts);
    if (r.response === 0) setImmediate(() => autoUpdater.quitAndInstall(true, true));
  });
  autoUpdater.on('error', e => log('hata', e));

  const check = () => autoUpdater.checkForUpdates().catch(e => log('kontrol edilemedi', e));
  setTimeout(check, 5000);
  setInterval(check, 4 * 60 * 60 * 1000);
}

module.exports = { setup };
