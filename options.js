// The settings page.
import {SPEED} from './words.js';

const input = document.getElementById('speed'), said = document.getElementById('said');
input.value = (await chrome.storage.local.get({speed: SPEED})).speed;

input.addEventListener('change', async () => {
  if (!input.checkValidity()) { said.textContent = 'Choose a whole number from 50 to 2000.'; return; }
  await chrome.storage.local.set({speed: input.valueAsNumber});
  said.textContent = 'Saved.';
});
