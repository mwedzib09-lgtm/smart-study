const notesInput = document.getElementById('notes-input');
const notesOutput = document.getElementById('notes-output');
const summarizeBtn = document.getElementById('summarize-btn');
const simplifyBtn = document.getElementById('simplify-btn');
const bulletsBtn = document.getElementById('bullets-btn');
const clearBtn = document.getElementById('clear-btn');

function summarizeText(text) {
  const sentences = text.trim().split(/(?<=[.!?])\s+/);
  if (sentences.length <= 3) return text;
  return sentences.slice(0, Math.ceil(sentences.length / 3)).join(' ');
}

function simplifyText(text) {
  return text
    .replace(/\btherefore\b/gi, 'so')
    .replace(/\bmoreover\b/gi, 'also')
    .replace(/\bconsequently\b/gi, 'so')
    .replace(/\bhowever\b/gi, 'but')
    .replace(/\bapproximately\b/gi, 'about')
    .replace(/\bsignificant\b/gi, 'important')
    .replace(/\bis required\b/gi, 'needs')
    .replace(/\bthe concept of\b/gi, 'about')
    .replace(/\bthe process of\b/gi, 'how')
    .replace(/\bnotwithstanding\b/gi, 'but')
    .replace(/\bsubsequently\b/gi, 'after that');
}

function makeBullets(text) {
  const sentences = text.trim().split(/(?<=[.!?])\s+/).filter(Boolean);
  return sentences.map(sentence => `• ${sentence.trim()}`).join('\n');
}

function handleAction(action) {
  const text = notesInput.value.trim();
  if (!text) {
    notesOutput.value = 'Paste your notes first, then choose Summarize, Simplify, or Make Bullets.';
    return;
  }

  if (action === 'summarize') {
    notesOutput.value = summarizeText(text);
  } else if (action === 'simplify') {
    notesOutput.value = simplifyText(text);
  } else if (action === 'bullets') {
    notesOutput.value = makeBullets(text);
  }
}

summarizeBtn.addEventListener('click', () => handleAction('summarize'));
simplifyBtn.addEventListener('click', () => handleAction('simplify'));
bulletsBtn.addEventListener('click', () => handleAction('bullets'));
clearBtn.addEventListener('click', () => {
  notesInput.value = '';
  notesOutput.value = '';
});
