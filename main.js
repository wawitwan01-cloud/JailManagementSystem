
const { app, BrowserWindow, session, shell, Menu } = require('electron');
const path = require('path');
const isDev = !app.isPackaged;

const TARGET_URL = process.env.TARGET_URL || 'https://d1448d89-fee4-4932-acf6-92b96fa2aca9-00-196drz41zrqzh.spock.replit.dev/';

if (!app.requestSingleInstanceLock()) {
  app.quit();
}

function createWindow () {
  const win = new BrowserWindow({
    width: 1200,
    height: 800,
    minWidth: 1024,
    minHeight: 640,
    backgroundColor: '#0b1b2b',
    autoHideMenuBar: true,
    webPreferences: {
      preload: path.join(__dirname, 'preload.js'),
      nodeIntegration: false,
      contextIsolation: true,
      sandbox: true
    }
  });

  // Optional splash screen while loading
  win.loadFile('splash.html');
  const loadTarget = async () => {
    try {
      await new Promise(r => setTimeout(r, 400));
      await win.loadURL(TARGET_URL, { userAgent: 'PDLIS-Desktop/1.0 Chrome' });
    } catch (e) {
      console.error('Failed to load URL', e);
      win.loadFile('offline.html');
    }
  };
  loadTarget();

  // open external links in default browser
  win.webContents.setWindowOpenHandler(({ url }) => {
    shell.openExternal(url);
    return { action: 'deny' };
  });

  // basic fallback for CSP blocks
  session.defaultSession.webRequest.onHeadersReceived((details, callback) => {
    const headers = details.responseHeaders || {};
    // try to relax restrictive CSP only for our target origin if needed (safe-ish demo)
    callback({ cancel: false, responseHeaders: headers });
  });

  if (isDev) {
    win.webContents.once('dom-ready', () => {
      // win.webContents.openDevTools();
    });
  }

  const template = [
    ...(process.platform === 'darwin' ? [{ label: app.name, submenu: [{ role: 'about' }, { role: 'quit' }]}] : []),
    { label: 'View', submenu: [{ role: 'reload' }, { role: 'togglefullscreen' }, { role: 'toggleDevTools' }] },
    { label: 'Window', submenu: [{ role: 'minimize' }, { role: 'close' }] },
    { label: 'Help', submenu: [{ label: 'Open in Browser', click: () => shell.openExternal(TARGET_URL) }] }
  ];
  Menu.setApplicationMenu(Menu.buildFromTemplate(template));
}

app.whenReady().then(() => {
  createWindow();

  app.on('activate', function () {
    if (BrowserWindow.getAllWindows().length === 0) createWindow();
  });
});

app.on('second-instance', () => {
  const win = BrowserWindow.getAllWindows()[0];
  if (win) {
    if (win.isMinimized()) win.restore();
    win.focus();
  }
});

app.on('window-all-closed', function () {
  if (process.platform !== 'darwin') app.quit();
});
