// ==UserScript==
// @name           ⚙ [General] Redirector
// @namespace      github.com/koresent/userscripts
// @version        1.3.2
// @description    Automatically redirects Reddit, Habr, X, Wikipedia, and YouTube to alternative frontends/apps with toggleable menus.
// @author         Koresent
// @license        GPL-3.0
// @icon           data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI2NCIgaGVpZ2h0PSI2NCIgdmlld0JveD0iMCAwIDY0IDY0Ij48Y2lyY2xlIGN4PSIzMiIgY3k9IjMyIiByPSIzMCIgZmlsbD0iIzFkMjAyMSIgc3Ryb2tlPSIjNTA0OTQ1IiBzdHJva2Utd2lkdGg9IjEuNSIvPjxwYXRoIGQ9Ik0zMSAyMEgyMWE0IDQgMCAwIDAtNCA0djE5YTQgNCAwIDAgMCA0IDRoMTlhNCA0IDAgMCAwIDQtNFYzMyIgZmlsbD0ibm9uZSIgc3Ryb2tlPSIjOTI4Mzc0IiBzdHJva2Utd2lkdGg9IjQiIHN0cm9rZS1saW5lY2FwPSJyb3VuZCIgc3Ryb2tlLWxpbmVqb2luPSJyb3VuZCIvPjxsaW5lIHgxPSIyOSIgeTE9IjM1IiB4Mj0iNDYiIHkyPSIxOCIgc3Ryb2tlPSIjODNhNTk4IiBzdHJva2Utd2lkdGg9IjQuMiIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIi8+PHBhdGggZD0iTTM1IDE3aDEydjEyIiBmaWxsPSJub25lIiBzdHJva2U9IiM4M2E1OTgiIHN0cm9rZS13aWR0aD0iNC4yIiBzdHJva2UtbGluZWNhcD0icm91bmQiIHN0cm9rZS1saW5lam9pbj0icm91bmQiLz48L3N2Zz4=
// @homepageURL    https://github.com/koresent/userscripts
// @supportURL     https://github.com/koresent/userscripts/issues
// @updateURL      https://raw.githubusercontent.com/koresent/userscripts/refs/heads/main/general/redirector.user.js
// @downloadURL    https://raw.githubusercontent.com/koresent/userscripts/refs/heads/main/general/redirector.user.js
//
// @match          *://*.reddit.com/*
// @match          *://red.umbra.team/*
// @match          *://*.habr.com/*
// @match          *://geekr.vercel.app/*
// @match          *://*.x.com/*
// @match          *://x.umbra.team/*
// @match          *://*.wikipedia.org/wiki/*
// @match          *://*.wikiwand.com/*
// @match          *://www.youtube.com/*
// @match          *://m.youtube.com/*
// @match          *://music.youtube.com/*
//
// @run-at         document-start
//
// @grant          GM_getValue
// @grant          GM_setValue
// @grant          GM_registerMenuCommand
// @grant          window.close
// ==/UserScript==

(function() {
    'use strict';

    // Retrieve toggle states from storage (default is true)
    const settings = {
        reddit: GM_getValue('redirect_reddit', true),
        habr: GM_getValue('redirect_habr', true),
        x: GM_getValue('redirect_x', true),
        wikipedia: GM_getValue('redirect_wikipedia', true),
        youtube: GM_getValue('redirect_youtube', true)
    };

    const currentUrl = window.location.href;
    const hostname = window.location.hostname;

    // Toggle setting and reload page or return to original site
    function toggleSetting(name, key) {
        const newValue = !settings[name];
        GM_setValue(key, newValue);
        settings[name] = newValue;

        // If redirect was disabled while currently on the target frontend, redirect back to original website
        if (!newValue) {
            const urlObj = new URL(window.location.href);

            if (name === 'reddit' && /(?:^|\.)red\.umbra\.team$/.test(hostname)) {
                window.location.replace('https://www.reddit.com' + urlObj.pathname + urlObj.search + urlObj.hash);
                return;
            }
            if (name === 'habr' && hostname === 'geekr.vercel.app') {
                const match = urlObj.pathname.match(/^\/post\/(\d+)/);
                if (match) {
                    window.location.replace(`https://habr.com/post/${match[1]}/` + urlObj.search + urlObj.hash);
                    return;
                }
                window.location.replace('https://habr.com/' + urlObj.search + urlObj.hash);
                return;
            }
            if (name === 'x' && /(?:^|\.)x\.umbra\.team$/.test(hostname)) {
                window.location.replace('https://x.com' + urlObj.pathname + urlObj.search + urlObj.hash);
                return;
            }
            if (name === 'wikipedia' && /(?:^|\.)wikiwand\.com$/.test(hostname)) {
                const match = urlObj.pathname.match(/^\/([a-z0-9-]+)\/(.+)/i);
                if (match) {
                    window.location.replace(`https://${match[1]}.wikipedia.org/wiki/${match[2]}` + urlObj.search + urlObj.hash);
                    return;
                }
                window.location.replace('https://wikipedia.org/' + urlObj.search + urlObj.hash);
                return;
            }
        }

        window.location.reload();
    }

    // Register menu commands
    GM_registerMenuCommand(`Reddit -> Redlib: ${settings.reddit ? '✅ ON' : '❌ OFF'}`, () => toggleSetting('reddit', 'redirect_reddit'));
    GM_registerMenuCommand(`Habr -> Geekr: ${settings.habr ? '✅ ON' : '❌ OFF'}`, () => toggleSetting('habr', 'redirect_habr'));
    GM_registerMenuCommand(`X -> Nitter: ${settings.x ? '✅ ON' : '❌ OFF'}`, () => toggleSetting('x', 'redirect_x'));
    GM_registerMenuCommand(`Wikipedia -> Wikiwand: ${settings.wikipedia ? '✅ ON' : '❌ OFF'}`, () => toggleSetting('wikipedia', 'redirect_wikipedia'));
    GM_registerMenuCommand(`YouTube -> Stream Tube: ${settings.youtube ? '✅ ON' : '❌ OFF'}`, () => toggleSetting('youtube', 'redirect_youtube'));

    // ==========================================
    // 1. Reddit to Redlib
    // ==========================================
    if (settings.reddit && /(?:^|\.)reddit\.com$/.test(hostname)) {
        const targetInstance = 'https://red.umbra.team';
        const urlObj = new URL(currentUrl);
        const targetUrl = targetInstance + urlObj.pathname + urlObj.search + urlObj.hash;

        if (targetUrl !== currentUrl) {
            window.location.replace(targetUrl);
            return;
        }
    }

    // ==========================================
    // 2. Habr to Geekr
    // ==========================================
    if (settings.habr && window.top === window.self && /(?:^|\.)habr\.com$/.test(hostname)) {
        let lastCheckedHabrHref = '';

        const redirectHabr = () => {
            const href = window.location.href;
            if (lastCheckedHabrHref === href) return;
            lastCheckedHabrHref = href;

            // Skip sandbox posts as Geekr does not support sandbox
            if (window.location.pathname.includes('/sandbox/')) return;

            const match = window.location.pathname.match(/\/(?:articles|post|news|p)\/(\d+)/);
            if (!match) return;

            const postId = match[1];
            const hash = window.location.hash || '';
            const targetUrl = `https://geekr.vercel.app/post/${postId}/${hash}`;

            if (targetUrl !== href) {
                window.location.replace(targetUrl);
            }
        };

        // Follow Habr SPA navigations without relying on page-context history patching
        window.addEventListener('popstate', redirectHabr);
        setInterval(() => {
            if (lastCheckedHabrHref !== window.location.href) {
                redirectHabr();
            }
        }, 500);

        redirectHabr();
        return;
    }

    // ==========================================
    // 3. X to Nitter
    // ==========================================
    if (settings.x && /(?:^|\.)x\.com$/.test(hostname)) {
        const targetInstance = 'https://x.umbra.team';
        const urlObj = new URL(currentUrl);
        const targetUrl = targetInstance + urlObj.pathname + urlObj.search + urlObj.hash;

        if (targetUrl !== currentUrl) {
            window.location.replace(targetUrl);
            return;
        }
    }

    // ==========================================
    // 4. Wikipedia to Wikiwand
    // ==========================================
    if (settings.wikipedia && /(?:^|\.)wikipedia\.org$/.test(hostname)) {
        // Skip redirect if returning from Wikiwand (oldformat parameter)
        if (!/[?&]oldformat\b/i.test(window.location.search)) {
            const hostMatch = hostname.match(/^([a-z0-9-]+?)(?:\.m)?\.wikipedia\.org$/i);
            if (hostMatch && hostMatch[1].toLowerCase() !== 'www') {
                const pathMatch = window.location.pathname.match(/^\/wiki\/([^?#]+)/);
                if (pathMatch) {
                    const lang = hostMatch[1].toLowerCase();
                    const article = pathMatch[1];
                    const hash = window.location.hash || '';
                    const targetUrl = `https://www.wikiwand.com/${lang}/${article}${hash}`;

                    window.location.replace(targetUrl);
                    return;
                }
            }
        }
    }

    // ==========================================
    // 5. YouTube to Stream Tube
    // ==========================================
    if (settings.youtube && window.top === window.self && /^(?:www|m|music)\.youtube\.com$/i.test(hostname)) {
        const isVideoPage = (urlObj) => {
            const path = urlObj.pathname;
            return (path === '/watch' && Boolean(urlObj.searchParams.get('v')))
                || path.startsWith('/shorts/')
                || path.startsWith('/live/');
        };

        const getPlayingVideo = () => {
            return document.querySelector('#movie_player video, video.html5-main-video, ytd-reel-video-renderer[is-active] video, video');
        };

        const buildStreamTubeLink = (href) => {
            const url = new URL(href);
            if (isVideoPage(url)) {
                const video = getPlayingVideo();
                if (video && video.currentTime > 5 && !(video.duration && video.duration - video.currentTime < 5)) {
                    url.searchParams.set('t', Math.floor(video.currentTime) + 's');
                }
            }
            return 'streamtube://open?url=' + encodeURIComponent(url.href);
        };

        let lastRedirectedHref = '';

        const redirectYouTube = () => {
            const href = window.location.href;
            if (lastRedirectedHref === href) return;

            lastRedirectedHref = href;
            const video = getPlayingVideo();
            const link = buildStreamTubeLink(href);
            if (video && !video.paused) video.pause();
            window.location.href = link;

            // Give the browser a moment to hand off streamtube:// before closing the tab
            setTimeout(() => {
                window.close();
            }, 300);
        };

        // Follow YouTube SPA navigations
        window.addEventListener('yt-navigate-finish', redirectYouTube);
        window.addEventListener('popstate', redirectYouTube);

        let lastObservedHref = window.location.href;
        setInterval(() => {
            if (lastObservedHref !== window.location.href) {
                lastObservedHref = window.location.href;
                redirectYouTube();
            }
        }, 700);

        redirectYouTube();
    }
})();
