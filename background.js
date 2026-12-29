// The right-click command. This file only runs when there is something to do, so keep nothing in variables.
import {countWords} from './words.js';

chrome.runtime.onInstalled.addListener(() => {
  chrome.contextMenus.create({id: 'count', title: 'Count words', contexts: ['selection']});
});

chrome.contextMenus.onClicked.addListener(async (info, tab) => {
  if (info.menuItemId !== 'count' || !tab) return;
  const words = countWords(info.selectionText ?? '');
  // Shows the number on the toolbar button. It goes away when the tab opens another page.
  const text = new Intl.NumberFormat('en', {notation: 'compact'}).format(words);
  await chrome.action.setBadgeBackgroundColor({tabId: tab.id, color: '#1d4ed8'});
  await chrome.action.setBadgeText({tabId: tab.id, text});
});
