// ==UserScript==
// @name           ⚙ [Telegram Web K] Tweaks
// @namespace      github.com/koresent/userscripts
// @version        1.4.2
// @description    All-in-one tweaks for Telegram Web K: Avatar online ring, No Stories, Hide All Chats folder, Hide Bot All Messages (+ New Topic button), and Chat Exporter
// @author         Koresent
// @license        GPL-3.0
// @icon           data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI2NCIgaGVpZ2h0PSI2NCIgdmlld0JveD0iMCAwIDY0IDY0Ij48Y2lyY2xlIGN4PSIzMiIgY3k9IjMyIiByPSIzMCIgZmlsbD0iIzQ1ODU4OCIgc3Ryb2tlPSIjNTA0OTQ1IiBzdHJva2Utd2lkdGg9IjEuNSIvPjxnIHRyYW5zZm9ybT0idHJhbnNsYXRlKDIsMikgc2NhbGUoMC4xMTcpIj48cGF0aCBkPSJtMTczLjMgMjc0LjcgMzAuNCA4NC4xczMuOCA3LjkgNy45IDcuOSA2NC41LTYyLjkgNjQuNS02Mi45bDY3LjMtMTI5LjktMTY5IDc5LjF6IiBmaWxsPSIjYmRhZTkzIi8+PHBhdGggZD0ibTIxMy42IDI5Ni4zLTUuOCA2MnMtMi40IDE5IDE2LjUgMGMxOS0xOSAzNy4yLTMzLjYgMzcuMi0zMy42IiBmaWxsPSIjOTI4Mzc0Ii8+PHBhdGggZD0ibTE3My44IDI3Ny43LTYyLjUtMjAuNHMtNy41LTMtNS4xLTkuOWMuNS0xLjQgMS41LTIuNiA0LjUtNC43QzEyNC42IDIzMy4xIDM2NyAxNDYgMzY3IDE0NnM2LjgtMi4zIDEwLjktLjhjMiAuNiAzLjYgMi4zIDQgNC40LjQgMS44LjYgMy43LjUgNS41IDAgMS42LS4yIDMuMS0uNCA1LjQtMS41IDIzLjgtNDUuNyAyMDEuNi00NS43IDIwMS42cy0yLjYgMTAuNC0xMi4xIDEwLjhjLTQuNy4yLTkuMy0xLjYtMTIuNi00LjktMTguNi0xNi04Mi44LTU5LjItOTctNjguNi0uNi0uNC0xLjEtMS4xLTEuMi0xLjktLjItMSAuOS0yLjIuOS0yLjJzMTExLjgtOTkuNCAxMTQuOC0xMDkuOGMuMi0uOC0uNi0xLjItMS44LS45LTcuNCAyLjctMTM2LjIgODQuMS0xNTAuNCA5My0uOS4yLTIgLjMtMy4xLjEiIGZpbGw9IiNlYmRiYjIiLz48L2c+PGNpcmNsZSBjeD0iNTEiIGN5PSI1MSIgcj0iOS41IiBmaWxsPSIjMjgyODI4IiBzdHJva2U9IiM1MDQ5NDUiIHN0cm9rZS13aWR0aD0iMS41Ii8+PGNpcmNsZSBjeD0iNTEiIGN5PSI1MSIgcj0iNC41IiBmaWxsPSJub25lIiBzdHJva2U9IiNmYWJkMmYiIHN0cm9rZS13aWR0aD0iMiIvPjxjaXJjbGUgY3g9IjUxIiBjeT0iNTEiIHI9IjEuNiIgZmlsbD0iI2ZlODAxOSIvPjwvc3ZnPg==
// @homepageURL    https://github.com/koresent/userscripts
// @supportURL     https://github.com/koresent/userscripts/issues
// @updateURL      https://raw.githubusercontent.com/koresent/userscripts/refs/heads/main/telegram/tweaks.user.js
// @downloadURL    https://raw.githubusercontent.com/koresent/userscripts/refs/heads/main/telegram/tweaks.user.js
//
// @match          https://web.telegram.org/k/*
//
// @run-at         document-start
//
// @grant          GM_getValue
// @grant          GM_setValue
// @grant          GM_registerMenuCommand
// @grant          GM_unregisterMenuCommand
// @grant          unsafeWindow
// ==/UserScript==

(function () {
  'use strict';

  const win = typeof unsafeWindow !== 'undefined' ? unsafeWindow : window;

  const config = {
    avatarRing: GM_getValue('avatarRing', true),
    noStories: GM_getValue('noStories', true),
    hideAllChats: GM_getValue('hideAllChats', true),
    hideBotAllMessages: GM_getValue('hideBotAllMessages', true),
    chatExport: GM_getValue('chatExport', true)
  };

  let menuIds = [];

  function updateConfig(key, value) {
    config[key] = value;
    GM_setValue(key, value);
    renderMenu();
    if (key === 'avatarRing') {
      value ? AvatarRingModule.enable() : AvatarRingModule.disable();
    } else if (key === 'noStories') {
      value ? NoStoriesModule.enable() : NoStoriesModule.disable();
    } else if (key === 'hideAllChats') {
      value ? HideAllChatsModule.enable() : HideAllChatsModule.disable();
    } else if (key === 'hideBotAllMessages') {
      value ? HideBotAllMessagesModule.enable() : HideBotAllMessagesModule.disable();
    } else if (key === 'chatExport') {
      value ? ChatExportModule.enable() : ChatExportModule.disable();
    }
  }

  function renderMenu() {
    if (window.self !== window.top) return;

    if (typeof GM_unregisterMenuCommand === 'function') {
      menuIds.forEach((id) => GM_unregisterMenuCommand(id));
    }
    menuIds = [];

    if (typeof GM_registerMenuCommand !== 'function') return;

    menuIds.push(
      GM_registerMenuCommand(
        `${config.avatarRing ? '✅' : '❌'} Avatar online ring`,
        () => updateConfig('avatarRing', !config.avatarRing)
      )
    );

    menuIds.push(
      GM_registerMenuCommand(
        `${config.noStories ? '✅' : '❌'} Hide Stories`,
        () => updateConfig('noStories', !config.noStories)
      )
    );

    menuIds.push(
      GM_registerMenuCommand(
        `${config.hideAllChats ? '✅' : '❌'} Hide 'All Chats' folder`,
        () => updateConfig('hideAllChats', !config.hideAllChats)
      )
    );

    menuIds.push(
      GM_registerMenuCommand(
        `${config.hideBotAllMessages ? '✅' : '❌'} Hide 'All Messages' in bot threads`,
        () => updateConfig('hideBotAllMessages', !config.hideBotAllMessages)
      )
    );

    menuIds.push(
      GM_registerMenuCommand(
        `${config.chatExport ? '✅' : '❌'} Chat Exporter in menu`,
        () => updateConfig('chatExport', !config.chatExport)
      )
    );

    menuIds.push(
      GM_registerMenuCommand('    ↳ Export Chat (Minified)', () =>
        ChatExportModule.exportChat('min')
      )
    );

    menuIds.push(
      GM_registerMenuCommand('    ↳ Export Chat (JSON)', () =>
        ChatExportModule.exportChat('json')
      )
    );
  }

  /* -------------------------------------------------------------------------- */
  /* MODULE: Avatar Online Ring                                                 */
  /* -------------------------------------------------------------------------- */
  const AvatarRingModule = (function () {
    const STYLE_ID = 'tweb-avatar-ring-style';

    const CSS_STYLES = `
      :root {
        --avatar-ring-color: var(--avatar-online-color, #0ac630);
        --avatar-ring-width: 2.5px;
        --avatar-ring-gap: 2px;
        --avatar-ring-active-color: #ffffff;
        --avatar-ring-duration-in: 0.3s;
        --avatar-ring-duration-out: 0.28s;
        --avatar-ring-ease: cubic-bezier(0.4, 0, 0.2, 1);
      }

      @media (prefers-reduced-motion: reduce) {
        :root {
          --avatar-ring-duration-in: 0s;
          --avatar-ring-duration-out: 0s;
        }
      }

      /* Hide native online dot */
      .avatar.is-online::after,
      .dialog-avatar.is-online::after {
        display: none !important;
        content: none !important;
      }

      /* Base ring state kept transparent and tucked inward */
      .avatar:not(.is-forum),
      .dialog-avatar:not(.is-forum) {
        --_ring-width: var(--avatar-ring-width);
        --_ring-gap: var(--avatar-ring-gap);
        --_ring-color: var(--avatar-ring-color);
        outline: var(--_ring-width) solid transparent !important;
        outline-offset: calc(var(--_ring-gap) - 2px) !important;
        border-radius: 50% !important;
        transition:
          outline-color var(--avatar-ring-duration-out) var(--avatar-ring-ease),
          outline-offset var(--avatar-ring-duration-out) var(--avatar-ring-ease);
      }

      /* Online ring indicator */
      .avatar:not(.is-forum).is-online,
      .dialog-avatar:not(.is-forum).is-online {
        outline-color: var(--_ring-color) !important;
        outline-offset: var(--_ring-gap) !important;
        transition:
          outline-color var(--avatar-ring-duration-in) var(--avatar-ring-ease),
          outline-offset var(--avatar-ring-duration-in) var(--avatar-ring-ease);
      }

      /* Active chat item */
      .chatlist-chat.active .avatar:not(.is-forum),
      .chatlist-chat.active .dialog-avatar:not(.is-forum) {
        --_ring-color: var(--avatar-ring-active-color);
      }

      /* Chat bubble avatars */
      .bubbles-group-avatar:not(.is-forum),
      .bubbles-group-avatar-container .avatar:not(.is-forum) {
        --_ring-width: 2px;
        --_ring-gap: 1.5px;
      }

      /* Preserve Telegram native sticky bottom transition */
      body.animation-level-2 .bubbles-group-avatar:not(.is-forum) {
        transition:
          bottom var(--transition-standard-out),
          outline-color var(--avatar-ring-duration-out) var(--avatar-ring-ease),
          outline-offset var(--avatar-ring-duration-out) var(--avatar-ring-ease);
      }

      body.animation-level-2 .bubbles-group-avatar:not(.is-forum).is-online {
        transition:
          bottom var(--transition-standard-out),
          outline-color var(--avatar-ring-duration-in) var(--avatar-ring-ease),
          outline-offset var(--avatar-ring-duration-in) var(--avatar-ring-ease);
      }

      /* Group member list avatars */
      .chatlist-chat-abitbigger .avatar:not(.is-forum),
      .chatlist-chat-abitbigger .dialog-avatar:not(.is-forum) {
        --_ring-width: var(--avatar-ring-width);
        --_ring-gap: var(--avatar-ring-gap);
      }

      /* Chat header avatar */
      .chat-topbar .avatar:not(.is-forum),
      .person-avatar:not(.is-forum) {
        --_ring-width: 2.5px;
        --_ring-gap: 2px;
      }

      /* Offset when stories ring is active */
      .avatar.has-stories:not(.is-forum),
      .dialog-avatar.has-stories:not(.is-forum) {
        --_ring-gap: calc(var(--avatar-ring-gap) + 3px);
      }
    `;

    let scanRafId = null;
    let scanTimeoutId = null;
    let scanIntervalId = null;
    let observer = null;
    let hooked = false;
    let isRunning = false;

    function injectStyles() {
      if (document.getElementById(STYLE_ID)) return;
      const style = document.createElement('style');
      style.id = STYLE_ID;
      style.textContent = CSS_STYLES;
      (document.head || document.documentElement).appendChild(style);
    }

    function removeStyles() {
      const style = document.getElementById(STYLE_ID);
      if (style) style.remove();
    }

    function getApiUser(numId) {
      try {
        if (win.apiManagerProxy?.getUser) {
          return win.apiManagerProxy.getUser(numId);
        }
      } catch (e) {}

      try {
        const users = win.rootScope?.managers?.appUsersManager?.users;
        if (users && users[numId]) return users[numId];
      } catch (e) {}

      return null;
    }

    function isUserOnline(userId) {
      if (!userId) return false;
      const numId = Number(userId);
      if (!numId || numId <= 0) return false;

      const user = getApiUser(numId);
      if (
        user &&
        !user.pFlags?.bot &&
        !user.pFlags?.deleted &&
        !user.pFlags?.support
      ) {
        if (user.status?._ === 'userStatusOnline') {
          const now = (Date.now() / 1000) | 0;
          if (!user.status.expires || user.status.expires >= now) {
            return true;
          }
        }
      }
      return false;
    }

    function checkAvatarOnline(avatar) {
      const peerId = avatar.dataset.peerId;
      if (!peerId) return false;
      const numId = Number(peerId);
      if (!numId || numId <= 0) return false;

      const user = getApiUser(numId);
      if (user) {
        return isUserOnline(numId);
      }

      const row = avatar.closest(
        '.chatlist-chat, .selector-user, .chatlist-chat-abitbigger'
      );
      if (row) {
        const subtitle = row.querySelector('.dialog-subtitle, .row-subtitle');
        if (subtitle) {
          const text = subtitle.textContent.trim().toLowerCase();
          return (
            text === 'online' ||
            text === 'в сети' ||
            text === 'en ligne' ||
            text === 'en línea' ||
            text === 'conectado'
          );
        }
      }

      if (!avatar.dataset.twebRingManaged && avatar.classList.contains('is-online')) {
        return true;
      }

      return false;
    }

    function updateAvatar(avatar) {
      const peerId = avatar.dataset.peerId;
      if (!peerId || Number(peerId) <= 0) return;

      const isChatlistAvatar = !!avatar.closest(
        '.chatlist-chat-bigger, #chatlist-container'
      );

      if (isChatlistAvatar) {
        if (!avatar.dataset.twebRingManaged && avatar.classList.contains('is-online')) {
          return;
        }
        if (isUserOnline(peerId)) {
          if (!avatar.classList.contains('is-online')) {
            avatar.classList.add('is-online');
            avatar.dataset.twebRingManaged = '1';
          }
        } else if (avatar.dataset.twebRingManaged === '1') {
          avatar.classList.remove('is-online');
          delete avatar.dataset.twebRingManaged;
        }
        return;
      }

      const online = checkAvatarOnline(avatar);
      if (online) {
        if (!avatar.classList.contains('is-online')) {
          avatar.classList.add('is-online');
          avatar.dataset.twebRingManaged = '1';
        }
      } else if (avatar.classList.contains('is-online')) {
        avatar.classList.remove('is-online');
        delete avatar.dataset.twebRingManaged;
      }
    }

    function updatePeerAvatars(peerId) {
      if (!isRunning || !peerId) return;
      const avatars = document.querySelectorAll(
        `.avatar[data-peer-id="${peerId}"], .dialog-avatar[data-peer-id="${peerId}"]`
      );
      avatars.forEach(updateAvatar);
    }

    function getObservedRoot() {
      return (
        document.querySelector('.chatlist-parts') ||
        document.getElementById('chatlist-container') ||
        document.querySelector('.chatlist') ||
        document.getElementById('main-columns') ||
        document.body
      );
    }

    function scheduleScan() {
      if (!isRunning || scanTimeoutId) return;
      scanTimeoutId = setTimeout(() => {
        scanTimeoutId = null;
        if (!isRunning) return;
        scanRafId = requestAnimationFrame(() => {
          scanRafId = null;
          if (!isRunning) return;
          const root = getObservedRoot();
          const avatars = (root || document).querySelectorAll(
            '.avatar[data-peer-id]:not([data-peer-id^="-"]), .dialog-avatar[data-peer-id]:not([data-peer-id^="-"])'
          );
          avatars.forEach(updateAvatar);
        });
      }, 120);
    }

    function hookTweb() {
      if (hooked) return;
      if (win.rootScope) {
        win.rootScope.addEventListener('user_update', (userId) => {
          updatePeerAvatars(userId);
        });
        hooked = true;
      } else {
        setTimeout(hookTweb, 300);
      }
    }

    function startObserver() {
      if (observer) observer.disconnect();

      observer = new MutationObserver((mutations) => {
        if (!isRunning) return;
        let shouldScan = false;
        for (let i = 0; i < mutations.length; i++) {
          const mutation = mutations[i];
          if (mutation.type === 'childList') {
            if (mutation.addedNodes.length > 0) {
              shouldScan = true;
            }
          } else if (
            mutation.type === 'attributes' &&
            mutation.attributeName === 'class'
          ) {
            const target = mutation.target;
            if (target.dataset?.twebRingManaged === '1') {
              continue;
            }
            if (target.classList?.contains('dialog-avatar')) {
              continue;
            }
            if (target.classList?.contains('avatar')) {
              updateAvatar(target);
            } else if (target.classList?.contains('chatlist-chat')) {
              const av = target.querySelector('.avatar[data-peer-id], .dialog-avatar[data-peer-id]');
              if (av) {
                updateAvatar(av);
              } else {
                shouldScan = true;
              }
            }
          }
        }
        if (shouldScan) {
          scheduleScan();
        }
      });

      const root = getObservedRoot();
      if (root) {
        observer.observe(root, {
          childList: true,
          subtree: true,
          attributes: true,
          attributeFilter: ['class', 'data-peer-id']
        });
        scheduleScan();
      } else {
        setTimeout(startObserver, 200);
      }
    }

    function enable() {
      if (isRunning) return;
      isRunning = true;
      injectStyles();
      hookTweb();
      startObserver();
      if (!scanIntervalId) {
        scanIntervalId = setInterval(scheduleScan, 30000);
      }
      scheduleScan();
    }

    function disable() {
      if (!isRunning) return;
      isRunning = false;
      removeStyles();

      if (observer) {
        observer.disconnect();
        observer = null;
      }
      if (scanIntervalId) {
        clearInterval(scanIntervalId);
        scanIntervalId = null;
      }
      if (scanTimeoutId) {
        clearTimeout(scanTimeoutId);
        scanTimeoutId = null;
      }
      if (scanRafId) {
        cancelAnimationFrame(scanRafId);
        scanRafId = null;
      }

      document
        .querySelectorAll('[data-tweb-ring-managed="1"]')
        .forEach((avatar) => {
          avatar.classList.remove('is-online');
          delete avatar.dataset.twebRingManaged;
        });
    }

    return {
      enable,
      disable
    };
  })();

  /* -------------------------------------------------------------------------- */
  /* MODULE: No Stories                                                         */
  /* -------------------------------------------------------------------------- */
  const NoStoriesModule = (function () {
    const STYLE_ID = 'tweb-no-stories-style';
    const STORY_TEXT_REGEX = /stories|истори/i;
    const STORY_ICON_CODE = '\uea3b';

    const CSS_STYLES = `
      /* --- Stories Header Tray in Sidebar --- */
      .stories-list,
      #column-left .stories-list,
      #chats-archived-container .stories-list,
      #column-left.is-collapsed .item-main .stories-list {
        display: none !important;
        height: 0 !important;
        max-height: 0 !important;
        min-height: 0 !important;
        margin: 0 !important;
        padding: 0 !important;
        opacity: 0 !important;
        visibility: hidden !important;
        pointer-events: none !important;
        overflow: hidden !important;
      }

      /* Prevent downward translation when pulling at the top of the chat list */
      #column-left .connection-status-bottom,
      #chats-archived-container .sidebar-content {
        --stories-scrolled: 92px !important;
        transform: none !important;
      }

      /* --- Avatars: Stories Rings & Canvas Overlays --- */
      canvas.avatar-stories-svg,
      .avatar-stories-svg,
      .avatar-stories-simple,
      .avatar.has-stories canvas,
      .dialog-avatar.has-stories canvas,
      [class*="_hasStories_"] canvas,
      [class*="_hasStories_"] .avatar-stories-simple {
        display: none !important;
        visibility: hidden !important;
        pointer-events: none !important;
      }

      /* Keep avatars interactive for profile/chat opening */
      .avatar.has-stories,
      .dialog-avatar.has-stories,
      [class*="_hasStories_"] {
        pointer-events: auto !important;
      }

      /* --- Profile: Stories Previews & Fake Stacked Avatars --- */
      .profile-story-previews-container,
      .profile-story-previews,
      .profile-story-preview,
      .profile-avatars-container.has-stories .profile-avatars-avatar-fake {
        display: none !important;
        visibility: hidden !important;
        pointer-events: none !important;
      }

      .has-stories .profile-avatars-avatar-first {
        transform: none !important;
      }

      /* --- Shared Media: Stories Tabs & Album Grids --- */
      .search-super-container-stories,
      .search-super-content-stories,
      .search-super-content-stories-albums {
        display: none !important;
        visibility: hidden !important;
        pointer-events: none !important;
      }

      /* --- My Stories & Archived Stories Containers --- */
      .my-stories-container,
      .archive-stories-container {
        display: none !important;
        visibility: hidden !important;
        pointer-events: none !important;
      }

      /* --- Fullscreen Stories Viewer & Modal Overlays --- */
      #stories-viewer,
      [class*="_ViewerStory_"],
      [class*="_Viewer_"] .stories-input {
        display: none !important;
        visibility: hidden !important;
        pointer-events: none !important;
      }

      /* --- Chat Bubbles: Mentions, Replies & Expired Stories --- */
      .bubble-story-mention-wrapper,
      .dialog-subtitle-ico-storyreply,
      .expired-story-icon,
      .topbar-search-left-stories,
      .video-recording-stage--over-stories,
      .statistics-post-story,
      clipPath#story-item-clip {
        display: none !important;
      }
    `;

    let observer = null;
    let viewerObserver = null;
    let isRunning = false;

    function injectStyles() {
      if (document.getElementById(STYLE_ID)) return;
      const style = document.createElement('style');
      style.id = STYLE_ID;
      style.textContent = CSS_STYLES;
      (document.head || document.documentElement).appendChild(style);
    }

    function removeStyles() {
      const style = document.getElementById(STYLE_ID);
      if (style) style.remove();
    }

    function purgeMenuItems(root = document) {
      const items = root.querySelectorAll('.btn-menu-item');
      for (const item of items) {
        const icon = item.querySelector('.btn-menu-item-icon');
        const text = item.textContent || '';
        if (
          icon?.textContent?.includes(STORY_ICON_CODE) ||
          STORY_TEXT_REGEX.test(text)
        ) {
          item.remove();
        }
      }
    }

    function purgeSharedMediaTabs(root = document) {
      const tabs = root.querySelectorAll(
        '.search-super-tabs-scrollable .menu-horizontal-div-item'
      );
      for (const tab of tabs) {
        if (STORY_TEXT_REGEX.test(tab.textContent || '')) {
          tab.remove();
        }
      }
    }

    function stripStoryClasses(root = document) {
      const elements = root.querySelectorAll(
        ".has-stories, [class*='_hasStories_']"
      );
      for (const el of elements) {
        el.classList.remove('has-stories');
      }
    }

    function setupViewerGuard() {
      const viewer = document.getElementById('stories-viewer');
      if (!viewer) return;

      if (viewerObserver) viewerObserver.disconnect();
      viewerObserver = new MutationObserver(() => {
        if (viewer.childNodes.length > 0) {
          viewer.querySelectorAll('video, audio').forEach((media) => {
            media.pause();
            media.src = '';
          });
          viewer.replaceChildren();
        }
      });
      viewerObserver.observe(viewer, { childList: true });
    }

    function observeDOM() {
      if (observer) observer.disconnect();
      observer = new MutationObserver((mutations) => {
        if (!isRunning) return;
        for (const mutation of mutations) {
          for (const node of mutation.addedNodes) {
            if (node.nodeType !== 1) continue;

            if (
              node.classList?.contains('btn-menu') ||
              node.querySelector?.('.btn-menu-item')
            ) {
              purgeMenuItems(node);
            }

            if (
              node.classList?.contains('search-super-tabs-scrollable') ||
              node.querySelector?.('.search-super-tabs-scrollable')
            ) {
              purgeSharedMediaTabs(node);
            }

            if (
              node.classList?.contains('has-stories') ||
              node.querySelector?.('.has-stories')
            ) {
              stripStoryClasses(node);
            }

            if (node.id === 'stories-viewer') {
              setupViewerGuard();
            }
          }
        }
      });

      observer.observe(document.body || document.documentElement, {
        childList: true,
        subtree: true
      });
    }

    function isStoryTrigger(el) {
      if (!el || typeof el.closest !== 'function') return null;
      if (el.closest('a[href], input, textarea, select')) return null;

      const mention = el.closest('.bubble-story-mention-wrapper');
      if (mention) return mention;

      if (el.closest('.bubbles-scrollable')) return null;

      const storyComponent = el.closest(
        ".stories-list, .avatar-stories-svg, .avatar-stories-simple, .profile-story-preview, [class*='_ViewerStory_']"
      );
      if (storyComponent) return storyComponent;

      const labeled = el.closest('[aria-label]');
      if (labeled && !labeled.closest('.bubbles-scrollable')) {
        const label = labeled.getAttribute('aria-label') || '';
        const isHistory = /histor|истор.*(сообщ|чат|поиск|звон)|очистить/i.test(
          label
        );
        if (!isHistory) {
          if (
            /\bstor(y|ies)\b/i.test(label) ||
            /(?:^|[^а-яёa-z])истори[ияю](?:$|[^а-яёa-z])/i.test(label)
          ) {
            return labeled;
          }
        }
      }

      return null;
    }

    function onClickCapture(e) {
      if (!isRunning) return;
      const trigger = isStoryTrigger(e.target);
      if (trigger) {
        e.stopPropagation();
        e.preventDefault();
      }
    }

    function enable() {
      if (isRunning) return;
      isRunning = true;
      injectStyles();
      setupViewerGuard();
      observeDOM();
      purgeMenuItems();
      purgeSharedMediaTabs();
      stripStoryClasses();
      document.addEventListener('click', onClickCapture, true);
    }

    function disable() {
      if (!isRunning) return;
      isRunning = false;
      removeStyles();
      if (observer) {
        observer.disconnect();
        observer = null;
      }
      if (viewerObserver) {
        viewerObserver.disconnect();
        viewerObserver = null;
      }
      document.removeEventListener('click', onClickCapture, true);
    }

    return {
      enable,
      disable
    };
  })();

  /* -------------------------------------------------------------------------- */
  /* MODULE: Hide 'All Chats' Folder                                            */
  /* -------------------------------------------------------------------------- */
  const HideAllChatsModule = (function () {
    const STYLE_ID = 'tweb-hide-all-chats-style';

    const CSS_STYLES = `
      /* Only hide 'All Chats' if there are other custom folders present */
      .folders-sidebar__scrollable:has(.folders-sidebar__folder-item:not([data-filter-id="0"])) .folders-sidebar__folder-item[data-filter-id="0"],
      .menu-horizontal-div-items:has(.menu-horizontal-div-item:not([data-filter-id="0"])) .menu-horizontal-div-item[data-filter-id="0"] {
        display: none !important;
      }
    `;

    let observer = null;
    let isRunning = false;
    let isSwitching = false;
    let retryTimer = null;

    function injectStyles() {
      if (document.getElementById(STYLE_ID)) return;
      const style = document.createElement('style');
      style.id = STYLE_ID;
      style.textContent = CSS_STYLES;
      (document.head || document.documentElement).appendChild(style);
    }

    function removeStyles() {
      const style = document.getElementById(STYLE_ID);
      if (style) style.remove();
    }

    function ensureVisibleFolderActive() {
      if (!isRunning || isSwitching) return;
      const selectedAllChats = document.querySelector(
        '.folders-sidebar__folder-item--selected[data-filter-id="0"], .menu-horizontal-div-item.active[data-filter-id="0"]'
      );
      if (!selectedAllChats) return;

      const targetFolder = document.querySelector(
        '.folders-sidebar__folder-item[data-filter-id]:not([data-filter-id="0"]), .menu-horizontal-div-item[data-filter-id]:not([data-filter-id="0"])'
      );
      if (!targetFolder) return;

      isSwitching = true;
      targetFolder.click();
      setTimeout(() => {
        isSwitching = false;
      }, 500);
    }

    function observeFolders() {
      if (observer) {
        observer.disconnect();
        observer = null;
      }
      if (retryTimer) {
        clearTimeout(retryTimer);
        retryTimer = null;
      }

      // ONLY observe the folders container, never body or main-columns
      const container =
        document.querySelector('.folders-sidebar__scrollable') ||
        document.querySelector('.menu-horizontal-div-items') ||
        document.getElementById('folders-sidebar');

      if (!container) {
        if (isRunning) {
          retryTimer = setTimeout(observeFolders, 1000);
        }
        return;
      }

      observer = new MutationObserver(() => {
        if (!isRunning || isSwitching) return;
        ensureVisibleFolderActive();
      });

      observer.observe(container, {
        childList: true,
        attributes: true,
        attributeFilter: ['class']
      });

      ensureVisibleFolderActive();
    }

    function enable() {
      if (isRunning) return;
      isRunning = true;
      isSwitching = false;
      injectStyles();
      if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', observeFolders, { once: true });
      } else {
        observeFolders();
      }
    }

    function disable() {
      if (!isRunning) return;
      isRunning = false;
      isSwitching = false;
      removeStyles();
      if (observer) {
        observer.disconnect();
        observer = null;
      }
      if (retryTimer) {
        clearTimeout(retryTimer);
        retryTimer = null;
      }
    }

    return {
      enable,
      disable
    };
  })();

  /* -------------------------------------------------------------------------- */
  /* MODULE: Hide 'All Messages' in Threaded Bots                               */
  /* -------------------------------------------------------------------------- */
  const HideBotAllMessagesModule = (function () {
    const STYLE_ID = 'tweb-hide-bot-all-messages-style';
    const MARK_ATTR = 'data-tweb-bot-forum-no-all';
    const NEW_TOPIC_ATTR = 'data-tweb-new-topic-mode';
    const NEW_TOPIC_BTN_CLASS = 'tweb-new-topic-btn';
    const BOT_ALL_SELECTOR = '[data-is-all-chats="true"][data-peer-id]:not([data-peer-id^="-"])';

    // Virtualized topic rows use absolute positioning at 64px intervals, so hiding row 0
    // alone leaves a blank slot unless the list container shifts up by the same height.
    const CSS_STYLES = `
      .topics-container ul.virtual-chatlist:has(> ${BOT_ALL_SELECTOR}):has(> a[data-thread-id]),
      .topics-container ul.virtual-chatlist[${MARK_ATTR}="1"] {
        margin-top: -64px !important;
      }

      .topics-container ul.virtual-chatlist:has(> a[data-thread-id]) > ${BOT_ALL_SELECTOR} {
        display: none !important;
      }

      .topics-container ul.virtual-chatlist > a[data-tweb-ghost-topic="1"] {
        display: none !important;
      }

      .${NEW_TOPIC_BTN_CLASS} {
        display: inline-flex;
        align-items: center;
        justify-content: center;
      }

      .${NEW_TOPIC_BTN_CLASS}.is-active {
        color: var(--primary-color, #3390ec) !important;
      }

      .chat[${NEW_TOPIC_ATTR}="1"] {
        position: relative;
      }

      .chat[${NEW_TOPIC_ATTR}="1"] .bubbles > * {
        opacity: 0 !important;
        visibility: hidden !important;
        pointer-events: none !important;
      }

      .chat[${NEW_TOPIC_ATTR}="1"] .pinned-container {
        display: none !important;
      }

      .chat[${NEW_TOPIC_ATTR}="1"]::after {
        content: "Start a new topic";
        position: absolute;
        inset: 0;
        margin: auto;
        width: fit-content;
        height: fit-content;
        background: var(--message-highlighting-color, rgba(0, 0, 0, 0.32));
        color: #ffffff;
        padding: 8px 16px;
        border-radius: 18px;
        font-size: 14px;
        font-weight: 500;
        pointer-events: none;
        white-space: nowrap;
        z-index: 2;
      }
    `;

    let observer = null;
    let isRunning = false;
    let isSwitching = false;
    let switchTimer = null;
    let retryTimer = null;
    let newTopicPeerId = null;
    const knownGhostThreadIds = new Set();
    const knownGhostKeys = new Set();

    function injectStyles() {
      if (document.getElementById(STYLE_ID)) return;
      const style = document.createElement('style');
      style.id = STYLE_ID;
      style.textContent = CSS_STYLES;
      (document.head || document.documentElement).appendChild(style);
    }

    function removeStyles() {
      const style = document.getElementById(STYLE_ID);
      if (style) style.remove();
    }

    function getBotForumUser(peerId) {
      const numId = Number(peerId);
      if (!numId || numId <= 0) return null;
      try {
        const user = win.apiManagerProxy?.getUser?.(numId);
        if (user?.pFlags?.bot && user.pFlags.bot_forum_view) {
          return user;
        }
      } catch (e) {}
      return null;
    }

    function isBotForumPeer(peerId) {
      const numId = Number(peerId);
      if (!numId || numId <= 0) return false;
      try {
        const user = win.apiManagerProxy?.getUser?.(numId);
        if (user) {
          return !!(user.pFlags?.bot && user.pFlags?.bot_forum_view);
        }
      } catch (e) {}
      return true;
    }

    function clearNewTopicMode() {
      newTopicPeerId = null;
      if (switchTimer) {
        clearTimeout(switchTimer);
        switchTimer = null;
      }
      isSwitching = false;
      document
        .querySelectorAll(`[${NEW_TOPIC_ATTR}]`)
        .forEach((el) => el.removeAttribute(NEW_TOPIC_ATTR));
      document
        .querySelectorAll(`.${NEW_TOPIC_BTN_CLASS}.is-active`)
        .forEach((btn) => btn.classList.remove('is-active'));
    }

    function syncNewTopicMode() {
      const activeChat = document.querySelector('.chat.active');
      const imChat = win.appImManager?.chat;
      const currentPeerId = Number(imChat?.peerId || 0);
      const currentThreadId = imChat?.threadId || 0;

      // While switching from an active topic to All Messages, threadId clears asynchronously.
      if (newTopicPeerId && currentPeerId === newTopicPeerId && isSwitching) {
        if (activeChat && activeChat.getAttribute(NEW_TOPIC_ATTR) !== '1') {
          activeChat.setAttribute(NEW_TOPIC_ATTR, '1');
        }
        document.querySelectorAll(`.${NEW_TOPIC_BTN_CLASS}`).forEach((btn) => {
          btn.classList.toggle('is-active', Number(btn.dataset.peerId || 0) === newTopicPeerId);
        });
        return;
      }

      if (newTopicPeerId && (currentPeerId !== newTopicPeerId || currentThreadId)) {
        clearNewTopicMode();
        return;
      }

      const shouldShowEmpty = !!(newTopicPeerId && currentPeerId === newTopicPeerId && !currentThreadId);
      if (shouldShowEmpty && activeChat) {
        if (activeChat.getAttribute(NEW_TOPIC_ATTR) !== '1') {
          activeChat.setAttribute(NEW_TOPIC_ATTR, '1');
        }
      } else {
        document
          .querySelectorAll(`[${NEW_TOPIC_ATTR}]`)
          .forEach((el) => el.removeAttribute(NEW_TOPIC_ATTR));
      }

      document.querySelectorAll(`.${NEW_TOPIC_BTN_CLASS}`).forEach((btn) => {
        const btnPeerId = Number(btn.dataset.peerId || 0);
        btn.classList.toggle('is-active', shouldShowEmpty && btnPeerId === newTopicPeerId);
      });
    }

    function openNewTopic(peerId, btn) {
      const numId = Number(peerId);
      if (!numId) return;

      const topicsContainer = btn?.closest?.('.topics-container') || document.querySelector('.topics-container');
      const allItem = topicsContainer?.querySelector(`ul.virtual-chatlist > ${BOT_ALL_SELECTOR}`);

      newTopicPeerId = numId;
      isSwitching = true;
      if (switchTimer) {
        clearTimeout(switchTimer);
      }

      let navigated = false;
      if (typeof win.appImManager?.setInnerPeer === 'function') {
        try {
          win.appImManager.setInnerPeer({ peerId: numId });
          navigated = true;
        } catch (e) {}
      }
      if (!navigated && allItem) {
        allItem.click();
      }

      syncNewTopicMode();
      switchTimer = setTimeout(() => {
        switchTimer = null;
        isSwitching = false;
        syncNewTopicMode();
      }, 800);

      const input = document.querySelector('.chat.active .input-message-input');
      if (input && typeof input.focus === 'function') {
        setTimeout(() => input.focus(), 120);
      }
    }

    function createNewTopicButton(peerId) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `btn-icon rp ${NEW_TOPIC_BTN_CLASS}`;
      btn.setAttribute('aria-label', 'New topic');
      btn.setAttribute('title', 'New topic');
      btn.dataset.peerId = String(peerId);
      btn.innerHTML =
        '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line></svg>';
      btn.addEventListener('click', (e) => {
        e.preventDefault();
        e.stopPropagation();
        openNewTopic(btn.dataset.peerId, btn);
      });
      return btn;
    }

    function syncNewTopicButton(topicsContainer, peerId) {
      const header = topicsContainer.querySelector('.sidebar-header');
      if (!header) return;
      const existing = header.querySelector(`.${NEW_TOPIC_BTN_CLASS}`);
      const user = getBotForumUser(peerId);
      const canCreate = !!(user && user.pFlags?.bot_forum_can_manage_topics);

      if (!canCreate) {
        if (existing) existing.remove();
        return;
      }

      if (existing) {
        existing.dataset.peerId = String(peerId);
        return;
      }

      const btn = createNewTopicButton(peerId);
      const searchBtn = header.querySelector('button[aria-label="Search"]');
      if (searchBtn) {
        header.insertBefore(btn, searchBtn);
      } else {
        header.appendChild(btn);
      }
    }

    function onDocumentClickCapture(e) {
      if (!isRunning || !newTopicPeerId) return;
      const target = e.target;
      if (!target || typeof target.closest !== 'function') return;

      const topicLink = target.closest('.topics-container ul.virtual-chatlist > a[data-thread-id]');
      if (topicLink) {
        clearNewTopicMode();
        return;
      }

      const sendBtn = target.closest('.chat.active .btn-send');
      if (sendBtn && document.querySelector(`.chat.active[${NEW_TOPIC_ATTR}="1"]`)) {
        setTimeout(clearNewTopicMode, 150);
      }
    }

    function onKeyDownCapture(e) {
      if (!isRunning || !newTopicPeerId) return;
      if (e.key !== 'Enter' || e.shiftKey || e.isComposing) return;
      const target = e.target;
      if (!target || typeof target.closest !== 'function') return;
      if (target.closest(`.chat.active[${NEW_TOPIC_ATTR}="1"] .input-message-input`)) {
        setTimeout(clearNewTopicMode, 150);
      }
    }

    const CREATED_GHOST_RE = /was created|was cre\.\.\.|был[ао]? создан/i;
    const GHOST_ATTR = 'data-tweb-ghost-topic';
    const GHOST_SHIFT_ATTR = 'data-tweb-ghost-shift';

    function getTopicRowTitle(row) {
      return (row.querySelector('.peer-title-inner, .peer-title, .user-title')?.textContent || '').trim();
    }

    function getTopicRowSubtitle(row) {
      return (row.querySelector('.dialog-subtitle')?.textContent || '').trim();
    }

    function dedupeGhostTopics(ul, peerId) {
      const rows = Array.from(ul.querySelectorAll(':scope > a[data-thread-id]'));
      if (rows.length === 0) return;

      // Sort by Telegram's virtualized vertical slot without mutating style.top.
      rows.sort((a, b) => (parseFloat(a.style.top) || 0) - (parseFloat(b.style.top) || 0));

      const byThreadId = new Map();
      const realTitles = new Set();
      const meta = rows.map((row) => {
        const threadId = row.dataset.threadId || '';
        const title = getTopicRowTitle(row);
        const subtitle = getTopicRowSubtitle(row);
        const isCreated = CREATED_GHOST_RE.test(subtitle);
        if (threadId) {
          if (!byThreadId.has(threadId)) byThreadId.set(threadId, []);
          byThreadId.get(threadId).push({ row, isCreated });
        }
        if (title && !isCreated) {
          realTitles.add(title);
        }
        return { row, threadId, title, isCreated, key: `${peerId}:${title}` };
      });

      const ghostSet = new Set();

      // Hide duplicate rows sharing the same threadId, preferring to drop the "was created" placeholder.
      for (const group of byThreadId.values()) {
        if (group.length < 2) continue;
        const keep =
          group.find((g) => !g.isCreated) ||
          group.find((g) => g.row.classList.contains('active')) ||
          group[group.length - 1];
        for (const g of group) {
          if (g !== keep) {
            ghostSet.add(g.row);
            if (g.isCreated && g.row.dataset.threadId) {
              knownGhostThreadIds.add(`${peerId}:${g.row.dataset.threadId}`);
            }
          }
        }
      }

      // Hide optimistic "was created" ghost rows whose title already matches a real topic row,
      // and remember them so they stay hidden if the real topic is later deleted.
      for (const item of meta) {
        if (ghostSet.has(item.row)) continue;
        if (item.isCreated && item.title && realTitles.has(item.title)) {
          ghostSet.add(item.row);
          if (item.threadId) knownGhostThreadIds.add(`${peerId}:${item.threadId}`);
          knownGhostKeys.add(item.key);
        } else if (
          item.isCreated &&
          ((item.threadId && knownGhostThreadIds.has(`${peerId}:${item.threadId}`)) ||
            knownGhostKeys.has(item.key))
        ) {
          ghostSet.add(item.row);
        }
      }

      let hiddenBefore = 0;
      for (const item of meta) {
        const { row } = item;
        if (ghostSet.has(row)) {
          row.setAttribute(GHOST_ATTR, '1');
          if (row.hasAttribute(GHOST_SHIFT_ATTR)) {
            row.style.transform = '';
            row.removeAttribute(GHOST_SHIFT_ATTR);
          }
          hiddenBefore++;
          continue;
        }

        row.removeAttribute(GHOST_ATTR);
        if (hiddenBefore > 0) {
          const shift = `translateY(-${hiddenBefore * 64}px)`;
          if (row.style.transform !== shift) {
            row.style.transform = shift;
          }
          row.setAttribute(GHOST_SHIFT_ATTR, String(hiddenBefore));
        } else if (row.hasAttribute(GHOST_SHIFT_ATTR)) {
          row.style.transform = '';
          row.removeAttribute(GHOST_SHIFT_ATTR);
        }
      }
    }

    function syncTopicsLists() {
      if (!isRunning) return;
      const containers = document.querySelectorAll('.topics-container');
      for (const container of containers) {
        const ul = container.querySelector('ul.virtual-chatlist');
        if (!ul) continue;

        const allItem = ul.querySelector(`:scope > ${BOT_ALL_SELECTOR}`);
        const firstTopic = ul.querySelector(':scope > a[data-thread-id]');
        const listPeerId = allItem?.dataset?.peerId || firstTopic?.dataset?.peerId || '';

        if (listPeerId) {
          syncNewTopicButton(container, listPeerId);
        }

        if (listPeerId && isBotForumPeer(listPeerId)) {
          dedupeGhostTopics(ul, listPeerId);
        }

        if (allItem && firstTopic && isBotForumPeer(allItem.dataset.peerId)) {
          if (ul.getAttribute(MARK_ATTR) !== '1') {
            ul.setAttribute(MARK_ATTR, '1');
          }
          const isNewTopicActive = newTopicPeerId === Number(allItem.dataset.peerId);
          if (!isSwitching && !isNewTopicActive && !win.appImManager?.chat?.threadId && allItem.classList.contains('active')) {
            isSwitching = true;
            firstTopic.click();
            setTimeout(() => {
              isSwitching = false;
            }, 500);
          }
        } else if (!allItem && ul.getAttribute(MARK_ATTR) === '1') {
          // Keep offset if the virtualizer simply scrolled row 0 out of the DOM.
          if (!firstTopic || !isBotForumPeer(firstTopic.dataset.peerId)) {
            ul.removeAttribute(MARK_ATTR);
          }
        } else if (ul.hasAttribute(MARK_ATTR) && (!firstTopic || !isBotForumPeer(firstTopic.dataset.peerId))) {
          ul.removeAttribute(MARK_ATTR);
        }
      }

      syncNewTopicMode();
    }

    function observeTopics() {
      if (observer) {
        observer.disconnect();
        observer = null;
      }
      if (retryTimer) {
        clearTimeout(retryTimer);
        retryTimer = null;
      }

      const container =
        document.querySelector('.topics-slider') ||
        document.getElementById('column-left');

      if (!container) {
        if (isRunning) {
          retryTimer = setTimeout(observeTopics, 1000);
        }
        return;
      }

      observer = new MutationObserver(() => {
        if (!isRunning) return;
        syncTopicsLists();
      });

      observer.observe(container, {
        childList: true,
        subtree: true,
        attributes: true,
        attributeFilter: ['class']
      });

      syncTopicsLists();
    }

    function enable() {
      if (isRunning) return;
      isRunning = true;
      isSwitching = false;
      injectStyles();
      document.addEventListener('click', onDocumentClickCapture, true);
      document.addEventListener('keydown', onKeyDownCapture, true);
      if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', observeTopics, { once: true });
      } else {
        observeTopics();
      }
    }

    function disable() {
      if (!isRunning) return;
      isRunning = false;
      isSwitching = false;
      removeStyles();
      clearNewTopicMode();
      document.removeEventListener('click', onDocumentClickCapture, true);
      document.removeEventListener('keydown', onKeyDownCapture, true);
      if (observer) {
        observer.disconnect();
        observer = null;
      }
      if (retryTimer) {
        clearTimeout(retryTimer);
        retryTimer = null;
      }
      if (switchTimer) {
        clearTimeout(switchTimer);
        switchTimer = null;
      }
      knownGhostThreadIds.clear();
      knownGhostKeys.clear();
      document
        .querySelectorAll(`[${MARK_ATTR}]`)
        .forEach((el) => el.removeAttribute(MARK_ATTR));
      document
        .querySelectorAll(`.${NEW_TOPIC_BTN_CLASS}`)
        .forEach((el) => el.remove());
      document
        .querySelectorAll(`[${GHOST_ATTR}]`)
        .forEach((el) => el.removeAttribute(GHOST_ATTR));
      document
        .querySelectorAll(`[${GHOST_SHIFT_ATTR}]`)
        .forEach((el) => {
          el.style.transform = '';
          el.removeAttribute(GHOST_SHIFT_ATTR);
        });
    }

    return {
      enable,
      disable
    };
  })();

  /* -------------------------------------------------------------------------- */
  /* MODULE: Chat Exporter (Lazy MTProto & UI)                                  */
  /* -------------------------------------------------------------------------- */
  const ChatExportModule = (function () {
    const EXPORT_CONFIG = {
      batchLimit: 100,
      requestDelayMs: 400,
      progressToastId: 'tg-export-progress-toast',
      itemJsonId: 'tg-export-item-json',
      itemMinId: 'tg-export-item-min',
      itemStopId: 'tg-export-item-stop'
    };

    let activeAbortController = null;
    let activeFormat = null;
    let activeExportCount = 0;
    let menuObserver = null;
    let isRunning = false;

    function formatMinifiedDateTime(unixSeconds) {
      const d = new Date(unixSeconds * 1000);
      const pad = (n) => String(n).padStart(2, '0');
      return `${pad(d.getMonth() + 1)}.${pad(d.getDate())} ${pad(d.getHours())}:${pad(d.getMinutes())}`;
    }

    function serializeMinified(messages) {
      const lines = [];
      for (const msg of messages) {
        const cleanText = (msg.text || '').replace(/\r?\n/g, ' ').trim();
        if (!cleanText) continue;
        const dt = formatMinifiedDateTime(msg.date_unixtime);
        lines.push(`${dt} ${msg.from}: ${cleanText}`);
      }
      return lines.join('\n');
    }

    function sleep(ms, signal) {
      return new Promise((resolve, reject) => {
        const timer = setTimeout(resolve, ms);
        if (signal) {
          signal.addEventListener('abort', () => {
            clearTimeout(timer);
            reject(new DOMException('Export aborted by user', 'AbortError'));
          });
        }
      });
    }

    function getMediaPlaceholder(media) {
      if (!media) return null;
      const type = media._;

      if (type === 'messageMediaPhoto') return '<photo>';
      if (type === 'messageMediaGeo' || type === 'messageMediaVenue')
        return '<location>';
      if (type === 'messageMediaContact') return '<contact>';
      if (type === 'messageMediaPoll') return '<poll>';
      if (type === 'messageMediaDice') return '<dice>';

      if (type === 'messageMediaDocument') {
        const doc = media.document;
        if (!doc) return '<document>';

        const attrs = doc.attributes || [];
        const isSticker = attrs.some((a) => a._ === 'documentAttributeSticker');
        if (isSticker) return '<sticker>';

        const isVoice = attrs.some(
          (a) => a._ === 'documentAttributeAudio' && a.voice
        );
        if (isVoice) return '<voice message>';

        const isRound = attrs.some(
          (a) => a._ === 'documentAttributeVideo' && a.round_message
        );
        if (isRound) return '<video message>';

        const isVideo = attrs.some((a) => a._ === 'documentAttributeVideo');
        if (isVideo) return '<video>';

        const isAudio = attrs.some((a) => a._ === 'documentAttributeAudio');
        if (isAudio) return '<audio>';

        const fileNameAttr = attrs.find(
          (a) => a._ === 'documentAttributeFilename'
        );
        return fileNameAttr
          ? `<file: ${fileNameAttr.file_name}>`
          : '<document>';
      }

      return '<attachment>';
    }

    function getPeerTitle(peerId) {
      const peer = win.apiManagerProxy?.mirrors?.peers?.[peerId];
      if (!peer) return `ID ${peerId}`;
      if (peer.title) return peer.title;
      const parts = [peer.first_name, peer.last_name].filter(Boolean);
      return parts.join(' ') || peer.username || `ID ${peerId}`;
    }

    function formatMessage(msg, peerId) {
      const myId = win.rootScope?.myId;
      const fromId =
        msg.from_id?.user_id ||
        msg.from_id?.channel_id ||
        msg.peer_id?.user_id ||
        peerId;
      const isOut = fromId === myId;

      let text = msg.message || '';
      if (!text && msg.media) {
        text = getMediaPlaceholder(msg.media) || '';
      }

      return {
        id: msg.mid || msg.id,
        date_unixtime: msg.date,
        date: new Date(msg.date * 1000).toISOString(),
        from: getPeerTitle(fromId),
        from_id: fromId,
        is_outgoing: isOut,
        text: text,
        reply_to_message_id: msg.reply_to?.reply_to_msg_id || null
      };
    }

    function triggerDownload(content, filename, mimeType) {
      const blob = new Blob([content], { type: mimeType });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = filename;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
    }

    function updateProgressToast(count, isFinished = false) {
      let toast = document.getElementById(EXPORT_CONFIG.progressToastId);

      if (isFinished) {
        if (toast) {
          toast.textContent = `Export complete: ${count} messages saved`;
          setTimeout(() => toast?.remove(), 2500);
        }
        return;
      }

      if (!toast) {
        toast = document.createElement('div');
        toast.id = EXPORT_CONFIG.progressToastId;
        toast.style.cssText = `
          position: fixed;
          bottom: 72px;
          left: 50%;
          transform: translateX(-50%);
          background: var(--surface-color, #242424);
          color: var(--text-color, #ffffff);
          border: 1px solid var(--border-color, rgba(127, 127, 127, 0.25));
          border-radius: 20px;
          padding: 8px 16px;
          font-size: 13px;
          font-weight: 500;
          box-shadow: 0 4px 16px rgba(0, 0, 0, 0.35);
          display: flex;
          align-items: center;
          gap: 12px;
          z-index: 10000;
          backdrop-filter: blur(8px);
        `;

        const textSpan = document.createElement('span');
        textSpan.className = 'tg-export-progress-text';

        const stopBtn = document.createElement('button');
        stopBtn.textContent = 'Stop & Save';
        stopBtn.style.cssText = `
          background: var(--primary-color, #3390ec);
          color: #ffffff;
          border: none;
          border-radius: 12px;
          padding: 3px 10px;
          font-size: 12px;
          font-weight: 600;
          cursor: pointer;
        `;
        stopBtn.onclick = () => {
          if (activeAbortController) {
            activeAbortController.abort();
          }
        };

        toast.appendChild(textSpan);
        toast.appendChild(stopBtn);
        document.body.appendChild(toast);
      }

      const textSpan = toast.querySelector('.tg-export-progress-text');
      if (textSpan) {
        textSpan.textContent = `Exporting (${activeFormat.toUpperCase()}): ${count} messages...`;
      }
    }

    function closeActiveMenu() {
      document.dispatchEvent(new MouseEvent('mousedown', { bubbles: true }));
    }

    async function exportChat(format) {
      const chat = win.appImManager?.chat;
      const peerId = chat?.peerId;

      if (!peerId) {
        alert('Open a conversation first.');
        return;
      }

      const messagesManager = win.rootScope?.managers?.appMessagesManager;
      const apiProxy = win.apiManagerProxy;

      if (!messagesManager || !apiProxy) {
        alert('Telegram Web K MTProto layer is not available.');
        return;
      }

      const limitInput = prompt(
        'How many recent messages to export? (Leave empty for all)',
        ''
      );
      if (limitInput === null) return;

      const trimmedLimit = limitInput.trim();
      let maxMessages = null;
      if (trimmedLimit !== '') {
        const parsed = Number(trimmedLimit);
        if (!Number.isInteger(parsed) || parsed <= 0) {
          alert('Please enter a positive integer or leave empty for all.');
          return;
        }
        maxMessages = parsed;
      }

      activeAbortController = new AbortController();
      activeFormat = format;
      activeExportCount = 0;
      const signal = activeAbortController.signal;

      updateProgressToast(0);

      const chatTitle = getPeerTitle(peerId);
      const collectedMids = new Set();
      const resultMessages = [];

      let offsetId = 0;

      try {
        while (!signal.aborted) {
          const remaining =
            maxMessages !== null
              ? maxMessages - resultMessages.length
              : EXPORT_CONFIG.batchLimit;
          if (remaining <= 0) break;

          const res = await messagesManager.getHistory({
            peerId: peerId,
            threadId: chat.threadId,
            limit: Math.min(EXPORT_CONFIG.batchLimit, remaining),
            offsetId: offsetId,
            addOffset: 0
          });

          const history = (res.history || []).slice().sort((a, b) => b - a);
          if (history.length === 0) break;

          let addedInBatch = 0;
          let minMid = Infinity;

          for (const mid of history) {
            minMid = Math.min(minMid, mid);
            if (!collectedMids.has(mid)) {
              collectedMids.add(mid);
              const rawMsg = apiProxy.getMessageByPeer(peerId, mid);
              if (rawMsg) {
                resultMessages.push(formatMessage(rawMsg, peerId));
                addedInBatch++;
                if (
                  maxMessages !== null &&
                  resultMessages.length >= maxMessages
                ) {
                  break;
                }
              }
            }
          }

          activeExportCount = resultMessages.length;
          updateProgressToast(activeExportCount);

          if (
            (maxMessages !== null && resultMessages.length >= maxMessages) ||
            res.isEnd?.top ||
            res.isEnd?.both ||
            addedInBatch === 0 ||
            minMid === offsetId
          ) {
            break;
          }

          offsetId = minMid;
          await sleep(EXPORT_CONFIG.requestDelayMs, signal);
        }
      } catch (err) {
        if (err.name !== 'AbortError') {
          console.error('[Chat Exporter Error]', err);
          alert(`Export failed: ${err.message}`);
        }
      } finally {
        activeAbortController = null;
        activeFormat = null;
      }

      if (resultMessages.length > 0) {
        resultMessages.sort((a, b) => a.id - b.id);
        const finalMessages =
          maxMessages !== null && resultMessages.length > maxMessages
            ? resultMessages.slice(-maxMessages)
            : resultMessages;

        const safeTitle = chatTitle.replace(/[^a-zA-Z0-9_\-\.]/g, '_');
        const timestamp = new Date()
          .toISOString()
          .slice(0, 19)
          .replace(/[:T]/g, '-');

        if (format === 'min') {
          triggerDownload(
            serializeMinified(finalMessages),
            `tg_${safeTitle}_${timestamp}.txt`,
            'text/plain;charset=utf-8'
          );
        } else {
          const payload = {
            chat_title: chatTitle,
            peer_id: peerId,
            exported_at: new Date().toISOString(),
            total_messages: finalMessages.length,
            messages: finalMessages
          };
          triggerDownload(
            JSON.stringify(payload, null, 2),
            `tg_${safeTitle}_${timestamp}.json`,
            'application/json;charset=utf-8'
          );
        }

        updateProgressToast(finalMessages.length, true);
      } else {
        const toast = document.getElementById(EXPORT_CONFIG.progressToastId);
        if (toast) toast.remove();
      }
    }

    function createMenuItem(id, iconChar, labelText, onClick) {
      const item = document.createElement('div');
      item.id = id;
      item.className = 'btn-menu-item rp-overflow';
      item.setAttribute('role', 'menuitem');
      item.setAttribute('tabindex', '0');

      const icon = document.createElement('span');
      icon.className = 'tgico btn-menu-item-icon';
      icon.setAttribute('aria-hidden', 'true');
      icon.textContent = iconChar;

      const label = document.createElement('span');
      label.className = 'i18n btn-menu-item-text';
      label.textContent = labelText;

      item.appendChild(icon);
      item.appendChild(label);

      item.onclick = (e) => {
        e.stopPropagation();
        closeActiveMenu();
        onClick();
      };

      return item;
    }

    function injectIntoMenu(menu) {
      if (
        menu.querySelector(`#${EXPORT_CONFIG.itemJsonId}`) ||
        menu.querySelector(`#${EXPORT_CONFIG.itemStopId}`)
      ) {
        return;
      }

      const items = Array.from(menu.querySelectorAll('.btn-menu-item'));
      const isChatMenu = items.some((it) => {
        const text = it.innerText || '';
        return (
          text.includes('Select Messages') ||
          text.includes('Clear history') ||
          text.includes('Change Wallpaper') ||
          text.includes('Mute')
        );
      });

      if (!isChatMenu) return;

      const anchorItem =
        items.find((it) => it.innerText.includes('Select Messages')) ||
        items[0];
      if (!anchorItem) return;

      if (activeAbortController) {
        const stopItem = createMenuItem(
          EXPORT_CONFIG.itemStopId,
          '',
          `Stop Export (${activeExportCount})`,
          () => {
            if (activeAbortController) {
              activeAbortController.abort();
            }
          }
        );
        anchorItem.after(stopItem);
        return;
      }

      const itemMin = createMenuItem(
        EXPORT_CONFIG.itemMinId,
        '',
        'Export Chat (Minified)',
        () => exportChat('min')
      );
      const itemJson = createMenuItem(
        EXPORT_CONFIG.itemJsonId,
        '',
        'Export Chat (JSON)',
        () => exportChat('json')
      );

      anchorItem.after(itemMin);
      anchorItem.after(itemJson);
    }

    let menuRafPending = false;

    function enable() {
      if (isRunning) return;
      isRunning = true;
      if (!menuObserver) {
        menuObserver = new MutationObserver((mutations) => {
          if (!isRunning || menuRafPending) return;
          let hasAddedElements = false;
          for (let i = 0; i < mutations.length; i++) {
            const added = mutations[i].addedNodes;
            for (let j = 0; j < added.length; j++) {
              if (added[j].nodeType === 1) {
                hasAddedElements = true;
                break;
              }
            }
            if (hasAddedElements) break;
          }
          if (!hasAddedElements) return;

          menuRafPending = true;
          requestAnimationFrame(() => {
            menuRafPending = false;
            if (!isRunning) return;
            const activeMenus = document.querySelectorAll('.btn-menu.active');
            activeMenus.forEach(injectIntoMenu);
          });
        });
        menuObserver.observe(document.body, { childList: true, subtree: true });
      }
    }

    function disable() {
      if (!isRunning) return;
      isRunning = false;
      menuRafPending = false;
      if (menuObserver) {
        menuObserver.disconnect();
        menuObserver = null;
      }
      document
        .querySelectorAll(
          `#${EXPORT_CONFIG.itemJsonId}, #${EXPORT_CONFIG.itemMinId}, #${EXPORT_CONFIG.itemStopId}`
        )
        .forEach((el) => el.remove());
    }

    return {
      enable,
      disable,
      exportChat
    };
  })();

  /* -------------------------------------------------------------------------- */
  /* INITIALIZATION                                                             */
  /* -------------------------------------------------------------------------- */
  // Inject into page context (bypasses Firefox XrayWrapper) so a broken peer wallpaper
  // blob cannot reject setBackground / getReadyPromise / handleBackgrounds and stall chatsSelectTab.
  function installChatBackgroundGuard() {
    const script = document.createElement('script');
    script.textContent = `(() => {
      if (window.__twebBgGuardInstalled) return;
      window.__twebBgGuardInstalled = true;

      // Prevent averageColor.ts / chatBackground.tsx from crashing when Telegram
      // passes a broken/revoked blob: HTMLImageElement to ctx.drawImage().
      const origDrawImage = CanvasRenderingContext2D.prototype.drawImage;
      CanvasRenderingContext2D.prototype.drawImage = function (img, ...rest) {
        if (img instanceof HTMLImageElement && img.complete && img.naturalWidth === 0) {
          return;
        }
        return origDrawImage.call(this, img, ...rest);
      };

      let attempts = 0;
      const timer = setInterval(() => {
        attempts++;
        const im = window.appImManager;
        const bg = im?.appChatBackground;
        const chatProto = im?.chat ? Object.getPrototypeOf(im.chat) : null;
        if (bg && typeof bg.getReadyPromise === 'function' && typeof bg.setBackground === 'function') {
          clearInterval(timer);
          if (!bg.getReadyPromise.__twebSafeWrapped) {
            const origGetReady = bg.getReadyPromise.bind(bg);
            const safeGetReady = function () {
              try {
                return Promise.resolve(origGetReady()).catch(() => {});
              } catch (_) {
                return Promise.resolve();
              }
            };
            safeGetReady.__twebSafeWrapped = true;
            bg.getReadyPromise = safeGetReady;
          }
          if (!bg.setBackground.__twebSafeWrapped) {
            const origSetBg = bg.setBackground.bind(bg);
            const safeSetBg = function (...args) {
              const opts = args[0];
              let res;
              try {
                res = origSetBg(...args);
              } catch (_) {
                opts?.onCachedStatus?.(true);
                return Promise.resolve();
              }
              return Promise.resolve(res).catch((err) => {
                console.warn('[TWeb Tweaks] Suppressed broken chat background error:', err);
                opts?.onCachedStatus?.(true);
              });
            };
            safeSetBg.__twebSafeWrapped = true;
            bg.setBackground = safeSetBg;
          }
          if (chatProto && typeof chatProto.handleBackgrounds === 'function' && !chatProto.handleBackgrounds.__twebSafeWrapped) {
            const origHandleBg = chatProto.handleBackgrounds;
            const safeHandleBg = function (...args) {
              try {
                return Promise.resolve(origHandleBg.apply(this, args)).catch((err) => {
                  console.warn('[TWeb Tweaks] Suppressed handleBackgrounds error:', err);
                });
              } catch (_) {
                return Promise.resolve();
              }
            };
            safeHandleBg.__twebSafeWrapped = true;
            chatProto.handleBackgrounds = safeHandleBg;
          }
          return;
        }
        if (attempts >= 60) {
          clearInterval(timer);
        }
      }, 500);
    })();`;
    const mount = () => {
      const target = document.head || document.documentElement;
      if (!target) return;
      target.appendChild(script);
      script.remove();
    };
    if (document.head || document.documentElement) {
      mount();
    } else {
      document.addEventListener('DOMContentLoaded', mount, { once: true });
    }
  }

  installChatBackgroundGuard();
  renderMenu();

  if (config.avatarRing) {
    AvatarRingModule.enable();
  }

  if (config.noStories) {
    NoStoriesModule.enable();
  }

  if (config.hideAllChats) {
    HideAllChatsModule.enable();
  }

  if (config.hideBotAllMessages) {
    HideBotAllMessagesModule.enable();
  }

  if (config.chatExport) {
    ChatExportModule.enable();
  }
})();
