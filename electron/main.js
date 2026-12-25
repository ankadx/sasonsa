/* Sasonsa · masaüstü (Electron) ana süreci
   Web uygulamasını (index.html) pencerede açar; kaydetme, PDF üretimi ve sunum pencerelerini yönetir. */
const { app, BrowserWindow, ipcMain, dialog, shell, Menu, session } = require('electron');
const path = require('path'), fs = require('fs'), os = require('os');
const { pathToFileURL } = require('url');
const updater = require('./updater');

const ROOT = path.join(__dirname, '..');
const ICON = path.join(ROOT, 'build', 'icon.png');
const FILTERS = {
  pdf: [{ name: 'PDF belgesi', extensions: ['pdf'] }],
  pptx: [{ name: 'PowerPoint sunusu', extensions: ['pptx'] }],
  html: [{ name: 'HTML sunum', extensions: ['html'] }],
  json: [{ name: 'Sasonsa proje dosyası', extensions: ['json'] }]
};
let win = null, lastDir = null;

if (!app.requestSingleInstanceLock()) app.quit();
app.on('second-instance', () => { if (win) { if (win.isMinimized()) win.restore(); win.focus(); } });
app.setAppUserModelId('com.ankadx.sasonsa');

const isExternal = url => /^(https?:|mailto:|tel:)/i.test(url);

// Sağ tık menüsü: kes/kopyala/yapıştır ve yazım önerileri
function contextMenu(wc) {
  wc.on('context-menu', (_e, p) => {
    const items = [];
    if (p.misspelledWord) {
      p.dictionarySuggestions.slice(0, 5).forEach(s => items.push({ label: s, click: () => wc.replaceMisspelling(s) }));
      if (!p.dictionarySuggestions.length) items.push({ label: 'Öneri yok', enabled: false });
      items.push({ label: 'Sözlüğe ekle', click: () => wc.session.addWordToSpellCheckerDictionary(p.misspelledWord) }, { type: 'separator' });
    }
    if (p.isEditable) items.push({ label: 'Kes', role: 'cut', enabled: p.editFlags.canCut }, { label: 'Kopyala', role: 'copy', enabled: p.editFlags.canCopy }, { label: 'Yapıştır', role: 'paste', enabled: p.editFlags.canPaste }, { type: 'separator' }, { label: 'Tümünü seç', role: 'selectAll' });
    else if (p.selectionText) items.push({ label: 'Kopyala', role: 'copy' });
    if (p.linkURL && isExternal(p.linkURL)) items.push({ type: 'separator' }, { label: 'Bağlantıyı tarayıcıda aç', click: () => shell.openExternal(p.linkURL) });
    if (items.length) Menu.buildFromTemplate(items).popup();
  });
}

// Dış bağlantılar tarayıcıda açılsın; uygulama içinde başka sayfaya gidilmesin
function guard(wc) {
  wc.on('will-navigate', (e, url) => { if (!url.startsWith('file:') && !url.startsWith('blob:')) { e.preventDefault(); if (isExternal(url)) shell.openExternal(url); } });
}

function createWindow() {
  win = new BrowserWindow({
    width: 1480, height: 920, minWidth: 1100, minHeight: 680, show: false, title: 'Sasonsa',
    backgroundColor: '#0f1115', icon: ICON, autoHideMenuBar: true,
    webPreferences: { preload: path.join(__dirname, 'preload.js'), contextIsolation: true, sandbox: true, spellcheck: true }
  });
  win.once('ready-to-show', () => { win.maximize(); win.show(); });
  // Pencere başlığında sürüm görünsün (destek için: "hangi sürüm kurulu?")
  win.on('page-title-updated', (e, t) => { e.preventDefault(); win.setTitle(t + ' · v' + app.getVersion()); });
  win.loadFile(path.join(ROOT, 'index.html'));
  guard(win.webContents); contextMenu(win.webContents);

  // "Sun" düğmesi sunumu blob: adresinde yeni pencerede açar
  win.webContents.setWindowOpenHandler(({ url }) => {
    if (url.startsWith('blob:')) return {
      action: 'allow',
      overrideBrowserWindowOptions: { width: 1280, height: 760, backgroundColor: '#000000', autoHideMenuBar: true, icon: ICON, title: 'Sasonsa · Sunum', webPreferences: { contextIsolation: true, sandbox: true } }
    };
    if (isExternal(url)) shell.openExternal(url);
    return { action: 'deny' };
  });
  win.webContents.on('did-create-window', child => {
    child.maximize(); guard(child.webContents);
    child.webContents.setWindowOpenHandler(({ url }) => { if (isExternal(url)) shell.openExternal(url); return { action: 'deny' }; });
    // Sunum tam ekran başlasın (Esc ile çıkılır)
    child.webContents.once('did-finish-load', () => child.webContents.executeJavaScript('document.documentElement.requestFullscreen().catch(() => {})', true).catch(() => {}));
  });

  // F11: tam ekran, Ctrl+Shift+I: geliştirici araçları
  win.webContents.on('before-input-event', (e, i) => {
    if (i.type !== 'keyDown') return;
    if (i.key === 'F11') { win.setFullScreen(!win.isFullScreen()); e.preventDefault(); }
    if (i.control && i.shift && i.key.toLowerCase() === 'i') { win.webContents.toggleDevTools(); e.preventDefault(); }
  });
}

async function askPath(name) {
  // Otomatik testler için: SASONSA_SAVE_DIR verilirse pencere açmadan oraya yaz
  if (process.env.SASONSA_SAVE_DIR) return path.join(process.env.SASONSA_SAVE_DIR, name);
  const ext = (name.match(/\.([a-z]+)$/i) || [])[1] || '';
  const r = await dialog.showSaveDialog(win, {
    title: 'Kaydet', defaultPath: path.join(lastDir || app.getPath('documents'), name),
    filters: [...(FILTERS[ext.toLowerCase()] || []), { name: 'Tüm dosyalar', extensions: ['*'] }]
  });
  if (r.canceled || !r.filePath) return null;
  lastDir = path.dirname(r.filePath);
  return r.filePath;
}

ipcMain.handle('save-file', async (_e, name, bytes) => {
  const file = await askPath(name);
  if (!file) return { canceled: true };
  await fs.promises.writeFile(file, Buffer.from(bytes));
  return { path: file };
});

// PDF: yazdırma sayfasını gizli pencerede açıp her slaytı bir sayfa olarak basar
ipcMain.handle('save-pdf', async (_e, html, name) => {
  const file = await askPath(name);
  if (!file) return { canceled: true };
  const tmp = path.join(os.tmpdir(), 'sasonsa-print-' + process.pid + '-' + Date.now() + '.html');
  let pw = null;
  try {
    // Yazı tiplerini internet yerine uygulamanın içinden yükle
    const fontsCss = pathToFileURL(path.join(ROOT, 'fonts', 'fonts.css')).href;
    html = html.replace(/<link rel="preconnect"[^>]*>/g, '').replace(/<link href="https:\/\/fonts\.googleapis\.com[^"]*" rel="stylesheet">/, '<link href="' + fontsCss + '" rel="stylesheet">');
    await fs.promises.writeFile(tmp, html, 'utf8');
    pw = new BrowserWindow({ show: false, width: 1920, height: 1080, webPreferences: { sandbox: true, contextIsolation: true } });
    await pw.loadFile(tmp);
    for (let i = 0; i < 150; i++) {
      if (await pw.webContents.executeJavaScript('document.documentElement.dataset.ready === "1"')) break;
      await new Promise(r => setTimeout(r, 100));
    }
    const pdf = await pw.webContents.printToPDF({ preferCSSPageSize: true, printBackground: true, margins: { top: 0, bottom: 0, left: 0, right: 0 } });
    await fs.promises.writeFile(file, pdf);
    return { path: file };
  } catch (err) {
    return { error: String(err && err.message || err) };
  } finally {
    if (pw && !pw.isDestroyed()) pw.destroy();
    fs.promises.unlink(tmp).catch(() => {});
  }
});

ipcMain.handle('show-in-folder', (_e, p) => { if (p) shell.showItemInFolder(p); });

app.whenReady().then(() => {
  Menu.setApplicationMenu(null);
  session.defaultSession.setSpellCheckerLanguages(['tr', 'en-US']);
  // Başka yollarla başlayan indirmeler de kaydetme penceresine gitsin
  session.defaultSession.on('will-download', (e, item) => {
    const name = item.getFilename();
    const file = dialog.showSaveDialogSync(win, { title: 'Kaydet', defaultPath: path.join(lastDir || app.getPath('documents'), name) });
    if (!file) return item.cancel();
    lastDir = path.dirname(file); item.setSavePath(file);
  });
  createWindow();
  updater.setup(() => win);
});
app.on('window-all-closed', () => app.quit());
