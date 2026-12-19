const cards = document.querySelector('#cards');

let saved = new Set();
try {
  saved = new Set(JSON.parse(localStorage.getItem('rewise-saved') || '[]'));
} catch {
  // Keep bookmarks in memory if storage is unavailable.
}

function createCard(item, onChange) {
  const card = document.createElement('article');
  const subject = document.createElement('p');
  subject.className = 'label';
  subject.textContent = item.subject;
  const question = document.createElement('h2');
  question.textContent = item.question;
  const details = document.createElement('details');
  const summary = document.createElement('summary');
  summary.textContent = 'Check answer';
  const answer = document.createElement('p');
  answer.textContent = item.answer;
  details.append(summary, answer);
  const bookmark = document.createElement('button');
  bookmark.type = 'button';
  bookmark.className = 'nav-control bookmark';
  function updateBookmark() {
    const active = saved.has(item.question);
    bookmark.textContent = active ? 'Saved ✓' : 'Save';
    bookmark.setAttribute('aria-pressed', String(active));
    bookmark.setAttribute('aria-label', `Save question on ${item.topic}`);
  }
  updateBookmark();
  bookmark.addEventListener('click', () => {
    if (saved.has(item.question)) saved.delete(item.question);
    else saved.add(item.question);
    updateBookmark();
    onChange();
    try {
      localStorage.setItem('rewise-saved', JSON.stringify([...saved]));
    } catch {
      document.querySelector('#save-note').textContent = 'Bookmarks are only available until you leave this page.';
    }
  });
  card.append(subject, question, details, bookmark);
  return card;
}

async function loadQuestions() {
  const status = document.querySelector('#status');
  try {
    const response = await fetch('data/items.json');
    if (!response.ok) throw new Error('Question file unavailable');
    const questions = await response.json();
    let order = [...questions];
    const search = document.querySelector('#search');
    const subjectFilter = document.querySelector('#filter-subject');
    const subjects = new Set(questions.map((item) => item.subject));
    for (const subject of subjects) {
      const option = document.createElement('option');
      option.value = subject;
      option.textContent = subject;
      subjectFilter.append(option);
    }
    search.disabled = false;
    subjectFilter.disabled = false;
    const reset = document.querySelector('#reset');
    reset.disabled = false;
    const savedOnly = document.querySelector('#saved-only');
    savedOnly.disabled = false;
    savedOnly.addEventListener('change', showResults);

    function refreshSaved() {
      if (savedOnly.checked) {
        showResults();
        savedOnly.focus();
      }
    }

    function showResults() {
      const query = search.value.trim().toLowerCase();
      const matches = order.filter((item) => {
        const text = `${item.question} ${item.topic} ${item.subject}`;
        const selected = subjectFilter.value;
        const inSubject = selected === '' || item.subject === selected;
        return (!savedOnly.checked || saved.has(item.question)) && inSubject && text.toLowerCase().includes(query);
      });
      shuffle.disabled = matches.length < 2;
      cards.replaceChildren(...matches.map((item) => createCard(item, refreshSaved)));
      if (savedOnly.checked && saved.size === 0) {
        status.textContent = 'No saved questions yet. Turn off Saved only and choose Save on a question.';
      } else if (matches.length === 0) {
        status.textContent = 'No matching questions. Try another term or clear the filters.';
      } else {
        status.textContent = `${matches.length} of ${questions.length} questions`;
      }
    }

    const shuffle = document.querySelector('#shuffle');
    shuffle.disabled = false;
    shuffle.addEventListener('click', () => {
      for (let i = order.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [order[i], order[j]] = [order[j], order[i]];
      }
      showResults();
    });
    reset.addEventListener('click', () => {
      order = [...questions];
      savedOnly.checked = false;
      search.value = '';
      subjectFilter.value = '';
      showResults();
      search.focus();
    });
    search.addEventListener('input', showResults);
    subjectFilter.addEventListener('change', showResults);
    showResults();
  } catch {
    status.textContent = 'Questions could not load. Open Rewise through Live Server or GitHub Pages and refresh.';
  }
}

if (cards) loadQuestions();

const form = document.querySelector('#suggestion');
if (form) {
  const error = document.querySelector('#error');
  const preview = document.querySelector('#preview');
  form.addEventListener('input', () => {
    preview.textContent = '';
    error.textContent = '';
  });
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    for (const field of form.querySelectorAll('[required]')) {
      if (field.value.trim() === '') {
        error.textContent = `Please complete the field: ${field.labels[0].textContent}.`;
        field.focus();
        return;
      }
    }
    const email = form.elements.namedItem('email');
    if (!email.validity.valid) {
      error.textContent = 'Enter a valid email address, such as name@example.com.';
      email.focus();
      return;
    }
    error.textContent = '';
    const data = new FormData(form);
    preview.textContent = `${data.get('name')} · ${data.get('subject')} — ${data.get('message')}`;
  });
}

const menu = document.querySelector('#menu');
const links = document.querySelector('#nav-links');
menu.closest('nav').classList.add('menu-ready');

function toggleMenu() {
  const open = links.classList.toggle('open');
  menu.setAttribute('aria-expanded', String(open));
  menu.textContent = open ? 'Close' : 'Menu';
}

menu.addEventListener('click', toggleMenu);
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && links.classList.contains('open')) {
    toggleMenu();
    menu.focus();
  }
});

const theme = document.querySelector('#theme');

function applyTheme(dark) {
  document.body.classList.toggle('dark', dark);
  theme.setAttribute('aria-pressed', String(dark));
}

try {
  applyTheme(localStorage.getItem('rewise-theme') === 'dark');
} catch {
  applyTheme(false);
}

theme.addEventListener('click', () => {
  const dark = !document.body.classList.contains('dark');
  applyTheme(dark);
  try {
    localStorage.setItem('rewise-theme', dark ? 'dark' : 'light');
  } catch {
    // The toggle still works on this page if storage is blocked.
  }
});
