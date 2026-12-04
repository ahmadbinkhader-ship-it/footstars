// FootStars desktop shell — prepared by خضر أحمد عريقات
const { app, BrowserWindow, shell } = require('electron');
const path = require('path');
function create() {
  const win = new BrowserWindow({
    width: 1280, height: 860, minWidth: 380, backgroundColor: '#0a4728',
    title: 'نجوم الملاعب FootStars', autoHideMenuBar: true,
    webPreferences: { contextIsolation: true, sandbox: true }
  });
  win.loadFile(path.join(__dirname, 'app', 'index.html'));
  // open every external link in the user's browser
  win.webContents.setWindowOpenHandler(({ url }) => { shell.openExternal(url); return { action: 'deny' }; });
  win.webContents.on('will-navigate', (e, url) => { if (!url.startsWith('file://')) { e.preventDefault(); shell.openExternal(url); } });
}
app.whenReady().then(create);
app.on('window-all-closed', () => app.quit());
