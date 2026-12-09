// ==UserScript==
// @name           ⚙ [General] Remote ZIP Explorer
// @namespace      github.com/koresent/userscripts
// @version        1.0.0
// @description    Inspect, preview, and selectively extract files from remote ZIP archives via HTTP Range requests without downloading the whole archive
// @author         Koresent
// @license        GPL-3.0
// @icon           data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI2NCIgaGVpZ2h0PSI2NCIgdmlld0JveD0iMCAwIDY0IDY0Ij48ZGVmcz48bGluZWFyR3JhZGllbnQgaWQ9InIiIHgxPSIwIiB5MT0iMTciIHgyPSIwIiB5Mj0iMjciIGdyYWRpZW50VW5pdHM9InVzZXJTcGFjZU9uVXNlIj48c3RvcCBvZmZzZXQ9IjAlIiBzdG9wLWNvbG9yPSIjZmI0OTM0Ii8+PHN0b3Agb2Zmc2V0PSIxMDAlIiBzdG9wLWNvbG9yPSIjY2MyNDFkIi8+PC9saW5lYXJHcmFkaWVudD48bGluZWFyR3JhZGllbnQgaWQ9ImJsIiB4MT0iMCIgeTE9IjI3IiB4Mj0iMCIgeTI9IjM3IiBncmFkaWVudFVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+PHN0b3Agb2Zmc2V0PSIwJSIgc3RvcC1jb2xvcj0iIzgzYTU5OCIvPjxzdG9wIG9mZnNldD0iMTAwJSIgc3RvcC1jb2xvcj0iIzQ1ODU4OCIvPjwvbGluZWFyR3JhZGllbnQ+PGxpbmVhckdyYWRpZW50IGlkPSJnciIgeDE9IjAiIHkxPSIzNyIgeDI9IjAiIHkyPSI0NyIgZ3JhZGllbnRVbml0cz0idXNlclNwYWNlT25Vc2UiPjxzdG9wIG9mZnNldD0iMCUiIHN0b3AtY29sb3I9IiNiOGJiMjYiLz48c3RvcCBvZmZzZXQ9IjEwMCUiIHN0b3AtY29sb3I9IiM5ODk3MWEiLz48L2xpbmVhckdyYWRpZW50PjxsaW5lYXJHcmFkaWVudCBpZD0ic3QiIHgxPSIwIiB5MT0iMTYuNSIgeDI9IjAiIHkyPSI0Ny41IiBncmFkaWVudFVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+PHN0b3Agb2Zmc2V0PSIwJSIgc3RvcC1jb2xvcj0iI2ZhYmQyZiIvPjxzdG9wIG9mZnNldD0iMTAwJSIgc3RvcC1jb2xvcj0iI2Q2NWQwZSIvPjwvbGluZWFyR3JhZGllbnQ+PGxpbmVhckdyYWRpZW50IGlkPSJ0biIgeDE9IjAiIHkxPSIxOS41IiB4Mj0iMCIgeTI9IjM4IiBncmFkaWVudFVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+PHN0b3Agb2Zmc2V0PSIwJSIgc3RvcC1jb2xvcj0iI2ZhYmQyZiIvPjxzdG9wIG9mZnNldD0iMTAwJSIgc3RvcC1jb2xvcj0iI2ZlODAxOSIvPjwvbGluZWFyR3JhZGllbnQ+PGxpbmVhckdyYWRpZW50IGlkPSJiayIgeDE9IjAiIHkxPSIyOSIgeDI9IjAiIHkyPSI0MS41IiBncmFkaWVudFVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+PHN0b3Agb2Zmc2V0PSIwJSIgc3RvcC1jb2xvcj0iI2ZiZjFjNyIvPjxzdG9wIG9mZnNldD0iMTAwJSIgc3RvcC1jb2xvcj0iI2Q1YzRhMSIvPjwvbGluZWFyR3JhZGllbnQ+PC9kZWZzPjxjaXJjbGUgY3g9IjMyIiBjeT0iMzIiIHI9IjMwIiBmaWxsPSIjMWQyMDIxIiBzdHJva2U9IiM1MDQ5NDUiIHN0cm9rZS13aWR0aD0iMS41Ii8+PHJlY3QgeD0iMTIiIHk9IjE3IiB3aWR0aD0iNDAiIGhlaWdodD0iMTAiIHJ4PSIzIiBmaWxsPSJ1cmwoI3IpIi8+PHJlY3QgeD0iMTIiIHk9IjI3IiB3aWR0aD0iNDAiIGhlaWdodD0iMTAiIHJ4PSIzIiBmaWxsPSJ1cmwoI2JsKSIvPjxyZWN0IHg9IjEyIiB5PSIzNyIgd2lkdGg9IjQwIiBoZWlnaHQ9IjEwIiByeD0iMyIgZmlsbD0idXJsKCNncikiLz48cmVjdCB4PSIxNSIgeT0iMTkiIHdpZHRoPSIyLjIiIGhlaWdodD0iNiIgcng9IjEiIGZpbGw9IiNmYWJkMmYiIG9wYWNpdHk9IjAuOSIvPjxyZWN0IHg9IjE1IiB5PSIyOSIgd2lkdGg9IjIuMiIgaGVpZ2h0PSI2IiByeD0iMSIgZmlsbD0iI2ZhYmQyZiIgb3BhY2l0eT0iMC45Ii8+PHJlY3QgeD0iMTUiIHk9IjM5IiB3aWR0aD0iMi4yIiBoZWlnaHQ9IjYiIHJ4PSIxIiBmaWxsPSIjZmFiZDJmIiBvcGFjaXR5PSIwLjkiLz48cmVjdCB4PSIyNy41IiB5PSIxNi41IiB3aWR0aD0iOSIgaGVpZ2h0PSIzMSIgcng9IjEuMiIgZmlsbD0idXJsKCNzdCkiLz48cmVjdCB4PSIyNyIgeT0iMTkuNSIgd2lkdGg9IjEwIiBoZWlnaHQ9IjE4IiByeD0iNSIgZmlsbD0idXJsKCN0bikiIHN0cm9rZT0iIzFkMjAyMSIgc3Ryb2tlLW9wYWNpdHk9IjAuMjUiIHN0cm9rZS13aWR0aD0iMC43Ii8+PHJlY3QgeD0iMjYuNSIgeT0iMjQuMiIgd2lkdGg9IjExIiBoZWlnaHQ9IjIuNiIgcng9IjEiIGZpbGw9IiNkNjVkMGUiIHN0cm9rZT0iIzFkMjAyMSIgc3Ryb2tlLW9wYWNpdHk9IjAuMjUiIHN0cm9rZS13aWR0aD0iMC42Ii8+PHBhdGggZD0iTTI2LjUgMjljLTEuMSAwLTIgLjktMiAydjUuOGMwIDIuMyAxLjkgNC4yIDQuMiA0LjJoNi42YzIuMyAwIDQuMi0xLjkgNC4yLTQuMlYzMWMwLTEuMS0uOS0yLTItMnMtMiAuOS0yIDJ2NS40YzAgLjctLjYgMS4zLTEuMyAxLjNoLS45di0yLjRjMC0uNy0uNi0xLjMtMS4zLTEuM3MtMS4zLjYtMS4zIDEuM3YyLjRoLS45Yy0uNyAwLTEuMy0uNi0xLjMtMS4zVjMxYzAtMS4xLS45LTItMi0yeiIgZmlsbD0idXJsKCNiaykiLz48L3N2Zz4=
// @homepageURL    https://github.com/koresent/userscripts
// @supportURL     https://github.com/koresent/userscripts/issues
// @updateURL      https://raw.githubusercontent.com/koresent/userscripts/refs/heads/main/general/zip-explorer.user.js
// @downloadURL    https://raw.githubusercontent.com/koresent/userscripts/refs/heads/main/general/zip-explorer.user.js
//
// @match          *://*/*
//
// @connect        *
//
// @run-at         document-end
//
// @require        https://cdn.jsdelivr.net/npm/fflate@0.8.2/umd/index.js
//
// @grant          GM_xmlhttpRequest
// @grant          GM_getValue
// @grant          GM_setValue
// @grant          GM_registerMenuCommand
// @grant          GM_unregisterMenuCommand
// ==/UserScript==

(function () {
    'use strict';

    const config = {
        interceptClicks: GM_getValue('interceptClicks', true),
        verifyCrc: GM_getValue('verifyCrc', true)
    };

    let menuIds = [];

    function updateConfig(key, value) {
        config[key] = value;
        GM_setValue(key, value);
        renderMenu();
    }

    function renderMenu() {
        if (window.self !== window.top) return;

        menuIds.forEach(id => GM_unregisterMenuCommand(id));
        menuIds = [];

        menuIds.push(GM_registerMenuCommand(
            '📦 Open ZIP from URL...',
            () => {
                const url = prompt('Enter direct ZIP URL:');
                if (url && url.trim()) openZipModal(url.trim());
            }
        ));

        menuIds.push(GM_registerMenuCommand(
            `${config.interceptClicks ? '✅' : '❌'} Intercept .zip link clicks`,
            () => updateConfig('interceptClicks', !config.interceptClicks)
        ));

        menuIds.push(GM_registerMenuCommand(
            `${config.verifyCrc ? '✅' : '❌'} Verify CRC-32 on extract`,
            () => updateConfig('verifyCrc', !config.verifyCrc)
        ));
    }

    // Standard IEEE 802.3 CRC-32 table
    const CRC_TABLE = (() => {
        const table = new Uint32Array(256);
        for (let i = 0; i < 256; i++) {
            let c = i;
            for (let k = 0; k < 8; k++) {
                c = (c & 1) ? (0xEDB88320 ^ (c >>> 1)) : (c >>> 1);
            }
            table[i] = c;
        }
        return table;
    })();

    function computeCrc32(bytes) {
        let crc = 0xFFFFFFFF;
        for (let i = 0; i < bytes.length; i++) {
            crc = CRC_TABLE[(crc ^ bytes[i]) & 0xFF] ^ (crc >>> 8);
        }
        return (crc ^ 0xFFFFFFFF) >>> 0;
    }

    function fetchRange(url, start, end) {
        return new Promise((resolve, reject) => {
            const headers = {};
            if (start !== null && end !== null) {
                headers.Range = `bytes=${start}-${end}`;
            }
            GM_xmlhttpRequest({
                method: 'GET',
                url,
                headers,
                responseType: 'arraybuffer',
                onload: (res) => {
                    if (res.status === 206 || res.status === 200) {
                        resolve({
                            buffer: res.response,
                            status: res.status,
                            headers: res.responseHeaders || '',
                            finalUrl: res.finalUrl || url
                        });
                    } else {
                        reject(new Error(`HTTP ${res.status}`));
                    }
                },
                onerror: () => reject(new Error('Network error during Range request')),
                ontimeout: () => reject(new Error('Request timed out'))
            });
        });
    }

    async function getFileInfo(url) {
        const res = await fetchRange(url, 0, 0);
        if (res.status !== 206) {
            throw new Error('Server does not support HTTP Range requests (returned HTTP 200).');
        }
        const match = res.headers.match(/content-range:\s*bytes\s+0-0\/(\d+)/i);
        if (!match) {
            throw new Error('Content-Range header is missing total archive size.');
        }
        return {
            size: parseInt(match[1], 10),
            finalUrl: res.finalUrl
        };
    }

    async function parseCentralDirectory(url, buffer, tailOffset) {
        const view = new DataView(buffer);
        const len = buffer.byteLength;

        let eocdPos = -1;
        for (let i = len - 22; i >= 0; i--) {
            if (view.getUint32(i, true) === 0x06054b50) {
                eocdPos = i;
                break;
            }
        }
        if (eocdPos === -1) {
            throw new Error('EOCD signature not found. Not a valid ZIP or archive comment exceeds 64 KB.');
        }

        let cdOffset = view.getUint32(eocdPos + 16, true);
        let cdSize = view.getUint32(eocdPos + 12, true);
        let totalEntries = view.getUint16(eocdPos + 10, true);

        if (cdOffset === 0xFFFFFFFF || cdSize === 0xFFFFFFFF || totalEntries === 0xFFFF) {
            const locPos = eocdPos - 20;
            if (locPos >= 0 && view.getUint32(locPos, true) === 0x07064b50) {
                const zip64EocdOffset = Number(view.getBigUint64(locPos + 8, true));
                let zip64View = view;
                let relZip64Pos = zip64EocdOffset - tailOffset;

                if (relZip64Pos < 0) {
                    const z64Res = await fetchRange(url, zip64EocdOffset, zip64EocdOffset + 55);
                    zip64View = new DataView(z64Res.buffer);
                    relZip64Pos = 0;
                }

                if (relZip64Pos >= 0 && zip64View.getUint32(relZip64Pos, true) === 0x06064b50) {
                    totalEntries = Number(zip64View.getBigUint64(relZip64Pos + 32, true));
                    cdSize = Number(zip64View.getBigUint64(relZip64Pos + 40, true));
                    cdOffset = Number(zip64View.getBigUint64(relZip64Pos + 48, true));
                }
            }
        }

        return { cdOffset, cdSize, totalEntries };
    }

    function parseEntries(cdBuffer) {
        const view = new DataView(cdBuffer);
        const decoder = new TextDecoder('utf-8');
        const entries = [];
        let pos = 0;

        while (pos + 46 <= cdBuffer.byteLength) {
            if (view.getUint32(pos, true) !== 0x02014b50) break;

            const flags = view.getUint16(pos + 8, true);
            const method = view.getUint16(pos + 10, true);
            const crc32 = view.getUint32(pos + 16, true);
            let compSize = view.getUint32(pos + 20, true);
            let uncompSize = view.getUint32(pos + 24, true);
            const nameLen = view.getUint16(pos + 28, true);
            const extraLen = view.getUint16(pos + 30, true);
            const commentLen = view.getUint16(pos + 32, true);
            let localHeaderOffset = view.getUint32(pos + 42, true);

            const nameBytes = new Uint8Array(cdBuffer, pos + 46, nameLen);
            let name = decoder.decode(nameBytes);

            if (
                compSize === 0xFFFFFFFF ||
                uncompSize === 0xFFFFFFFF ||
                localHeaderOffset === 0xFFFFFFFF ||
                extraLen > 0
            ) {
                let extraPos = pos + 46 + nameLen;
                const extraEnd = extraPos + extraLen;
                while (extraPos + 4 <= extraEnd) {
                    const headerId = view.getUint16(extraPos, true);
                    const dataSize = view.getUint16(extraPos + 2, true);
                    if (headerId === 0x0001 && (compSize === 0xFFFFFFFF || uncompSize === 0xFFFFFFFF || localHeaderOffset === 0xFFFFFFFF)) {
                        let fieldPos = extraPos + 4;
                        if (uncompSize === 0xFFFFFFFF) { uncompSize = Number(view.getBigUint64(fieldPos, true)); fieldPos += 8; }
                        if (compSize === 0xFFFFFFFF) { compSize = Number(view.getBigUint64(fieldPos, true)); fieldPos += 8; }
                        if (localHeaderOffset === 0xFFFFFFFF) { localHeaderOffset = Number(view.getBigUint64(fieldPos, true)); }
                    } else if (headerId === 0x7075 && dataSize > 5) {
                        // Info-ZIP Unicode Path Extra Field
                        name = decoder.decode(new Uint8Array(cdBuffer, extraPos + 9, dataSize - 5));
                    }
                    extraPos += 4 + dataSize;
                }
            }

            if (!name.endsWith('/')) {
                entries.push({
                    id: entries.length,
                    name,
                    method,
                    crc32,
                    encrypted: (flags & 1) !== 0,
                    compSize,
                    uncompSize,
                    localHeaderOffset
                });
            }

            pos += 46 + nameLen + extraLen + commentLen;
        }
        return entries;
    }

    async function fetchEntryData(url, archiveSize, entry) {
        if (entry.encrypted) throw new Error('Encrypted entries are not supported.');
        if (entry.method !== 0 && entry.method !== 8) {
            throw new Error(`Unsupported compression method (${entry.method}).`);
        }

        const margin = Math.max(512, entry.name.length * 3 + 256);
        const initialEnd = Math.min(archiveSize - 1, entry.localHeaderOffset + 30 + margin + entry.compSize - 1);
        const res = await fetchRange(url, entry.localHeaderOffset, initialEnd);
        const view = new DataView(res.buffer);

        if (view.getUint32(0, true) !== 0x04034b50) {
            throw new Error('Invalid Local File Header signature.');
        }

        const localNameLen = view.getUint16(26, true);
        const localExtraLen = view.getUint16(28, true);
        const dataStart = 30 + localNameLen + localExtraLen;

        let compressedData;
        if (dataStart + entry.compSize <= res.buffer.byteLength) {
            compressedData = new Uint8Array(res.buffer, dataStart, entry.compSize);
        } else {
            const exactStart = entry.localHeaderOffset + dataStart;
            const exactRes = await fetchRange(url, exactStart, exactStart + entry.compSize - 1);
            compressedData = new Uint8Array(exactRes.buffer, 0, entry.compSize);
        }

        const output = entry.method === 0
            ? compressedData
            : fflate.inflateSync(compressedData);

        if (config.verifyCrc) {
            const actualCrc = computeCrc32(output);
            if (actualCrc !== entry.crc32) {
                throw new Error(`CRC-32 mismatch (expected ${entry.crc32.toString(16)}, got ${actualCrc.toString(16)}).`);
            }
        }

        return output;
    }

    function triggerBlobDownload(bytes, filename, mime = 'application/octet-stream') {
        const blob = new Blob([bytes], { type: mime });
        const blobUrl = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = blobUrl;
        a.download = filename;
        document.body.appendChild(a);
        a.click();
        a.remove();
        setTimeout(() => URL.revokeObjectURL(blobUrl), 10000);
    }

    function formatBytes(bytes) {
        if (!bytes) return '0 B';
        const k = 1024;
        const sizes = ['B', 'KB', 'MB', 'GB', 'TB'];
        const i = Math.floor(Math.log(bytes) / Math.log(k));
        return `${parseFloat((bytes / Math.pow(k, i)).toFixed(1))} ${sizes[i]}`;
    }

    const EXT_CATEGORIES = {
        media: new Set(['png', 'jpg', 'jpeg', 'gif', 'webp', 'svg', 'bmp', 'ico', 'mp4', 'webm', 'mkv', 'mov', 'mp3', 'wav', 'ogg', 'flac']),
        docs: new Set(['md', 'txt', 'pdf', 'doc', 'docx', 'rtf', 'rst', 'org', 'tex']),
        data: new Set(['json', 'jsonl', 'csv', 'tsv', 'yaml', 'yml', 'toml', 'xml', 'ini', 'sql', 'parquet', 'npy']),
        code: new Set(['js', 'ts', 'jsx', 'tsx', 'py', 'rs', 'go', 'c', 'cpp', 'h', 'hpp', 'java', 'sh', 'bash', 'zsh', 'css', 'html', 'vue', 'svelte'])
    };

    function getExt(name) {
        const base = name.split('/').pop();
        const dot = base.lastIndexOf('.');
        return dot > 0 ? base.slice(dot + 1).toLowerCase() : '';
    }

    function getPreviewType(name) {
        const ext = getExt(name);
        if (['png', 'jpg', 'jpeg', 'gif', 'webp', 'svg', 'bmp', 'ico'].includes(ext)) return 'image';
        if (['mp4', 'webm', 'mov'].includes(ext)) return 'video';
        if (['mp3', 'wav', 'ogg', 'flac'].includes(ext)) return 'audio';
        if (ext === 'pdf') return 'pdf';
        if (EXT_CATEGORIES.docs.has(ext) || EXT_CATEGORIES.data.has(ext) || EXT_CATEGORIES.code.has(ext) || ['log', 'conf', 'cfg', 'env', 'gitignore', 'license'].includes(ext) || !ext) {
            return 'text';
        }
        return null;
    }

    const STYLES = `
        :host {
            --bg0: #282828;
            --bg0-h: #1d2021;
            --bg1: #3c3836;
            --bg2: #504945;
            --bg3: #665c54;
            --fg0: #fbf1c7;
            --fg: #ebdbb2;
            --fg-muted: #a89984;
            --fg-dim: #7c6f64;
            --accent: #b8bb26;
            --accent-hover: #98971a;
            --border: #504945;
            --red: #fb4934;
            --green: #b8bb26;
            --yellow: #fabd2f;
            --blue: #83a598;
            --orange: #fe8019;
            --font-ui: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, system-ui, sans-serif;
            --font-mono: 'Maple Mono NF', 'JetBrains Mono', 'Fira Code', monospace;
            all: initial;
        }
        @media (prefers-color-scheme: light) {
            :host {
                --bg0: #fbf1c7;
                --bg0-h: #f2e5bc;
                --bg1: #ebdbb2;
                --bg2: #d5c4a1;
                --bg3: #bdae93;
                --fg0: #282828;
                --fg: #3c3836;
                --fg-muted: #7c6f64;
                --fg-dim: #a89984;
                --accent: #79740e;
                --accent-hover: #98971a;
                --border: #d5c4a1;
                --red: #cc241d;
                --green: #79740e;
                --yellow: #b57614;
                --blue: #076678;
                --orange: #af3a03;
            }
        }
        * { box-sizing: border-box; margin: 0; padding: 0; }
        .overlay {
            position: fixed; inset: 0; background: rgba(0, 0, 0, 0.65);
            z-index: 2147483647; display: flex; align-items: center; justify-content: center;
            font-family: var(--font-ui); color: var(--fg); font-size: 13px; line-height: 1.45;
            -webkit-font-smoothing: antialiased;
        }
        .modal {
            background: var(--bg0); border: 1px solid var(--border); border-radius: 6px;
            width: 860px; max-width: 94vw; height: 82vh; max-height: 820px;
            display: flex; flex-direction: column; overflow: hidden;
            box-shadow: 0 20px 45px rgba(0, 0, 0, 0.5);
        }
        .top-bar {
            height: 42px; min-height: 42px; background: var(--bg0-h);
            border-bottom: 1px solid var(--border); display: flex; align-items: center;
            justify-content: space-between; padding: 0 12px; gap: 10px;
        }
        .brand { display: flex; align-items: center; gap: 8px; min-width: 0; }
        .brand svg { width: 17px; height: 17px; stroke: var(--accent); fill: none; stroke-width: 2; flex-shrink: 0; }
        .title {
            font-weight: 700; font-size: 13px; color: var(--fg0);
            overflow: hidden; text-overflow: ellipsis; white-space: nowrap;
        }
        .badge {
            font-family: var(--font-mono); font-size: 11px; padding: 1px 6px;
            border-radius: 3px; background: var(--bg1); color: var(--fg-muted);
            border: 1px solid var(--border); white-space: nowrap;
        }
        .toolbar {
            padding: 8px 12px; background: var(--bg0-h); border-bottom: 1px solid var(--border);
            display: flex; flex-wrap: wrap; gap: 8px; align-items: center;
        }
        .search {
            flex: 1; min-width: 180px; height: 28px; background: var(--bg0);
            border: 1px solid var(--border); border-radius: 4px; padding: 0 10px;
            color: var(--fg); font-family: var(--font-mono); font-size: 12px; outline: none;
        }
        .search:focus { border-color: var(--accent); }
        .search::placeholder { color: var(--fg-dim); }
        .pills { display: flex; gap: 4px; }
        button {
            font-family: var(--font-ui); cursor: pointer; border-radius: 4px;
            border: 1px solid var(--border); background: var(--bg1); color: var(--fg);
            display: inline-flex; align-items: center; justify-content: center; gap: 5px;
            padding: 0 9px; font-size: 12px; height: 28px; white-space: nowrap;
            transition: background-color 0.12s, border-color 0.12s, color 0.12s;
        }
        button:hover:not(:disabled) { background: var(--bg2); color: var(--accent); border-color: var(--accent); }
        button:disabled { opacity: 0.5; cursor: not-allowed; }
        button.primary { background: var(--accent); color: var(--bg0-h); border-color: var(--accent); font-weight: 600; }
        button.primary:hover:not(:disabled) { background: var(--accent-hover); color: var(--bg0-h); border-color: var(--accent-hover); }
        button.pill { height: 24px; padding: 0 8px; font-size: 11px; }
        button.pill.active { background: var(--accent); color: var(--bg0-h); border-color: var(--accent); font-weight: 600; }
        button.icon-btn { width: 26px; height: 26px; padding: 0; }
        button svg { width: 13px; height: 13px; stroke: currentColor; fill: none; stroke-width: 2; stroke-linecap: round; stroke-linejoin: round; }

        .content { flex: 1; overflow-y: auto; position: relative; background: var(--bg0); }
        .row {
            display: flex; align-items: center; gap: 8px; padding: 5px 12px;
            border-bottom: 1px solid var(--bg1); font-size: 12px;
        }
        .row:hover { background: var(--bg0-h); }
        .row input[type="checkbox"] { accent-color: var(--accent); cursor: pointer; flex-shrink: 0; }
        .path {
            flex: 1; min-width: 0; font-family: var(--font-mono); font-size: 12px;
            overflow: hidden; text-overflow: ellipsis; white-space: nowrap;
        }
        .path-dir { color: var(--fg-muted); }
        .path-file { color: var(--fg0); font-weight: 500; }
        .meta { display: flex; align-items: center; gap: 6px; flex-shrink: 0; }
        .size {
            font-family: var(--font-mono); font-size: 11px; color: var(--fg-muted);
            font-variant-numeric: tabular-nums; min-width: 62px; text-align: right;
        }
        .tag-warn { color: var(--orange); font-size: 11px; font-family: var(--font-mono); }

        .center-msg {
            padding: 36px 20px; text-align: center; color: var(--fg-muted);
            display: flex; flex-direction: column; align-items: center; gap: 12px;
        }
        .error-text { color: var(--red); font-family: var(--font-mono); font-size: 12px; max-width: 560px; }

        .preview-pane {
            display: flex; flex-direction: column; height: 100%; background: var(--bg0);
        }
        .preview-bar {
            padding: 6px 12px; background: var(--bg0-h); border-bottom: 1px solid var(--border);
            display: flex; align-items: center; justify-content: space-between; gap: 8px;
        }
        .preview-body {
            flex: 1; overflow: auto; padding: 12px; display: flex;
            align-items: flex-start; justify-content: center;
        }
        .preview-text {
            width: 100%; font-family: var(--font-mono); font-size: 12px; line-height: 1.5;
            color: var(--fg); white-space: pre-wrap; word-break: break-word; user-select: text;
        }
        .preview-media { max-width: 100%; max-height: 100%; border-radius: 4px; }
        .preview-frame { width: 100%; height: 100%; border: none; border-radius: 4px; background: #fff; }

        .status-bar {
            height: 26px; min-height: 26px; background: var(--bg0-h);
            border-top: 1px solid var(--border); display: flex; align-items: center;
            justify-content: space-between; padding: 0 12px; font-size: 11px;
            color: var(--fg-muted); font-variant-numeric: tabular-nums;
        }
        .status-bar b { color: var(--fg); font-weight: 600; }
        .status-msg { color: var(--accent); font-family: var(--font-mono); }

        ::-webkit-scrollbar { width: 6px; height: 6px; }
        ::-webkit-scrollbar-track { background: var(--bg0); }
        ::-webkit-scrollbar-thumb { background: var(--bg2); border-radius: 3px; }
        ::-webkit-scrollbar-thumb:hover { background: var(--fg-muted); }
    `;

    async function openZipModal(url) {
        const prevHost = document.getElementById('koresent-zip-explorer-host');
        if (prevHost) prevHost.remove();

        const host = document.createElement('div');
        host.id = 'koresent-zip-explorer-host';
        const shadow = host.attachShadow({ mode: 'open' });

        const styleEl = document.createElement('style');
        styleEl.textContent = STYLES;
        shadow.appendChild(styleEl);

        const overlay = document.createElement('div');
        overlay.className = 'overlay';
        const archiveName = url.split('/').pop().split('?')[0] || 'Archive.zip';

        overlay.innerHTML = `
            <div class="modal" role="dialog" aria-label="Remote ZIP Explorer">
                <header class="top-bar">
                    <div class="brand">
                        <svg viewBox="0 0 24 24"><path d="M21 8v13H3V8"/><path d="M1 3h22v5H1z"/><path d="M10 12h4"/></svg>
                        <span class="title" title="${url}">${archiveName}</span>
                        <span class="badge" id="archiveSize">Probing...</span>
                    </div>
                    <button id="btnClose" title="Close (Esc)">✕</button>
                </header>
                <div class="toolbar" id="toolbar" style="display:none;">
                    <input type="text" class="search" id="searchInput" placeholder="Filter paths or extensions...">
                    <div class="pills" id="catPills">
                        <button class="pill active" data-cat="all">All</button>
                        <button class="pill" data-cat="media">Media</button>
                        <button class="pill" data-cat="docs">Docs</button>
                        <button class="pill" data-cat="data">Data</button>
                        <button class="pill" data-cat="code">Code</button>
                    </div>
                    <button id="btnSelectAll">All</button>
                    <button id="btnSelectNone">None</button>
                    <button class="primary" id="btnBundle" style="display:none;">Bundle .zip</button>
                </div>
                <main class="content" id="content">
                    <div class="center-msg">Reading ZIP central directory via HTTP Range...</div>
                </main>
                <footer class="status-bar">
                    <div id="metrics">Ready</div>
                    <div class="status-msg" id="statusMsg"></div>
                </footer>
            </div>
        `;
        shadow.appendChild(overlay);
        document.body.appendChild(host);

        const $ = (sel) => shadow.querySelector(sel);
        const closeModal = () => {
            document.removeEventListener('keydown', onKeyDown, true);
            host.remove();
        };
        const onKeyDown = (e) => {
            if (e.key === 'Escape') {
                e.preventDefault();
                closeModal();
            }
        };
        document.addEventListener('keydown', onKeyDown, true);
        $('#btnClose').onclick = closeModal;
        overlay.onclick = (e) => { if (e.target === overlay) closeModal(); };

        const contentEl = $('#content');
        const toolbarEl = $('#toolbar');
        const searchInput = $('#searchInput');
        const metricsEl = $('#metrics');
        const statusMsgEl = $('#statusMsg');
        const archiveSizeEl = $('#archiveSize');
        const btnBundle = $('#btnBundle');

        let statusTimer = null;
        const setStatus = (msg, persist = false) => {
            statusMsgEl.textContent = msg;
            if (statusTimer) clearTimeout(statusTimer);
            if (!persist && msg) {
                statusTimer = setTimeout(() => { statusMsgEl.textContent = ''; }, 3000);
            }
        };

        try {
            const { size, finalUrl } = await getFileInfo(url);
            archiveSizeEl.textContent = formatBytes(size);

            const tailSize = Math.min(size, 65536 + 22);
            const tailOffset = size - tailSize;
            const tailRes = await fetchRange(finalUrl, tailOffset, size - 1);
            const { cdOffset, cdSize } = await parseCentralDirectory(finalUrl, tailRes.buffer, tailOffset);

            let cdBuffer;
            if (cdOffset >= tailOffset) {
                const relStart = cdOffset - tailOffset;
                cdBuffer = tailRes.buffer.slice(relStart, relStart + cdSize);
            } else {
                const cdRes = await fetchRange(finalUrl, cdOffset, cdOffset + cdSize - 1);
                cdBuffer = cdRes.buffer;
            }

            const entries = parseEntries(cdBuffer);
            const selectedIds = new Set();
            let currentCat = 'all';
            let visibleLimit = 300;
            let filtered = entries;

            toolbarEl.style.display = 'flex';

            const updateMetrics = () => {
                let selComp = 0;
                let selUncomp = 0;
                for (const id of selectedIds) {
                    const entry = entries[id];
                    selComp += entry.compSize;
                    selUncomp += entry.uncompSize;
                }
                const savedPct = size > 0 && selectedIds.size > 0
                    ? Math.max(0, 100 - (selComp / size) * 100).toFixed(1)
                    : null;

                metricsEl.innerHTML = selectedIds.size > 0
                    ? `Shown: <b>${filtered.length}</b> / ${entries.length} · Selected: <b>${selectedIds.size}</b> (${formatBytes(selUncomp)} · ${savedPct}% traffic saved)`
                    : `Files: <b>${filtered.length}</b> / ${entries.length} · Archive: <b>${formatBytes(size)}</b>`;

                if (selectedIds.size > 0) {
                    btnBundle.style.display = 'inline-flex';
                    btnBundle.textContent = selectedIds.size === 1 ? 'Extract (1)' : `Bundle .zip (${selectedIds.size})`;
                } else {
                    btnBundle.style.display = 'none';
                }
            };

            const applyFilters = () => {
                const q = searchInput.value.trim().toLowerCase();
                filtered = entries.filter(e => {
                    if (currentCat !== 'all') {
                        const ext = getExt(e.name);
                        if (!EXT_CATEGORIES[currentCat].has(ext)) return false;
                    }
                    return !q || e.name.toLowerCase().includes(q);
                });
                visibleLimit = 300;
                renderList();
            };

            const openPreview = async (entry) => {
                const pType = getPreviewType(entry.name);
                if (!pType) return;

                toolbarEl.style.display = 'none';
                contentEl.innerHTML = `<div class="center-msg">Fetching ${entry.name.split('/').pop()} (${formatBytes(entry.compSize)})...</div>`;

                try {
                    const bytes = await fetchEntryData(finalUrl, size, entry);
                    const fileName = entry.name.split('/').pop();
                    let bodyHtml = '';
                    let objectUrl = null;

                    if (pType === 'text') {
                        const text = new TextDecoder('utf-8').decode(bytes.subarray(0, 512 * 1024));
                        const pre = document.createElement('pre');
                        pre.className = 'preview-text';
                        pre.textContent = text + (bytes.length > 512 * 1024 ? '\n\n[Truncated preview at 512 KB]' : '');
                        bodyHtml = pre.outerHTML;
                    } else {
                        const mimeMap = {
                            image: `image/${getExt(fileName) === 'svg' ? 'svg+xml' : getExt(fileName)}`,
                            video: `video/${getExt(fileName)}`,
                            audio: `audio/${getExt(fileName)}`,
                            pdf: 'application/pdf'
                        };
                        objectUrl = URL.createObjectURL(new Blob([bytes], { type: mimeMap[pType] || 'application/octet-stream' }));
                        if (pType === 'image') bodyHtml = `<img class="preview-media" src="${objectUrl}" alt="${fileName}">`;
                        else if (pType === 'video') bodyHtml = `<video class="preview-media" controls autoplay src="${objectUrl}"></video>`;
                        else if (pType === 'audio') bodyHtml = `<audio controls autoplay src="${objectUrl}"></audio>`;
                        else if (pType === 'pdf') bodyHtml = `<iframe class="preview-frame" src="${objectUrl}"></iframe>`;
                    }

                    contentEl.innerHTML = `
                        <div class="preview-pane">
                            <div class="preview-bar">
                                <button id="btnBack">← Back</button>
                                <span class="path">${entry.name} (${formatBytes(entry.uncompSize)})</span>
                                <button class="primary" id="btnPreviewSave">Save File</button>
                            </div>
                            <div class="preview-body">${bodyHtml}</div>
                        </div>
                    `;

                    $('#btnBack').onclick = () => {
                        if (objectUrl) URL.revokeObjectURL(objectUrl);
                        toolbarEl.style.display = 'flex';
                        renderList();
                    };
                    $('#btnPreviewSave').onclick = () => {
                        triggerBlobDownload(bytes, fileName);
                        setStatus(`Saved ${fileName}`);
                    };
                } catch (err) {
                    contentEl.innerHTML = `
                        <div class="center-msg">
                            <div class="error-text">${err.message}</div>
                            <button id="btnErrBack">← Back to list</button>
                        </div>
                    `;
                    $('#btnErrBack').onclick = () => {
                        toolbarEl.style.display = 'flex';
                        renderList();
                    };
                }
            };

            const renderList = () => {
                contentEl.innerHTML = '';
                const frag = document.createDocumentFragment();
                const slice = filtered.slice(0, visibleLimit);

                for (const entry of slice) {
                    const row = document.createElement('div');
                    row.className = 'row';

                    const cb = document.createElement('input');
                    cb.type = 'checkbox';
                    cb.checked = selectedIds.has(entry.id);
                    cb.disabled = entry.encrypted || (entry.method !== 0 && entry.method !== 8);
                    cb.onchange = () => {
                        if (cb.checked) selectedIds.add(entry.id);
                        else selectedIds.delete(entry.id);
                        updateMetrics();
                    };

                    const pathDiv = document.createElement('div');
                    pathDiv.className = 'path';
                    pathDiv.title = entry.name;
                    const lastSlash = entry.name.lastIndexOf('/');
                    if (lastSlash !== -1) {
                        const dirSpan = document.createElement('span');
                        dirSpan.className = 'path-dir';
                        dirSpan.textContent = entry.name.slice(0, lastSlash + 1);
                        const fileSpan = document.createElement('span');
                        fileSpan.className = 'path-file';
                        fileSpan.textContent = entry.name.slice(lastSlash + 1);
                        pathDiv.append(dirSpan, fileSpan);
                    } else {
                        const fileSpan = document.createElement('span');
                        fileSpan.className = 'path-file';
                        fileSpan.textContent = entry.name;
                        pathDiv.append(fileSpan);
                    }

                    const meta = document.createElement('div');
                    meta.className = 'meta';

                    if (entry.encrypted) {
                        const lock = document.createElement('span');
                        lock.className = 'tag-warn';
                        lock.textContent = 'Encrypted';
                        meta.appendChild(lock);
                    } else if (entry.method !== 0 && entry.method !== 8) {
                        const unsup = document.createElement('span');
                        unsup.className = 'tag-warn';
                        unsup.textContent = `Method ${entry.method}`;
                        meta.appendChild(unsup);
                    }

                    const sizeSpan = document.createElement('span');
                    sizeSpan.className = 'size';
                    sizeSpan.textContent = formatBytes(entry.uncompSize);
                    meta.appendChild(sizeSpan);

                    if (!cb.disabled && getPreviewType(entry.name)) {
                        const prevBtn = document.createElement('button');
                        prevBtn.className = 'icon-btn';
                        prevBtn.title = 'Preview';
                        prevBtn.innerHTML = '<svg viewBox="0 0 24 24"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>';
                        prevBtn.onclick = () => openPreview(entry);
                        meta.appendChild(prevBtn);
                    }

                    const extBtn = document.createElement('button');
                    extBtn.textContent = 'Extract';
                    extBtn.disabled = cb.disabled;
                    extBtn.onclick = async () => {
                        extBtn.disabled = true;
                        extBtn.textContent = '...';
                        try {
                            const bytes = await fetchEntryData(finalUrl, size, entry);
                            const fname = entry.name.split('/').pop();
                            triggerBlobDownload(bytes, fname);
                            setStatus(`Extracted ${fname}`);
                        } catch (err) {
                            setStatus(`Error: ${err.message}`);
                        } finally {
                            extBtn.disabled = false;
                            extBtn.textContent = 'Extract';
                        }
                    };
                    meta.appendChild(extBtn);

                    row.append(cb, pathDiv, meta);
                    frag.appendChild(row);
                }

                if (filtered.length > visibleLimit) {
                    const moreRow = document.createElement('div');
                    moreRow.className = 'center-msg';
                    moreRow.style.padding = '12px';
                    const moreBtn = document.createElement('button');
                    moreBtn.textContent = `Show 300 more (${filtered.length - visibleLimit} remaining)`;
                    moreBtn.onclick = () => {
                        visibleLimit += 300;
                        renderList();
                    };
                    moreRow.appendChild(moreBtn);
                    frag.appendChild(moreRow);
                }

                contentEl.appendChild(frag);
                updateMetrics();
            };

            searchInput.oninput = applyFilters;
            $('#catPills').onclick = (e) => {
                const pill = e.target.closest('button[data-cat]');
                if (!pill) return;
                shadow.querySelectorAll('.pill').forEach(p => p.classList.remove('active'));
                pill.classList.add('active');
                currentCat = pill.dataset.cat;
                applyFilters();
            };

            $('#btnSelectAll').onclick = () => {
                for (const entry of filtered) {
                    if (!entry.encrypted && (entry.method === 0 || entry.method === 8)) {
                        selectedIds.add(entry.id);
                    }
                }
                renderList();
            };

            $('#btnSelectNone').onclick = () => {
                selectedIds.clear();
                renderList();
            };

            btnBundle.onclick = async () => {
                const ids = Array.from(selectedIds);
                if (ids.length === 0) return;
                btnBundle.disabled = true;

                try {
                    if (ids.length === 1) {
                        const entry = entries[ids[0]];
                        setStatus(`Fetching ${entry.name.split('/').pop()}...`, true);
                        const bytes = await fetchEntryData(finalUrl, size, entry);
                        triggerBlobDownload(bytes, entry.name.split('/').pop());
                        setStatus(`Extracted ${entry.name.split('/').pop()}`);
                    } else {
                        const zipMap = {};
                        for (let i = 0; i < ids.length; i++) {
                            const entry = entries[ids[i]];
                            setStatus(`Fetching ${i + 1}/${ids.length}: ${entry.name.split('/').pop()}`, true);
                            zipMap[entry.name] = await fetchEntryData(finalUrl, size, entry);
                        }
                        setStatus('Bundling .zip...', true);
                        const zipped = fflate.zipSync(zipMap, { level: 1 });
                        const outName = archiveName.replace(/\.zip$/i, '') + '-selected.zip';
                        triggerBlobDownload(zipped, outName, 'application/zip');
                        setStatus(`Bundled ${ids.length} files into ${outName}`);
                    }
                } catch (err) {
                    setStatus(`Failed: ${err.message}`);
                } finally {
                    btnBundle.disabled = false;
                }
            };

            renderList();
            searchInput.focus();
        } catch (err) {
            archiveSizeEl.textContent = 'Unavailable';
            contentEl.innerHTML = `
                <div class="center-msg">
                    <div class="error-text">${err.message}</div>
                    <button class="primary" id="btnFallback">Download full ZIP normally</button>
                </div>
            `;
            $('#btnFallback').onclick = () => {
                closeModal();
                window.location.href = url;
            };
        }
    }

    renderMenu();

    document.addEventListener('click', (e) => {
        const link = e.target.closest('a');
        if (!link || !link.href) return;

        const isZipUrl = /\.zip(\?|#|$)/i.test(link.href);
        const normalZipClick = config.interceptClicks && isZipUrl && !e.ctrlKey && !e.shiftKey && !e.metaKey;
        const forceAltClick = e.altKey && !e.ctrlKey && !e.shiftKey;

        if (normalZipClick || forceAltClick) {
            if (!forceAltClick && link.href.includes('github.com') && link.href.includes('/archive/')) return;
            e.preventDefault();
            e.stopPropagation();
            openZipModal(link.href);
        }
    }, true);
})();
