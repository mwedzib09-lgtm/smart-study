const notesInput = document.getElementById('notes-input');
const notesOutput = document.getElementById('notes-output');
const summarizeBtn = document.getElementById('summarize-btn');
const simplifyBtn = document.getElementById('simplify-btn');
const bulletsBtn = document.getElementById('bullets-btn');
const clearBtn = document.getElementById('clear-btn');
const examDateInput = document.getElementById('exam-date');
const topicsInput = document.getElementById('topics-input');
const planStyleInput = document.getElementById('plan-style');
const generatePlanBtn = document.getElementById('generate-plan-btn');
const planOutput = document.getElementById('plan-output');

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

function generateStudyPlan() {
  const dateValue = examDateInput.value;
  const rawTopics = topicsInput.value.trim();

  if (!dateValue || !rawTopics) {
    planOutput.value = 'Enter your exam date and at least one topic to generate a plan.';
    return;
  }

  const examDate = new Date(dateValue);
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  if (examDate <= today) {
    planOutput.value = 'Choose a future exam date to build a plan.';
    return;
  }

  const topics = rawTopics
    .split(/\r?\n/)
    .map(topic => topic.trim())
    .filter(Boolean);

  if (!topics.length) {
    planOutput.value = 'Please enter at least one valid topic.';
    return;
  }

  const totalDays = Math.ceil((examDate - today) / (1000 * 60 * 60 * 24));
  const style = planStyleInput.value;
  const summaries = {
    balanced: 'Mix notes with practice questions.',
    quick: 'Keep each study session short and active.',
    deep: 'Focus on examples and understanding each idea.',
  };

  const previewDays = Math.min(totalDays, 14);
  const plan = [
    `Study plan for exam on ${dateValue} (${totalDays} days to go)`,
    `Plan style: ${planStyleInput.options[planStyleInput.selectedIndex].text}.`,
    ''
  ];

  for (let i = 0; i < previewDays; i += 1) {
    const topic = topics[i % topics.length];
    const dayNumber = i + 1;
    let details = summaries[style];

    if (i === previewDays - 1 && totalDays > previewDays) {
      details = 'Continue this pattern for the remaining days until your exam.';
    }

    plan.push(`Day ${dayNumber}: Study ${topic}. ${details}`);
  }

  if (totalDays > previewDays) {
    plan.push('');
    plan.push(`There are ${totalDays - previewDays} more days after this preview. Repeat the plan pattern, then use the last day before the exam for a calm review and rest.`);
  } else {
    plan.push('');
    plan.push('Finish with a quick review of all topics and a calm rest before exam day.');
  }

  planOutput.value = plan.join('\n');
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
generatePlanBtn.addEventListener('click', generateStudyPlan);
