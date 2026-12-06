const { app, BrowserWindow } = require('electron');
const path = require('path');

function createWindow() {
  const win = new BrowserWindow({
    width: 1400,
    height: 900,
    backgroundColor: '#0e0f11',   // dark, no white flash on startup
    title: 'ARGO',
    icon: path.join(__dirname, 'argoicon.ico'), // taskbar/window icon
    autoHideMenuBar: true,        // Alt shows the menu if ever needed
    webPreferences: {
      // sandbox defaults are fine; we only need localStorage, which
      // persists in %APPDATA%/argo automatically
    }
  });
  win.loadFile(path.join(__dirname, 'argo.html'));
}

app.whenReady().then(() => {
  createWindow();
  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) createWindow();
  });
});

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') app.quit();
});
