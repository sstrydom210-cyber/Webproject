"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const electron_1 = require("electron");
function captureCredentials() {
    const passwordInputs = Array.from(document.querySelectorAll('input[type="password"]'));
    if (!passwordInputs.length)
        return;
    const form = passwordInputs[0].form;
    const scope = form ?? document;
    const textInputs = Array.from(scope.querySelectorAll('input:not([type]), input[type="text"], input[type="email"]'));
    const username = textInputs.find(input => /user|login|email|phone/i.test(`${input.name} ${input.id} ${input.autocomplete}`))?.value
        || textInputs.find(input => input.value)?.value
        || '';
    const password = passwordInputs[0].value;
    if (password)
        electron_1.ipcRenderer.send('web:credentials', { origin: window.location.origin, username, password });
}
window.addEventListener('DOMContentLoaded', () => {
    document.addEventListener('submit', captureCredentials, true);
    document.addEventListener('click', event => {
        const target = event.target;
        if (!(target instanceof HTMLElement))
            return;
        if (target.closest('button[type="submit"], input[type="submit"], [type="submit"]'))
            captureCredentials();
    }, true);
});
