"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const electron_1 = require("electron");
const api = {
    getState: () => electron_1.ipcRenderer.invoke('browser:get-state'),
    createTab: (url) => electron_1.ipcRenderer.invoke('tabs:create', url),
    closeTab: (id) => electron_1.ipcRenderer.invoke('tabs:close', id),
    activateTab: (id) => electron_1.ipcRenderer.invoke('tabs:activate', id),
    restoreClosedTab: () => electron_1.ipcRenderer.invoke('tabs:restore'),
    restoreClosedTabAt: (index) => electron_1.ipcRenderer.invoke('tabs:restore-at', index),
    navigate: (url) => electron_1.ipcRenderer.invoke('browser:navigate', url),
    command: (command) => electron_1.ipcRenderer.invoke('browser:command', command),
    toggleBookmark: () => electron_1.ipcRenderer.invoke('bookmarks:toggle'),
    saveBookmark: (bookmark) => electron_1.ipcRenderer.invoke('bookmarks:save', bookmark),
    removeBookmark: (id) => electron_1.ipcRenderer.invoke('bookmarks:remove', id),
    addToReadingList: () => electron_1.ipcRenderer.invoke('reading-list:add'),
    removeFromReadingList: (id) => electron_1.ipcRenderer.invoke('reading-list:remove', id),
    setSidebarOpen: (open) => electron_1.ipcRenderer.invoke('sidebar:set-open', open),
    chooseDownloadDirectory: () => electron_1.ipcRenderer.invoke('settings:choose-download-directory'),
    clearHistory: () => electron_1.ipcRenderer.invoke('history:clear'),
    removeHistory: (id) => electron_1.ipcRenderer.invoke('history:remove', id),
    updateSettings: (settings) => electron_1.ipcRenderer.invoke('settings:update', settings),
    clearData: () => electron_1.ipcRenderer.invoke('browser:clear-data'),
    openDownload: (id) => electron_1.ipcRenderer.invoke('downloads:open', id),
    cancelDownload: (id) => electron_1.ipcRenderer.invoke('downloads:cancel', id),
    openDownloadsFolder: () => electron_1.ipcRenderer.invoke('downloads:open-folder'),
    getPasswords: () => electron_1.ipcRenderer.invoke('passwords:list'),
    addPassword: (origin, username, password) => electron_1.ipcRenderer.invoke('passwords:add', origin, username, password),
    updatePassword: (id, origin, username, password) => electron_1.ipcRenderer.invoke('passwords:update', id, origin, username, password),
    revealPassword: (id) => electron_1.ipcRenderer.invoke('passwords:reveal', id),
    removePassword: (id) => electron_1.ipcRenderer.invoke('passwords:remove', id),
    installExtension: () => electron_1.ipcRenderer.invoke('extensions:install'),
    setExtensionEnabled: (id, enabled) => electron_1.ipcRenderer.invoke('extensions:set-enabled', id, enabled),
    removeExtension: (id) => electron_1.ipcRenderer.invoke('extensions:remove', id),
    openExtensionPopup: (id) => electron_1.ipcRenderer.invoke('extensions:open-popup', id),
    createProfile: (name) => electron_1.ipcRenderer.invoke('profiles:create', name),
    switchProfile: (id) => electron_1.ipcRenderer.invoke('profiles:switch', id),
    createPrivateTab: () => electron_1.ipcRenderer.invoke('tabs:create-private'),
    setTabGroup: (id, name, color) => electron_1.ipcRenderer.invoke('tabs:group', id, name, color),
    importBookmarks: () => electron_1.ipcRenderer.invoke('bookmarks:import'),
    exportBookmarks: () => electron_1.ipcRenderer.invoke('bookmarks:export'),
    pauseDownload: (id) => electron_1.ipcRenderer.invoke('downloads:pause', id),
    resumeDownload: (id) => electron_1.ipcRenderer.invoke('downloads:resume', id),
    translatePage: (language) => electron_1.ipcRenderer.invoke('browser:translate', language),
    pictureInPicture: () => electron_1.ipcRenderer.invoke('browser:picture-in-picture'),
    duplicateTab: (id) => electron_1.ipcRenderer.invoke('tabs:duplicate', id),
    toggleTabPin: (id) => electron_1.ipcRenderer.invoke('tabs:pin', id),
    toggleTabMute: (id) => electron_1.ipcRenderer.invoke('tabs:mute', id),
    findInPage: (query) => electron_1.ipcRenderer.invoke('browser:find', query),
    stopFindInPage: () => electron_1.ipcRenderer.invoke('browser:find-stop'),
    setWindowAction: (action) => electron_1.ipcRenderer.invoke('window:action', action),
    focusAddressBar: () => electron_1.ipcRenderer.send('address:focus'),
    onState: (callback) => {
        const listener = (_event, state) => callback(state);
        electron_1.ipcRenderer.on('browser:state', listener);
        return () => electron_1.ipcRenderer.removeListener('browser:state', listener);
    },
    onAddressFocus: (callback) => {
        const listener = () => callback();
        electron_1.ipcRenderer.on('address:focus', listener);
        return () => electron_1.ipcRenderer.removeListener('address:focus', listener);
    },
    onFind: (callback) => {
        const listener = () => callback();
        electron_1.ipcRenderer.on('address:find', listener);
        return () => electron_1.ipcRenderer.removeListener('address:find', listener);
    }
};
electron_1.contextBridge.exposeInMainWorld('nova', api);
