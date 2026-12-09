// ==UserScript==
// @name           ⚙ [Vikunja] Tweaks
// @namespace      github.com/koresent/userscripts
// @version        1.4.1
// @description    Auto-collapse Done column, Export Sorted Column to Clipboard with Custom Priorities and Emojis.
// @author         Koresent
// @license        GPL-3.0
// @icon           data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI2NCIgaGVpZ2h0PSI2NCIgdmlld0JveD0iMCAwIDY0IDY0Ij48Y2lyY2xlIGN4PSIzMiIgY3k9IjMyIiByPSIzMCIgZmlsbD0iIzQ1ODU4OCIgc3Ryb2tlPSIjNTA0OTQ1IiBzdHJva2Utd2lkdGg9IjEuNSIvPjxnIHRyYW5zZm9ybT0idHJhbnNsYXRlKDIuNSwyLjUpIHNjYWxlKDAuMTE1KSI+PHBhdGggZD0iTTMzNC45IDMyMi44YzkuNS0yNy44IDI1LjEtMzYuMyAyNy4xLTc5LjIuNy0xNS4xLTMuOS02Mi45LTMuOS02Mi45czcuNC0xOS4yLTYuOS00MC42Yy0yMi4yLTMzLjItNjcuOC0zNS40LTkxLjgtMzUuNHMtNjkuMSAyLjMtOTEuMyAzNS40Yy0xNC4zIDIxLjQtNi45IDQwLjYtNi45IDQwLjZzLTIuNSAyNC42LTQuNCA0Ni4zYy0uNSA1LjEgMCAyNS4zLjcgMzAuMSAxLjEgOC43IDMuOCAxNy4zIDYuOSAyNS42IDMuOCAxMC42IDkuOCAyMS4zIDE0LjMgMzIuMSAxMy44IDMyLjcgMi4yIDczLjMgMi45IDEwOC42LjYgMjUuMS01LjMgNTAuNS03LjYgNzUgMjYuMSA4LjkgNTMuNyAxMy41IDgyIDEzLjUgMzEuOCAwIDYyLjctNS44IDkxLjYtMTctNS40LTMwLjctMTEuNy01OS44LTEyLjctNzAuOS0yLjgtMzMuNC0xMS02OSAwLTEwMS4yIiBmaWxsPSIjZWJkYmIyIi8+PHBhdGggZD0iTTE1OS40IDEyNy4zYy4zIDUgLjggMTAuMSAyLjIgMTQuOS40IDEuNSAxLjEgNS4yIDMgNS44IDIuNC43IDYuOS0yLjIgOC42LTMuNCAzLjMtMi40IDYuNC00LjkgOS42LTcuMyAyLjEtMS42IDQuNC0yLjggNi40LTQuNCAyLjItMS43IDMuOS0zLjggNS44LTUuOSAyLjMtMi41IDMuOS01LjEgNS43LTcuOCAxLjQtMi4yIDkuOC0zLjYgMTEuMi01LjYgMS41LTIuMi4yLTQuOS4yLTcuNiAwLTE5LjcgMS4yLTM5LjIgMS42LTU4LjUuNS0xMy4yIDUuNy0yOS0xNC4yLTIyLjgtNDIuNCAxMy4yLTQyIDcxLjktNDAuMSAxMDIuNm0xODcuNSAyNy42Yy0uNC0uNS0xLjEtLjktMS43LTEuMy0yLjQtMS44LTQuNi0zLjYtNi43LTUuNy0yLjUtMi42LTUuMS01LTcuNS03LjctMi4xLTIuMy00LjYtNC40LTYuNi02LjgtMS40LTEuNi0yLjctMy4yLTMuOS00LjktLjYtLjgtLjktMS45LTEuNC0yLjgtLjctMS4zLTEwLjYtMi43LTkuNi00IDEuNy0yLjIgNS40LTQuMSA2LjMtNi42IDQuNi0xMi45IDYuNi02NC45IDcuMS03OC4yIDEuNC0zMy45IDMxLjIgMS43IDM2LjQgMTUuMyAxNS4xIDM5LjcgNi4xIDY4LjctMTIuMyAxMDIuNyIgZmlsbD0iI2ViZGJiMiIvPjxwYXRoIGQ9Ik0zMDYuNCAyODUuNWMwLTE5LjYtMi41LTI3LjUtMTMuNC0zNy4xLTYuOC02LTE0LjgtOC4zLTI3LjUtOC0xMi43LS4zLTIxLjkgMy42LTI4LjUgMTAuNC0xMCAxMC40LTEyLjYgMTYuNS0xMi42IDM2LjEgMCAxMC42IDExLjQgMzQgMTQuOCAzOS40IDUuNiA5LjUgMTYuMSAxMyAyNi4zIDEyLjMgMTAuMi43IDIwLjctMi43IDI2LjMtMTIuMyAzLjQtNS4zIDE0LjYtMjguMyAxNC42LTQwLjgiIGZpbGw9IiNkNWM0YTEiLz48cGF0aCBkPSJNMTc2LjMgMTQ1LjNjLTIuNi0yMi45LTEwLjItNjMuNyAxNi4zLTg4IDIuOS0yLjcgMy43IDYuNCA0LjIgMTAuMS43IDUuMSAwIDE5LjUuMSAyNC42LjIgOS42IDIuMiAxNC42IDEuMyAxOS0yLjYgMTItNC42IDExLjItNy4xIDE4LjUtNC44IDE0LjQtMTQuMSAyMi0xNC44IDE1LjhtMTY2LTQuNWMyLjcgNC45IDkuOC0yMS4zIDEyLTMyLjcgMi4xLTEwLjcgNC44LTI0LjkgMS4xLTM1LjYtMi01LjctMTQuMS0yMi41LTE1LjUtMTYuNy0uNiAyLjItLjggMTguOS0yLjIgMjYuOC0xLjcgOS45LTQuOCAxOS42LTQuOCAyOS42IDAgMjIuNSA2LjggMjMuNSA5LjQgMjguNiIgZmlsbD0iI2QzODY5YiIgb3BhY2l0eT0iMC41Ii8+PHBhdGggZD0iTTIzMy44IDMxMi43YzEwLjUuOSAyMC45IDMuMyAzMS41IDIuOSA2LjctLjIgMTMuNy0xLjIgMjAuNC0yLjIgNC44LS43IDEwLjgtMS42IDE0LTUuMS4zIDEyLTI0LjYgMTUuNy0zNC4yIDE1LjktMTEuMy4zLTIzLjgtNC42LTMxLjctMTEuNSIgZmlsbD0iIzUwNDk0NSIvPjxwYXRoIGQ9Ik0yNjIuMSAyODcuOGMtMS4yIDcuNy0xLjQgMTUuNC0uNyAyMy4yLjIgMi0uMyA2LjggMi4zIDcuOCAyLjIuOCA0LjktLjcgNS4yLTIuNy42LTMuMy0uOC03LjUtLjktMTAuOS0uMS00IDAtNy45LjQtMTEuOS4zLTIuMyAxLjYtNS41LTEuMS03LjEtMi0xLjItNC45LS44LTUuMiAxLjYiIGZpbGw9IiM1MDQ5NDUiLz48cGF0aCBkPSJNMjgyLjQgMjY5LjFjLTYuMy4zLTEyLjEgMy44LTE2LjggNy4yLTQuMy0yLjgtMTAuNy01LjQtMTYuMS0zLjktMy4yLjktLjMgMS45IDEgMi43IDIuNSAxLjYgNC41IDMuOCA2LjMgNS45IDIuOCAzLjMgNS4yIDYuOSA4LjIgMTAuMSAyLTEuNSA0LTIuOSA1LjgtNC43LjgtLjggNy41LTkuOCA4LjYtMTEuMy43LTEgMS4zLTIgMi4xLTIuOS42LS45IDIuOC0yLjMuOS0zLjEiIGZpbGw9IiM1MDQ5NDUiLz48cGF0aCBkPSJNMjAyLjkgMjI2LjZjMy4xLTggNi40LTE4LjIgMTQuOS0xNi41IDYuNCAxLjQgMTUuMSAyMi45IDkuNSAyMC43LTMtMS4xLTUuNC0xMC45LTExLTEyLjItMy42LS44LTguNSAxMS42LTEzLjMgMTIuOC0yLjIuNi0xLTIuOC0uMS00LjhtOTEuMyAwYzMuMS04IDYuNC0xOC4yIDE0LjktMTYuNSA2LjQgMS40IDE1LjEgMjIuOSA5LjUgMjAuNy0zLTEuMS01LjQtMTAuOS0xMS0xMi4yLTMuNi0uOC04LjUgMTEuNi0xMy4zIDEyLjgtMi4xLjYtMS0yLjgtLjEtNC44IiBmaWxsPSIjMjgyODI4Ii8+PC9nPjxjaXJjbGUgY3g9IjUxIiBjeT0iNTEiIHI9IjkuNSIgZmlsbD0iIzI4MjgyOCIgc3Ryb2tlPSIjNTA0OTQ1IiBzdHJva2Utd2lkdGg9IjEuNSIvPjxjaXJjbGUgY3g9IjUxIiBjeT0iNTEiIHI9IjQuNSIgZmlsbD0ibm9uZSIgc3Ryb2tlPSIjZmFiZDJmIiBzdHJva2Utd2lkdGg9IjIiLz48Y2lyY2xlIGN4PSI1MSIgY3k9IjUxIiByPSIxLjYiIGZpbGw9IiNmZTgwMTkiLz48L3N2Zz4=
// @homepageURL    https://github.com/koresent/userscripts
// @supportURL     https://github.com/koresent/userscripts/issues
// @updateURL      https://raw.githubusercontent.com/koresent/userscripts/refs/heads/main/vikunja/tweaks.user.js
// @downloadURL    https://raw.githubusercontent.com/koresent/userscripts/refs/heads/main/vikunja/tweaks.user.js
//
// @match          https://tasks.umbra.team/*
//
// @run-at         document-end
//
// @grant          GM_getValue
// @grant          GM_setValue
// @grant          GM_registerMenuCommand
// @grant          GM_unregisterMenuCommand
// @grant          GM_addValueChangeListener
// ==/UserScript==

(function () {
    'use strict';

    const config = {
        collapseDoneEnabled: GM_getValue('collapseDoneEnabled', true),
        targetColumnTitle: GM_getValue('targetColumnTitle', '✅ Done')
    };

    const PRIORITY_MAP = {
        1: 'Low',
        2: 'Medium',
        3: 'High',
        4: 'Urgent',
        5: 'Do Now'
    };

    let menuIds = [];
    let globalTimer = null;

    function updateConfig(key, value) {
        config[key] = value;
        GM_setValue(key, value);
        renderMenu();
        applySpecificModule(key);
    }

    function applySpecificModule(key) {
        if (key === 'collapseDoneEnabled' || key === 'targetColumnTitle') {
            applyCollapseModule();
        }
    }

    function manageStyle(id, css, enable) {
        let el = document.getElementById(id);
        if (enable) {
            if (!el) {
                el = document.createElement('style');
                el.id = id;
                const target = document.head || document.documentElement;
                if (target) target.appendChild(el);
            }
            el.textContent = css;
        } else if (el) {
            el.remove();
        }
    }

    function htmlToMarkdown(htmlString) {
        if (!htmlString || !htmlString.trim()) return '-';

        const parser = new DOMParser();
        const doc = parser.parseFromString(htmlString, 'text/html');

        function convertNode(node) {
            let result = '';

            if (node.nodeType === Node.TEXT_NODE) {
                return node.textContent;
            }

            if (node.nodeType === Node.ELEMENT_NODE) {
                const tagName = node.tagName.toLowerCase();

                switch (tagName) {
                    case 'p':
                        result += '\n' + convertChildren(node) + '\n';
                        break;
                    case 'br':
                        result += '\n';
                        break;
                    case 'strong':
                    case 'b': {
                        const boldContent = convertChildren(node).trim();
                        if (boldContent) result += `**${boldContent}**`;
                        break;
                    }
                    case 'a': {
                        const href = node.getAttribute('href') || '';
                        const text = convertChildren(node).trim();
                        if (text) {
                            result += href ? `[${text}](${href})` : text;
                        }
                        break;
                    }
                    case 'ul':
                        result += '\n' + convertChildren(node) + '\n';
                        break;
                    case 'li': {
                        const isTask = node.getAttribute('data-type') === 'taskItem';
                        if (isTask) {
                            const checkbox = node.querySelector('input[type="checkbox"]');
                            const isChecked = checkbox ? checkbox.checked : (node.getAttribute('data-checked') === 'true');
                            const marker = isChecked ? '[x]' : '[ ]';

                            const contentDiv = node.querySelector('div');
                            const itemText = contentDiv ? convertNode(contentDiv).trim() : convertChildren(node).trim();
                            result += `* ${marker} ${itemText}\n`;
                        } else {
                            result += `* ${convertChildren(node).trim()}\n`;
                        }
                        break;
                    }
                    default:
                        result += convertChildren(node);
                        break;
                }
            }
            return result;
        }

        function convertChildren(parentNode) {
            let str = '';
            parentNode.childNodes.forEach(child => {
                str += convertNode(child);
            });
            return str;
        }

        let markdown = convertNode(doc.body);

        markdown = markdown
            .replace(/\n{3,}/g, '\n\n')
            .replace(/^\s+|\s+$/g, '');

        return markdown || '-';
    }

    function renderMenu() {
        if (window.self !== window.top) return;

        menuIds.forEach(id => GM_unregisterMenuCommand(id));
        menuIds = [];

        menuIds.push(GM_registerMenuCommand(
            `${config.collapseDoneEnabled ? '✅' : '❌'} Auto-collapse Done Column`,
            () => updateConfig('collapseDoneEnabled', !config.collapseDoneEnabled)
        ));

        menuIds.push(GM_registerMenuCommand(
            `    ↳ Set Target Column (${config.targetColumnTitle})`,
            () => {
                const userInput = prompt('Enter the exact column header title:', config.targetColumnTitle);
                if (userInput !== null && userInput.trim() !== '') {
                    updateConfig('targetColumnTitle', userInput.trim());
                }
            }
        ));
    }

    ['collapseDoneEnabled', 'targetColumnTitle'].forEach(key => {
        GM_addValueChangeListener(key, (name, oldValue, newValue, remote) => {
            if (remote) {
                config[name] = newValue;
                applySpecificModule(name);
                renderMenu();
            }
        });
    });

    let lastStateWasCollapsed = false;

    function getColumn() {
        const headers = document.querySelectorAll('.bucket-header h2.title');
        for (const header of headers) {
            if (header.textContent.trim() === config.targetColumnTitle) {
                return header.closest('.bucket');
            }
        }
        return null;
    }

    function collapseColumn(column) {
        if (!column || column.classList.contains('is-collapsed')) return;

        const dropdownTrigger = column.querySelector('.bucket-header .dropdown .dropdown-trigger');
        if (!dropdownTrigger) return;

        dropdownTrigger.click();

        setTimeout(() => {
            const items = column.querySelectorAll('.dropdown-content .dropdown-item');
            for (const item of items) {
                const text = item.textContent.toLowerCase();
                if (text.includes('collapse this column') || text.includes('свернуть эту колонку')) {
                    item.click();
                    break;
                }
            }
        }, 50);
    }

    function expandColumn(column) {
        if (!column || !column.classList.contains('is-collapsed')) return;
        const header = column.querySelector('.bucket-header');
        if (header) header.click();
    }

    function handleDragEnter(e) {
        const column = e.currentTarget;
        if (column.classList.contains('is-collapsed')) {
            expandColumn(column);
        }
    }

    function handleDragOver(e) {
        e.preventDefault();
        const column = e.currentTarget;
        if (column.classList.contains('is-collapsed')) {
            expandColumn(column);
        }
    }

    const COPY_SVG = `<svg style="width:14px;height:14px;" viewBox="0 0 448 512" fill="currentColor"><path d="M208 0H48C21.5 0 0 21.5 0 48v320c0 26.5 21.5 48 48 48h160c26.5 0 48-21.5 48-48V48c0-26.5-21.5-48-48-48zM176 352H80c-8.8 0-16-7.2-16-16s7.2-16 16-16h96c8.8 0 16 7.2 16 16s-7.2 16-16 16zm0-80H80c-8.8 0-16-7.2-16-16s7.2-16 16-16h96c8.8 0 16 7.2 16 16s-7.2 16-16 16zm0-80H80c-8.8 0-16-7.2-16-16s7.2-16 16-16h96c8.8 0 16 7.2 16 16s-7.2 16-16 16zm224-32v352c0 26.5-21.5 48-48 48H144c-26.5 0-48-21.5-48-48v-16h240c17.7 0 32-14.3 32-32V128h16c26.5 0 48 21.5 48 48z"/></svg>`;
    const CHECK_SVG = `<svg style="width:14px;height:14px;color:#23d160;" viewBox="0 0 448 512" fill="currentColor"><path d="M438.6 105.4c12.5 12.5 12.5 32.8 0 45.3l-256 256c-12.5 12.5-32.8 12.5-45.3 0l-128-128c-12.5-12.5-12.5-32.8 0-45.3s32.8-12.5 45.3 0L160 338.7 393.4 105.4c12.5-12.5 32.8-12.5 45.3 0z"/></svg>`;
    const SPIN_SVG = `<svg style="width:14px;height:14px;" class="fa-spin" viewBox="0 0 512 512" fill="currentColor"><path d="M304 48a48 48 0 1 0 -96 0 48 48 0 1 0 96 0zm0 416a48 48 0 1 0 -96 0 48 48 0 1 0 96 0zM48 304a48 48 0 1 0 0-96 48 48 0 1 0 0 96zm416 0a48 48 0 1 0 0-96 48 48 0 1 0 0 96zM134.1 134.1a48 48 0 1 0 -67.9-67.9 48 48 0 1 0 67.9 67.9zm243.8 243.8a48 48 0 1 0 -67.9-67.9 48 48 0 1 0 67.9 67.9zM134.1 377.9a48 48 0 1 0 -67.9 67.9 48 48 0 1 0 67.9-67.9zm243.8-243.8a48 48 0 1 0 -67.9 67.9 48 48 0 1 0 67.9-67.9z"/></svg>`;

    manageStyle('tm-vikunja-export-css', `@keyframes fa-spin { 0% { transform: rotate(0deg); } 100% { transform: rotate(360deg); } } .fa-spin { animation: fa-spin 1s linear infinite; }`, true);

    function injectExportButtons() {
        const headers = document.querySelectorAll('.bucket-header');
        headers.forEach(header => {
            if (header.querySelector('.tm-export-btn')) return;

            const dropdown = header.querySelector('.dropdown.options');
            if (!dropdown) return;

            const btn = document.createElement('button');
            btn.className = 'base-button base-button--type-button dropdown-trigger is-flex tm-export-btn';
            btn.type = 'button';
            btn.style.marginRight = '0.5rem';
            btn.style.background = 'transparent';
            btn.style.border = 'none';
            btn.style.cursor = 'pointer';
            btn.style.padding = '4px 8px';
            btn.style.alignItems = 'center';
            btn.innerHTML = COPY_SVG;
            btn.title = 'Copy column tasks description';

            btn.addEventListener('click', (e) => {
                e.stopPropagation();
                handleColumnExport(header.closest('.bucket'), btn);
            });

            dropdown.parentNode.insertBefore(btn, dropdown);
        });
    }

    async function handleColumnExport(bucketEl, buttonEl) {
        if (!bucketEl || buttonEl.classList.contains('is-loading')) return;

        const token = localStorage.getItem('token');
        if (!token) {
            console.error('[Vikunja Tweaks] Authorization token not found in Local Storage.');
            alert('Error: Authorization token not found in Local Storage. Please reload the page.');
            return;
        }

        const titleEl = bucketEl.querySelector('.bucket-header h2.title');
        const columnTitle = titleEl ? titleEl.textContent.trim() : 'Column';

        const taskCards = bucketEl.querySelectorAll('.tasks .task-item .task[data-task-id]');
        if (taskCards.length === 0) {
            alert('No tasks found in this column to copy.');
            return;
        }

        buttonEl.innerHTML = SPIN_SVG;
        buttonEl.classList.add('is-loading');

        try {
            const taskIds = Array.from(taskCards).map(card => card.getAttribute('data-task-id'));

            const requestHeaders = {
                'Authorization': `Bearer ${token}`,
                'Accept': 'application/json, text/plain, */*'
            };

            const fetchPromises = taskIds.map(id =>
                fetch(`https://tasks.umbra.team/api/v1/tasks/${id}?expand[]=reactions&expand[]=comments&expand[]=is_unread&expand[]=buckets`, {
                    headers: requestHeaders
                })
                .then(res => {
                    if (!res.ok) throw new Error(`Failed to fetch task ${id}: ${res.status}`);
                    return res.json();
                })
                .catch(err => {
                    console.error(err);
                    return null;
                })
            );

            const tasksData = await Promise.all(fetchPromises);
            const validTasks = tasksData.filter(t => t !== null);

            validTasks.sort((a, b) => {
                const pA = a.priority || 0;
                const pB = b.priority || 0;
                return pB - pA;
            });

            let outputText = `${columnTitle}\n\n`;

            validTasks.forEach(task => {
                const title = task.title ? task.title.trim() : 'Untitled';
                const rawPriority = task.priority || 0;
                const priorityText = PRIORITY_MAP[rawPriority] || null;

                const rawDescription = task.description ? task.description.trim() : '';
                const descriptionMarkdown = htmlToMarkdown(rawDescription);
                const hasDescription = descriptionMarkdown !== '-';

                outputText += `🎯 ${title}\n`;

                if (priorityText) {
                    outputText += `Priority: ${priorityText}\n`;
                }

                if (hasDescription) {
                    outputText += `Description: ${descriptionMarkdown}\n`;
                }

                outputText += `\n`;
            });

            outputText = outputText.trim();

            await navigator.clipboard.writeText(outputText);

            buttonEl.innerHTML = CHECK_SVG;
            setTimeout(() => {
                buttonEl.innerHTML = COPY_SVG;
                buttonEl.classList.remove('is-loading');
            }, 1500);

        } catch (error) {
            console.error('Export failed:', error);
            alert('An error occurred while gathering task data.');
            buttonEl.innerHTML = COPY_SVG;
            buttonEl.classList.remove('is-loading');
        }
    }

    function removeDragHandlers(column) {
        if (!column || !column.dataset.dragHandlerAttached) return;
        column.removeEventListener('dragenter', handleDragEnter);
        column.removeEventListener('dragover', handleDragOver);
        delete column.dataset.dragHandlerAttached;
    }

    function processCollapseLogic() {
        if (!config.collapseDoneEnabled) return;

        const column = getColumn();
        if (!column) {
            lastStateWasCollapsed = false;
            return;
        }

        const isCurrentlyCollapsed = column.classList.contains('is-collapsed');

        if (!isCurrentlyCollapsed && !lastStateWasCollapsed) {
            collapseColumn(column);
        }

        lastStateWasCollapsed = isCurrentlyCollapsed;

        if (!column.dataset.dragHandlerAttached) {
            column.addEventListener('dragenter', handleDragEnter);
            column.addEventListener('dragover', handleDragOver);
            column.dataset.dragHandlerAttached = 'true';
        }
    }

    function applyCollapseModule() {
        if (config.collapseDoneEnabled) {
            processCollapseLogic();
        } else {
            const column = getColumn();
            if (column) {
                removeDragHandlers(column);
                if (column.classList.contains('is-collapsed')) {
                    expandColumn(column);
                }
            }
            lastStateWasCollapsed = false;
        }
    }

    function startExecutionLoop() {
        if (globalTimer) return;

        globalTimer = setInterval(() => {
            processCollapseLogic();
            injectExportButtons();
        }, 1000);
    }

    function initAll() {
        renderMenu();
        applyCollapseModule();
        injectExportButtons();
        startExecutionLoop();
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', initAll, { once: true });
    } else {
        initAll();
    }
})();
