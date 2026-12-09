// ==UserScript==
// @name           ⚙ [Brave Search] Auto-Expand AI, Infobox & Filters
// @namespace      github.com/koresent/userscripts
// @version        1.0.1
// @description    Automatically expands LLM snippet, infobox, and filters on Brave Search
// @author         Koresent
// @license        GPL-3.0
// @icon           data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI2NCIgaGVpZ2h0PSI2NCIgdmlld0JveD0iMCAwIDY0IDY0Ij48Y2lyY2xlIGN4PSIzMiIgY3k9IjMyIiByPSIzMCIgZmlsbD0iIzFkMjAyMSIgc3Ryb2tlPSIjNTA0OTQ1IiBzdHJva2Utd2lkdGg9IjEuNSIvPjxnIHRyYW5zZm9ybT0idHJhbnNsYXRlKDExLjUsMTEpIHNjYWxlKDAuMDgpIj48cGF0aCBkPSJtNDc0LjMgMTY1LjYtMTUuOC00Mi45IDExLTI0LjZjMS40LTMuMi43LTYuOS0xLjctOS40bC0yOS45LTMwLjJjLTEzLjEtMTMuMy0zMi42LTE3LjgtNTAuMi0xMS43bC04LjQgMi45TDMzMy43LjQgMjU2LjMgMGgtLjVMMTc4IC42bC00NS42IDQ5LjgtOC4xLTIuOWMtMTcuNy02LjItMzcuNC0xLjYtNTAuNiAxMS44TDQzLjMgOTAuMWMtMiAyLTIuNSA0LjktMS40IDcuNWwxMS40IDI1LjUtMTUuNyA0Mi44IDEwLjIgMzguNiA0Ni4zIDE3Ni4xYzUuMyAyMC4zIDE3LjYgMzguMSAzNC43IDUwLjIgMCAwIDU2LjIgMzkuNyAxMTEuNyA3NS43IDkgNy4yIDIxLjkgNy4yIDMwLjkgMCA2Mi4zLTQwLjggMTExLjYtNzUuOCAxMTEuNi03NS44IDE3LjEtMTIuMiAyOS4zLTMwIDM0LjctNTAuMmw0Ni4xLTE3Ni4yeiIgZmlsbD0iI2ZlODAxOSIvPjxwYXRoIGQ9Ik0yNjguOCAzMTcuNGMtMy0xLjMtNi0yLjQtOS4xLTMuM2gtNS41Yy0zLjEuOS02LjIgMi05LjEgMy4zbC0xMy44IDUuN2MtNC40IDEuOC0xMS40IDUuMS0xNS42IDcuMmwtMjUuNCAxMy4yYy0yLjUuOC0zLjkgMy42LTMuMSA2LjEuNCAxLjMgMS4zIDIuMyAyLjUgMi45bDIyLjEgMTUuNmMzLjkgMi43IDEwIDcuNSAxMy42IDEwLjhsNi4yIDUuM2MzLjYgMy4xIDkuNCA4LjIgMTMgMTEuNGw1LjkgNS4yYzMuOCAzLjEgOS4yIDMuMSAxMyAwbDYuMi01LjQgMTMtMTEuMyA2LjItNS41YzMuNi0zLjEgOS43LTcuOSAxMy41LTEwLjhsMjIuMS0xNS44YzIuNC0xLjEgMy40LTQgMi4zLTYuNC0uNi0xLjItMS42LTIuMS0yLjktMi41bC0yNS40LTEyLjljLTQuMi0yLjItMTEuMy01LjQtMTUuNy03LjJ6IiBmaWxsPSIjZmJmMWM3Ii8+PHBhdGggZD0ibTQyNS4yIDE3NS4yLjctMi4zYzAtMy4xLS4xLTYuMS0uNi05LjItMi4xLTUuNC00LjktMTAuNi04LjItMTUuNGwtMTQuNC0yMS4xYy0yLjctMy45LTcuMi0xMC4yLTEwLjItMTMuOWwtMTkuMi0yNC4xYy0xLjgtMi4zLTMuNy00LjYtNS43LTYuN2gtLjRzLTMuOS43LTguNSAxLjZsLTI5LjQgNS43LTEyLjkgMi41Yy00LjMuMi04LjYtLjQtMTIuNi0xLjhMMjgwLjYgODNjLTQuNS0xLjUtMTItMy42LTE2LjYtNC42cS03LjM1LS43NS0xNC43IDBjLTQuNiAxLjEtMTIuMSAzLjItMTYuNiA0LjZsLTIzLjIgNy41Yy00IDEuNC04LjMgMi0xMi42IDEuOEwxODQgOTBsLTI5LjQtNS42Yy00LjctLjktOC41LTEuNi04LjUtMS42aC0uNGMtMiAyLjEtNCA0LjMtNS43IDYuN2wtMTkuMiAyNC4xYy0yLjkgMy42LTcuNiAxMC0xMC4yIDEzLjlsLTE0LjQgMjEuMWMtMi41IDMuNi00LjcgNy40LTYuOCAxMS4zLTEuMiA0LjMtMS45IDguOC0xLjkgMTMuM2wuNyAyLjNjLjMgMS41LjggMi45IDEuMyA0LjMgMyAzLjYgOC4xIDkuNSAxMS4zIDEzbDUwLjIgNTMuNGMzLjQgNCA0LjQgOS41IDIuNSAxNC40bC04LjIgMTkuNWMtMS45IDUuMi0yIDEwLjgtLjQgMTZsMS43IDQuNWMyLjcgNy4zIDcuMyAxMy44IDEzLjQgMTguOGw3LjkgNi40YzQuMiAzIDkuNiAzLjcgMTQuNCAxLjdsMjguMS0xMy40YzUuMi0yLjYgMTAtNS44IDE0LjQtOS41bDIyLjUtMjAuM2MzLjctMy4zIDQtOSAuNi0xMi43bC0uMi0uMi01MC43LTM0LjJjLTQtMi44LTUuMy04LjEtMy4xLTEyLjVsMTkuNy0zN2MyLjMtNC42IDIuNi05LjggMS0xNC43LTIuNC00LjYtNi40LTguMS0xMS4yLTEwLjFsLTYxLjYtMjMuM2MtNC40LTEuNy00LjItMy42LjUtMy45bDM2LjItMy42YzUuNy0uNCAxMS40LjEgMTYuOSAxLjVsMzEuNSA4LjhjNC42IDEuNCA3LjUgNiA2LjcgMTAuOGwtMTIuNCA2Ny42Yy0uOCAzLjctMSA3LjYtLjYgMTEuNC41IDEuNiA0LjcgMy42IDkuNCA0LjdsMTkuMiA0LjFjNS42IDEgMTEuMyAxIDE2LjkgMGwxNy4zLTMuOWM0LjYtMSA4LjgtMy4yIDkuNC00LjguNC0zLjguMi03LjctLjYtMTEuNGwtMTIuNS02Ny42Yy0uOC00LjggMi4xLTkuNCA2LjctMTAuOGwzMS41LTguOGM1LjUtMS40IDExLjItMS45IDE2LjktMS41bDM2LjIgMy40YzQuNy40IDUgMi4yLjUgMy45bC02MS42IDIzLjRjLTQuOCAyLTguNyA1LjYtMTEuMiAxMC4xLTEuNiA0LjgtMS4zIDEwLjEgMSAxNC43bDE5LjcgMzdjMi4yIDQuMy45IDkuNi0zLjEgMTIuNWwtNTAuNyAzNC4yYy0zLjQgMy42LTMuMyA5LjMuMyAxMi43bC4yLjIgMjIuNSAyMC4zYzQuNCAzLjcgOS4yIDYuOSAxNC40IDkuNWwyOC4xIDEzLjNjNC44IDEuOSAxMC4yIDEuMyAxNC40LTEuOGw3LjktNi41YzYuMS01IDEwLjctMTEuNCAxMy40LTE4LjhsMS43LTQuNWMxLjYtNS4yIDEuNS0xMC45LS40LTE2bC04LjMtMTkuNWMtMS44LTQuOS0uOC0xMC40IDIuNS0xNC40bDUwLjItNTMuNWMzLjMtMy42IDguMy05LjMgMTEuMy0xMyAuNS0xLjMgMS0yLjcgMS40LTQuMiIgZmlsbD0iI2ZiZjFjNyIvPjwvZz48Y2lyY2xlIGN4PSI1MSIgY3k9IjUxIiByPSI5LjUiIGZpbGw9IiMyODI4MjgiIHN0cm9rZT0iIzUwNDk0NSIgc3Ryb2tlLXdpZHRoPSIxLjUiLz48cGF0aCBkPSJNNDkgNDlsLTIuNS0yLjVtMCAwaDIuMm0tMi4yIDB2Mi4yTTUzIDUzbDIuNSAyLjVtMCAwaC0yLjJtMi4yIDB2LTIuMk01MyA0OWwyLjUtMi41bTAgMGgtMi4ybTIuMiAwdjIuMk00OSA1M2wtMi41IDIuNW0wIDBoMi4ybS0yLjIgMHYtMi4yIiBmaWxsPSJub25lIiBzdHJva2U9IiNmYWJkMmYiIHN0cm9rZS13aWR0aD0iMS42IiBzdHJva2UtbGluZWNhcD0icm91bmQiIHN0cm9rZS1saW5lam9pbj0icm91bmQiLz48L3N2Zz4=
// @homepageURL    https://github.com/koresent/userscripts
// @supportURL     https://github.com/koresent/userscripts/issues
// @updateURL      https://raw.githubusercontent.com/koresent/userscripts/refs/heads/main/brave/search-auto-expand.user.js
// @downloadURL    https://raw.githubusercontent.com/koresent/userscripts/refs/heads/main/brave/search-auto-expand.user.js
//
// @match          https://search.brave.com/*
//
// @run-at         document-end
//
// @grant          none
// ==/UserScript==

(function() {
    'use strict';
    const targets = {
        llm: { selector: '#llm-show-more-button', discoveredAt: 0, clicked: false },
        infobox: { selector: '.infobox-factsheet-show-more', discoveredAt: 0, clicked: false },
        filters: { selector: 'button[aria-label="Фильтры"]', discoveredAt: 0, clicked: false }
    };
    const interval = setInterval(() => {
        const now = Date.now();
        let allDone = true;
        for (const [key, state] of Object.entries(targets)) {
            if (state.clicked) continue;
            allDone = false;
            const elements = document.querySelectorAll(state.selector);
            let targetEl = null;
            for (const el of elements) {
                if (el.offsetWidth > 0 || el.offsetHeight > 0) {
                    targetEl = el;
                    break;
                }
            }
            if (targetEl) {
                if (state.discoveredAt === 0) {
                    state.discoveredAt = now;
                } else if (now - state.discoveredAt > 1000) {
                    targetEl.click();
                    state.clicked = true;
                }
            }
        }
        if (allDone) {
            clearInterval(interval);
        }
    }, 200);
    setTimeout(() => {
        clearInterval(interval);
    }, 30000);
})();
