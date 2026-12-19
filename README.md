# Nova Browser

Nova Browser is an Electron desktop browser built with React, TypeScript, and Vite. Web pages run in isolated Electron `WebContentsView` instances; the React renderer never hosts sites in iframes or receives Node.js access.

## Requirements

- Node.js 20.19+ or 22.12+
- npm

## Development

```sh
npm install
npm run dev
```

The development command starts Vite, watches and compiles the Electron main/preload code, and launches the desktop app.

## Production

```sh
npm run typecheck
npm run build
npm start
```

To create a distributable for the current operating system:

```sh
npm run package
```

Packaged artifacts are written to `release/`. Browser bookmarks, history, settings, downloads metadata, and the last open tabs are stored in Nova Browser's dedicated user-data directory, separate from other apps. The startup setting controls whether previous tabs are restored.

## Browser controls

- `Ctrl+T`, `Ctrl+W`, `Ctrl+Shift+T`: create, close, and restore tabs
- `Ctrl+Shift+N`: open a private tab
- `Ctrl+L`: focus the address bar; `Ctrl+R`: reload
- `Ctrl+D`: toggle the current page's bookmark
- `Ctrl+H`, `Ctrl+J`: open history and downloads
- `Ctrl++`, `Ctrl+-`, `Ctrl+0`: zoom
- `Ctrl+F`: find in page
- `Ctrl+Shift+R`: reader view
- `Alt+Left`, `Alt+Right`: navigate history
- `F11`: toggle fullscreen

The library includes bookmarks, history, downloads, and a reading list. Bookmarks can be imported from and exported to standard HTML bookmark files. Tab menus provide duplicate, pin, mute, reader, and tab-group actions. Downloads can be paused and resumed while they are active; resume support depends on the download server.

Private tabs use a temporary session and are excluded from history, recently closed tabs, and session restore. Their cookies and site storage are cleared after the last private tab is closed. Separate browser profiles isolate bookmarks, history, settings, and site data; switching profiles restarts Nova.

Page translation opens the selected page in Google Translate only after explicit confirmation; the page URL and its contents may be shared with Google. Picture-in-picture is available from the browser menu or a video's context menu. Installed extensions with a toolbar popup can be opened from the toolbar.

The settings page includes theme, homepage, startup, download location, pop-up blocking, JavaScript, DNT, and browser-data controls. Nova can fill a locally stored autofill profile, but does not collect or store entered passwords.

Website permission requests are presented for user approval. Web content uses context isolation, sandboxing, and disabled Node integration.

## Extensions

Open **Extensions** from the toolbar or library sidebar and choose **Load unpacked** to select a local Chromium extension folder containing a `manifest.json` (Manifest V2 or V3). Nova asks for confirmation before loading it and stores its folder path and enabled state so it can be reloaded on startup. Extensions are executable code with permissions to interact with web pages; install only extensions you trust. Packed `.crx` files and an online extension store are not supported.
