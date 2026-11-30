import { app } from 'electron'
import serve from 'electron-serve'
import path from 'path'
import { createWindow } from './helpers'

const isProd = process.env.NODE_ENV === 'production'

if (isProd) {
  serve({ directory: 'app' })
} else {
  app.setPath('userData', `${app.getPath('userData')} (development)`)
}

;(async () => {
  try {
    console.log('[MAIN] Waiting for Electron...')

    await app.whenReady()

    console.log('[MAIN] Electron ready')

    const mainWindow = createWindow('main', {
      width: 1000,
      height: 600,
      webPreferences: {
        preload: path.join(__dirname, 'preload.js')
      }
    })

    console.log('[MAIN] BrowserWindow created')

    const port = process.argv[2]

    console.log('[MAIN] Loading URL:', `http://localhost:${port}/`)

    await mainWindow.loadURL(`http://localhost:${port}/`)

    console.log('[MAIN] URL loaded')

    mainWindow.webContents.openDevTools()
  } catch (error) {
    console.error('[MAIN] STARTUP ERROR:', error)
  }
})()

app.on('window-all-closed', () => {
  app.quit()
})
