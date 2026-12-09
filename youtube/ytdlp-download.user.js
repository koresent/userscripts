// ==UserScript==
// @name           ⚙ [YouTube] yt-dlp Bridge Downloader
// @namespace      github.com/koresent/userscripts
// @version        1.2.1
// @description    Download YouTube videos and audio directly to ~/Downloads via local zen-bridge and yt-dlp
// @author         Koresent
// @license        GPL-3.0
// @icon           data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI2NCIgaGVpZ2h0PSI2NCIgdmlld0JveD0iMCAwIDY0IDY0Ij48Y2lyY2xlIGN4PSIzMiIgY3k9IjMyIiByPSIzMCIgZmlsbD0iIzFkMjAyMSIgc3Ryb2tlPSIjNTA0OTQ1IiBzdHJva2Utd2lkdGg9IjEuNSIvPjxnIHRyYW5zZm9ybT0idHJhbnNsYXRlKC0yOCwyMS41KSBzY2FsZSgwLjE2KSI+PHBhdGggZD0iTTIyMy4wNTUsNDAuNmwzNi4xNjEsMjAuNTg0TDIyMy4wNTUsODIuNDM5LDIzMS4wMTEsOTQuNGw0My4zMzctMjYuOTI2VjU0LjlsLTQzLjUtMjYuOTI2Wm05Ny45NjgsNzYuMjE2di0xMy44SDI2NS4zOTF2MTMuOGg1NS42MzJaIiBmaWxsPSIjZWJkYmIyIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiLz48cGF0aCBkPSJNMzQ0LjMyLDEwMy41YTEyLjk3NSwxMi45NzUsMCwwLDEtNS40MjQtMy44MjQsMTcuODg1LDE3Ljg4NSwwLDAsMS0zLjI2OS01LjkxMSwzMS4xNjQsMzEuMTY0LDAsMCwxLTEuNDYtNi44MTUsNDAuMDE3LDQwLjAxNywwLDAsMS0uMDctNy4wOTMsNjQuMDgyLDY0LjA4MiwwLDAsMSwuOTc0LTcuMjMybDIuOTIxLTE4LjA4MWE0Ny44NTQsNDcuODU0LDAsMCwxLDIuNzEyLTkuNiwyNi41MjksMjYuNTI5LDAsMCwxLDUuNDI0LTguNDg0LDIzLjUxOCwyMy41MTgsMCwwLDEsOC4zNDUtNS43LDI1LjUyOCwyNS41MjgsMCwwLDEsOS42NjYtMS45NDcsMjAuNzA5LDIwLjcwOSwwLDAsMSw1LjYzMy43NjUsMTEuNzg4LDExLjc4OCwwLDAsMSw0LjcyOCwyLjU3MywxNC4zODUsMTQuMzg1LDAsMCwxLDMuMjY5LDQuMzEyLDIxLjM2MSwyMS4zNjEsMCwwLDEsMS44MDgsNS4xNDZMMzg2LjI1MywxLjQxaDE5LjQ3MUwzODguOSwxMDMuNjM1aC0xOS42MWwxLjUzLTkuNDU4YTIwLjU4MSwyMC41ODEsMCwwLDEtMy43NTUsNC41MiwyNC40MTgsMjQuNDE4LDAsMCwxLTQuOCwzLjQwOCwyMC42NjcsMjAuNjY3LDAsMCwxLTUuNDI0LDIuMDE2LDI2LjE3MywyNi4xNzMsMCwwLDEtNS42MzMuNjI2QTE5LjA1OCwxOS4wNTgsMCwwLDEsMzQ0LjMyLDEwMy41Wm0yMS44MzYtMTUuNTA3YTkuNDksOS40OSwwLDAsMCwzLjYxNi0yLjA4NiwxMC42NjIsMTAuNjYyLDAsMCwwLDIuNS0zLjQwNywxMy45NDgsMTMuOTQ4LDAsMCwwLDEuMTgyLTMuODk0bDMuMDYtMTguMDhxMC4yNzctMS42NjkuNDE3LTMuNDA3QTI4LjI3NiwyOC4yNzYsMCwwLDAsMzc3LDUzLjdhMTUuNTg0LDE1LjU4NCwwLDAsMC0uNDg3LTMuMjY4LDkuMzQ2LDkuMzQ2LDAsMCwwLTEuMjUyLTIuODUxLDUuNSw1LjUsMCwwLDAtMi4zNjQtMS45NDcsNy42NTksNy42NTksMCwwLDAtMy4yLS43LDEyLjYyMiwxMi42MjIsMCwwLDAtNC42NTkuOSwxMS4zLDExLjMsMCwwLDAtNC4wMzMsMi43MTIsMTIuNjQsMTIuNjQsMCwwLDAtMi42NDMsNC4wMzMsMTcuNTU0LDE3LjU1NCwwLDAsMC0xLjE4Miw0LjU5bC0zLjA2LDE4LjA4MWEyMy4xOTIsMjMuMTkyLDAsMCwwLS4zNDgsNC43MjksMTEuMzgsMTEuMzgsMCwwLDAsLjk3NCw0LjM4MSw2LjU2Nyw2LjU2NywwLDAsMCwyLjkyMSwzLjEyOSw4LjksOC45LDAsMCwwLDQuMzgxLDEuMTEzQTEzLjc3NiwxMy43NzYsMCwwLDAsMzY2LjE1Niw4Ny45ODhabTMzLjU4OC0uNDg3aDE2LjY4OWwxMS41NDQtNjkuOTU4SDQxNS40NlYxLjQxaDM0Ljc3TDQzNS45MDUsODcuNWgxMi41MTd2MTYuMTM0SDM5OS43NDRWODcuNVpNNDY4LjMxLDI5LjkyMmgxOS42MTFsLTEuNTMsOS4zMTlhMzEuMjg3LDMxLjI4NywwLDAsMSwzLjgyNS00LjQ1MSwyMS40MTMsMjEuNDEzLDAsMCwxLDQuNzI4LTMuNDc3LDE5LjA0OSwxOS4wNDksMCwwLDEsNS40MjUtMS45NDdBMjkuNDQ1LDI5LjQ0NSwwLDAsMSw1MDYsMjguODA5YTE5LjA5MywxOS4wOTMsMCwwLDEsNi44ODUsMS4yNTIsMTMuMDQxLDEzLjA0MSwwLDAsMSw1LjQyNCwzLjgyNSwxOC4xNTQsMTguMTU0LDAsMCwxLDMuMjY4LDUuODQxLDMwLjMxNywzMC4zMTcsMCwwLDEsMS40NjEsNi43NDYsNDEuMTUyLDQxLjE1MiwwLDAsMSwuMDY5LDcuMTYzcS0wLjI4LDMuNjg3LS44MzQsNy4zbC0zLjA2LDE4LjA4MWE0OC4zLDQ4LjMsMCwwLDEtMi43MTIsOS40NTcsMjcuOTc4LDI3Ljk3OCwwLDAsMS01LjM1NSw4LjU1M0EyMi4zMDYsMjIuMzA2LDAsMCwxLDUwMi44LDEwMi44YTI2LjA2OSwyNi4wNjksMCwwLDEtOS43MzUsMS45NDcsMjAuOTIsMjAuOTIsMCwwLDEtNS41NjMtLjc2NSwxMS4xMzUsMTEuMTM1LDAsMCwxLTQuNzI5LTIuNTczLDE0Ljg2OSwxNC44NjksMCwwLDEtMy4yLTQuMzExLDI2LjYyMiwyNi42MjIsMCwwLDEtMS45NDctNS4xNDZsLTYuNjc2LDQwLjE5NEg0NTEuNDgyWk00OTIuMTYzLDg3LjcxQTExLjI1NiwxMS4yNTYsMCwwLDAsNDk2LjIsODVhMTIuNDgyLDEyLjQ4MiwwLDAsMCwyLjY0My00LjEsMjQuODM1LDI0LjgzNSwwLDAsMCwxLjMyMS00LjUybDIuOTIxLTE4LjA4MWEyMy4yNCwyMy4yNCwwLDAsMCwuMzQ3LTQuNzI5LDExLjQ1MywxMS40NTMsMCwwLDAtLjk3My00LjM4MSw2LjYxLDYuNjEsMCwwLDAtMi45MjEtMy4xMjksOC45MzIsOC45MzIsMCwwLDAtNC4zODEtMS4xMTMsMTMuNzYxLDEzLjc2MSwwLDAsMC00LjEuNjI2LDkuNDYsOS40NiwwLDAsMC0zLjYxNiwyLjA4NkE5Ljc5MSw5Ljc5MSwwLDAsMCw0ODUsNTEuMDYyYTIxLjI0OSwyMS4yNDksMCwwLDAtMS4yNTIsMy44OTRsLTIuOTIsMTguMDgxcS0wLjI4LDEuNjY5LS40ODcsMy40MDdhMTYuMTkzLDE2LjE5MywwLDAsMC0uMDcsMy4zMzgsMjUuMTg0LDI1LjE4NCwwLDAsMCwuNDg3LDMuMkE4Ljk3OSw4Ljk3OSwwLDAsMCw0ODEuOTQsODUuOWE1LjMsNS4zLDAsMCwwLDIuMzY1LDIuMDE3LDcuNjE5LDcuNjE5LDAsMCwwLDMuMi43QTEyLjU4OSwxMi41ODksMCwwLDAsNDkyLjE2Myw4Ny43MVoiIGZpbGw9IiNmYjQ5MzQiIGZpbGwtcnVsZT0iZXZlbm9kZCIvPjwvZz48L3N2Zz4=
// @homepageURL    https://github.com/koresent/userscripts
// @supportURL     https://github.com/koresent/userscripts/issues
// @updateURL      https://raw.githubusercontent.com/koresent/userscripts/refs/heads/main/youtube/ytdlp-download.user.js
// @downloadURL    https://raw.githubusercontent.com/koresent/userscripts/refs/heads/main/youtube/ytdlp-download.user.js
//
// @match          *://*.youtube.com/*
// @match          *://*.youtu.be/*
//
// @connect        127.0.0.1
// @connect        localhost
// @connect        zen-bridge.lan
//
// @run-at         document-start
//
// @grant          GM_xmlhttpRequest
// @grant          GM_registerMenuCommand
// ==/UserScript==

(function () {
    'use strict';

    const BRIDGE_URLS = [
        'http://127.0.0.1:48240',
        'https://zen-bridge.lan'
    ];

    const FORMAT_PRESETS = [
        { id: 'best', label: '🎬 Download Video (Best Quality)', format: 'bestvideo+bestaudio/best', audioOnly: false },
        { id: '1080p', label: '🎬 Download Video (1080p)', quality: '1080p', audioOnly: false },
        { id: '720p', label: '🎬 Download Video (720p)', quality: '720p', audioOnly: false },
        { id: '480p', label: '🎬 Download Video (480p)', quality: '480p', audioOnly: false },
        { id: 'audio_mp3', label: '🎵 Download Audio (MP3)', format: 'audio', audioOnly: true, audioFormat: 'mp3' }
    ];

    function getCurrentVideoUrl() {
        const url = new URL(window.location.href);
        if (url.pathname.startsWith('/shorts/')) {
            const shortId = url.pathname.split('/')[2];
            return `https://www.youtube.com/watch?v=${shortId}`;
        }
        const v = url.searchParams.get('v');
        if (v) {
            return `https://www.youtube.com/watch?v=${v}`;
        }
        return null;
    }

    function sendDownloadRequest(preset, customOptions = {}) {
        const videoUrl = getCurrentVideoUrl();
        if (!videoUrl) {
            console.warn('[yt-dlp-bridge] Not on a valid YouTube video or Shorts page.');
            return;
        }

        const payload = {
            url: videoUrl,
            format: preset?.format || customOptions.format || 'bestvideo+bestaudio/best',
            quality: preset?.quality || customOptions.quality,
            audio_only: preset?.audioOnly ?? customOptions.audio_only ?? false,
            audio_format: preset?.audioFormat || customOptions.audio_format || 'mp3',
            path: '~/Downloads'
        };

        const tryBridge = (bridgeIdx) => {
            if (bridgeIdx >= BRIDGE_URLS.length) {
                console.error('[yt-dlp-bridge] Failed to connect: zen-bridge daemon is not running.');
                return;
            }
            const base = BRIDGE_URLS[bridgeIdx];
            GM_xmlhttpRequest({
                method: 'POST',
                url: `${base}/api/download`,
                headers: { 'Content-Type': 'application/json' },
                data: JSON.stringify(payload),
                timeout: 5000,
                onload: (res) => {
                    if (res.status !== 200) {
                        console.error('[yt-dlp-bridge] Bridge returned error:', res.status, res.responseText);
                    }
                },
                ontimeout: () => tryBridge(bridgeIdx + 1),
                onerror: () => tryBridge(bridgeIdx + 1)
            });
        };

        tryBridge(0);
    }

    function promptCustomDownload() {
        const customFormat = prompt(
            'Enter format or parameters for yt-dlp (e.g. bestaudio or bestvideo[height<=1080]):',
            'best'
        );
        if (customFormat === null) return;
        sendDownloadRequest(null, { format: customFormat.trim() });
    }

    function registerMenuCommands() {
        FORMAT_PRESETS.forEach(preset => {
            GM_registerMenuCommand(preset.label, () => {
                sendDownloadRequest(preset);
            });
        });

        GM_registerMenuCommand('⚙️ Download with Custom Format...', () => {
            promptCustomDownload();
        });
    }

    function registerHotkeys() {
        window.addEventListener('keydown', (e) => {
            if (e.altKey && !e.ctrlKey && !e.metaKey && (e.key === 'd' || e.code === 'KeyD')) {
                const targetTag = e.target?.tagName?.toLowerCase();
                if (targetTag === 'input' || targetTag === 'textarea' || e.target?.isContentEditable) {
                    return;
                }
                e.preventDefault();
                sendDownloadRequest(FORMAT_PRESETS[0]);
            }
        });
    }

    registerMenuCommands();
    registerHotkeys();
})();
