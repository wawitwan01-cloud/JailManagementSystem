
# PDLIS Desktop (Electron)

A desktop wrapper for the PDLIS web app.

## Quick Start (Windows)
1. Install **Node.js LTS** from https://nodejs.org (includes npm).
2. Extract this ZIP.
3. Open a terminal in the extracted folder and run:
   ```bash
   npm install
   npm run dev
   ```
   This launches the desktop window pointing to your PDLIS URL.

## Build Installers
- Windows:
  ```bash
  npm run make:win
  ```
  Outputs `dist/PDLIS Desktop Setup x.x.x.exe`

- macOS:
  ```bash
  npm run make:mac
  ```

- Linux:
  ```bash
  npm run make:linux
  ```

## Configure Target URL
By default it loads:
```
https://d1448d89-fee4-4932-acf6-92b96fa2aca9-00-196drz41zrqzh.spock.replit.dev/
```
To change, run with an environment variable:
```bash
set TARGET_URL=https://your-domain.example.com/
npm run dev
```

## Notes
- This wrapper does not include the PHP backend; it simply loads your hosted web app.
- For offline capability, consider adding a PWA service worker and caching on the web app itself, or a future bundle with PHP Desktop / local server.
