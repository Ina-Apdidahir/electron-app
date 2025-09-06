
// electron/main.js
const { app, BrowserWindow } = require('electron');
const path = require('path');
const { spawn } = require('child_process');

let backendProcess = null;
let frontendProcess = null;

function createWindow() {
  const win = new BrowserWindow({
    width: 800,
    height: 600,
  });
  win.loadURL('http://localhost:3000');
}

app.whenReady().then(() => {
  // Start the backend server
  backendProcess = spawn('node', [path.join(__dirname, '..', 'backend', 'server.js')], { stdio: 'inherit' });
  
  // Start the Next.js frontend with the `shell: true` option
  frontendProcess = spawn('npm', ['run', 'dev'], { 
    cwd: path.join(__dirname, '..', 'frontend'), 
    stdio: 'inherit',
    shell: true // <-- Add this line
  });

  // Wait for both to be ready before creating the window
  setTimeout(() => {
    createWindow();
  }, 10000); 
});

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {
    app.quit();
  }
});

app.on('before-quit', () => {
  if (backendProcess) {
    backendProcess.kill();
  }
  if (frontendProcess) {
    frontendProcess.kill();
  }
});