// The toolbar button's popup.
import {countWords, SPEED} from './words.js';

const show = (id, text) => { document.getElementById(id).textContent = text; };

try {
  // "activeTab" lets the extension read this one page, because its button was pressed.
  const [tab] = await chrome.tabs.query({active: true, currentWindow: true});
  const [{result}] = await chrome.scripting.executeScript({target: {tabId: tab.id}, func: () => document.body?.innerText ?? ''});
  const words = countWords(result), {speed} = await chrome.storage.local.get({speed: SPEED});
  show('words', `${words.toLocaleString()} ${words === 1 ? 'word' : 'words'}`);
  show('time', words ? `About ${Math.ceil(words / speed)} min to read` : '');
} catch {
  // Extensions can't read the browser's own pages.
  show('words', 'This page can\'t be read.');
}

document.getElementById('settings').addEventListener('click', () => chrome.runtime.openOptionsPage());
