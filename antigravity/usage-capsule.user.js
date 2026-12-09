// ==UserScript==
// @name           ⚙ [Antigravity] Usage Capsule
// @namespace      github.com/koresent/userscripts
// @version        1.0.1
// @description    Mounts the usage-monitor capsule overlay in Antigravity Web UI (agy.lan) via zen-bridge
// @author         Koresent
// @license        GPL-3.0
// @icon           data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI2NCIgaGVpZ2h0PSI2NCIgdmlld0JveD0iMCAwIDY0IDY0Ij48ZGVmcz48bGluZWFyR3JhZGllbnQgaWQ9ImFnIiB4MT0iMCUiIHkxPSIxMDAlIiB4Mj0iMTAwJSIgeTI9IjAlIj48c3RvcCBvZmZzZXQ9IjAlIiBzdG9wLWNvbG9yPSIjODNhNTk4Ii8+PHN0b3Agb2Zmc2V0PSI0MCUiIHN0b3AtY29sb3I9IiNiOGJiMjYiLz48c3RvcCBvZmZzZXQ9Ijc1JSIgc3RvcC1jb2xvcj0iI2ZhYmQyZiIvPjxzdG9wIG9mZnNldD0iMTAwJSIgc3RvcC1jb2xvcj0iI2ZiNDkzNCIvPjwvbGluZWFyR3JhZGllbnQ+PC9kZWZzPjxjaXJjbGUgY3g9IjMyIiBjeT0iMzIiIHI9IjMwIiBmaWxsPSIjMWQyMDIxIiBzdHJva2U9IiM1MDQ5NDUiIHN0cm9rZS13aWR0aD0iMS41Ii8+PGcgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoMTMsMTMpIHNjYWxlKDEuNTgpIj48cGF0aCBkPSJNMjEuNzUxIDIyLjYwN2MxLjM0IDEuMDA1IDMuMzUuMzM1IDEuNTA4LTEuNTA4QzE3LjczIDE1Ljc0IDE4LjkwNCAxIDEyLjAzNyAxIDUuMTcgMSA2LjM0MiAxNS43NC44MTUgMjEuMWMtMi4wMSAyLjAwOS4xNjcgMi41MTEgMS41MDcgMS41MDYgNS4xOTItMy41MTcgNC44NTctOS43MTQgOS43MTUtOS43MTQgNC44NTcgMCA0LjUyMiA2LjE5NyA5LjcxNCA5LjcxNXoiIGZpbGw9InVybCgjYWcpIi8+PC9nPjxjaXJjbGUgY3g9IjUxIiBjeT0iNTEiIHI9IjkuNSIgZmlsbD0iIzI4MjgyOCIgc3Ryb2tlPSIjNTA0OTQ1IiBzdHJva2Utd2lkdGg9IjEuNSIvPjxwYXRoIGQ9Ik00NS41IDUzLjVhNiA2IDAgMCAxIDExIDAiIGZpbGw9Im5vbmUiIHN0cm9rZT0iI2I4YmIyNiIgc3Ryb2tlLXdpZHRoPSIyIiBzdHJva2UtbGluZWNhcD0icm91bmQiLz48bGluZSB4MT0iNTEiIHkxPSI1MyIgeDI9IjU0IiB5Mj0iNDguNSIgc3Ryb2tlPSIjZWJkYmIyIiBzdHJva2Utd2lkdGg9IjEuOCIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIi8+PGNpcmNsZSBjeD0iNTEiIGN5PSI1MyIgcj0iMS40IiBmaWxsPSIjZmFiZDJmIi8+PC9zdmc+
// @homepageURL    https://github.com/koresent/userscripts
// @supportURL     https://github.com/koresent/userscripts/issues
// @updateURL      https://raw.githubusercontent.com/koresent/userscripts/refs/heads/main/antigravity/usage-capsule.user.js
// @downloadURL    https://raw.githubusercontent.com/koresent/userscripts/refs/heads/main/antigravity/usage-capsule.user.js
//
// @match          https://agy.lan/*
//
// @connect        127.0.0.1
//
// @run-at         document-idle
//
// @grant          GM_xmlhttpRequest
// @grant          unsafeWindow
// ==/UserScript==

(function () {
    'use strict';

    if (unsafeWindow.top !== unsafeWindow.self) return;
    if (unsafeWindow.__AGUsageMonitorOverlay || unsafeWindow.__AGUsageCapsuleLoading) return;
    unsafeWindow.__AGUsageCapsuleLoading = true;

    const VIRTUAL_PORT = 48241;
    const VIRTUAL_ORIGIN = `http://127.0.0.1:${VIRTUAL_PORT}`;
    const BRIDGE_BASE = 'http://127.0.0.1:48240/api/usage-monitor';

    function gmFetch(url, options = {}) {
        return new Promise((resolve, reject) => {
            const signal = options.signal;
            if (signal?.aborted) {
                reject(new DOMException('The operation was aborted.', 'AbortError'));
                return;
            }

            let reqHandle = null;
            const onAbort = () => {
                try {
                    reqHandle?.abort?.();
                } catch {}
                reject(new DOMException('The operation was aborted.', 'AbortError'));
            };
            if (signal) {
                signal.addEventListener('abort', onAbort, { once: true });
            }

            const headers = {};
            if (options.headers) {
                if (typeof options.headers.forEach === 'function') {
                    options.headers.forEach((v, k) => {
                        headers[k] = v;
                    });
                } else {
                    Object.assign(headers, options.headers);
                }
            }

            reqHandle = GM_xmlhttpRequest({
                method: (options.method || 'GET').toUpperCase(),
                url,
                headers,
                data: options.body,
                onload: (res) => {
                    if (signal) signal.removeEventListener('abort', onAbort);
                    const status = res.status || 200;
                    const responseHeaders = new unsafeWindow.Headers();
                    for (const line of String(res.responseHeaders || '').split(/\r?\n/)) {
                        const idx = line.indexOf(':');
                        if (idx > 0) {
                            const key = line.slice(0, idx).trim();
                            const val = line.slice(idx + 1).trim();
                            if (key) {
                                try {
                                    responseHeaders.append(key, val);
                                } catch {}
                            }
                        }
                    }
                    const body = status === 204 || status === 304 ? null : (res.responseText ?? '');
                    resolve(
                        new unsafeWindow.Response(body, {
                            status,
                            statusText: res.statusText || 'OK',
                            headers: responseHeaders,
                        })
                    );
                },
                onerror: () => {
                    if (signal) signal.removeEventListener('abort', onAbort);
                    reject(new TypeError('Failed to fetch via zen-bridge'));
                },
                ontimeout: () => {
                    if (signal) signal.removeEventListener('abort', onAbort);
                    reject(new TypeError('zen-bridge request timed out'));
                },
            });
        });
    }

    function installFetchProxy() {
        if (unsafeWindow.__AGUsageCapsuleFetchInstalled) return;
        unsafeWindow.__AGUsageCapsuleFetchInstalled = true;

        const nativeFetch = unsafeWindow.fetch.bind(unsafeWindow);
        unsafeWindow.fetch = function (input, init) {
            const url =
                typeof input === 'string'
                    ? input
                    : input && typeof input.url === 'string'
                      ? input.url
                      : '';
            if (url.startsWith(`${VIRTUAL_ORIGIN}/`)) {
                const pathAndQuery = url.slice(VIRTUAL_ORIGIN.length);
                return gmFetch(`${BRIDGE_BASE}${pathAndQuery}`, init);
            }
            return nativeFetch(input, init);
        };
    }

    async function fetchText(url) {
        const res = await gmFetch(url);
        if (!res.ok) {
            throw new Error(`HTTP ${res.status} for ${url}`);
        }
        return res.text();
    }

    function executePageScript(code) {
        try {
            unsafeWindow.eval(code);
            return;
        } catch {}

        const blob = new Blob([code], { type: 'application/javascript' });
        const blobUrl = URL.createObjectURL(blob);
        const script = document.createElement('script');
        script.src = blobUrl;
        script.onload = () => URL.revokeObjectURL(blobUrl);
        script.onerror = () => URL.revokeObjectURL(blobUrl);
        (document.head || document.documentElement).appendChild(script);
    }

    async function boot(attempt = 0) {
        try {
            const [stylesCss, appJs] = await Promise.all([
                fetchText(`${BRIDGE_BASE}/assets/styles.css`),
                fetchText(`${BRIDGE_BASE}/assets/app.js`),
            ]);

            installFetchProxy();
            unsafeWindow.__AGUsageMonitorBridge = {
                port: VIRTUAL_PORT,
                token: 'zen-bridge',
                bundleVersion: 'userscript-live',
                stylesCss,
            };

            executePageScript(appJs);
        } catch (err) {
            if (attempt < 10) {
                setTimeout(() => void boot(attempt + 1), 1500);
                return;
            }
            console.warn('[usage-capsule] Failed to initialize via zen-bridge:', err);
        }
    }

    void boot();
})();
