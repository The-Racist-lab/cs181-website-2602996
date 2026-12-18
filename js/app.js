const cards = document.querySelector('#cards');

function createCard(item) {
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
  card.append(subject, question, details);
  return card;
}

async function loadQuestions() {
  const status = document.querySelector('#status');
  try {
    const response = await fetch('data/items.json');
    if (!response.ok) throw new Error('Question file unavailable');
    const questions = await response.json();
    const search = document.querySelector('#search');
    search.disabled = false;

    function showResults() {
      const query = search.value.trim().toLowerCase();
      const matches = questions.filter((item) => {
        const text = `${item.question} ${item.topic} ${item.subject}`;
        return text.toLowerCase().includes(query);
      });
      cards.replaceChildren(...matches.map(createCard));
      status.textContent = `${matches.length} of ${questions.length} questions`;
    }

    search.addEventListener('input', showResults);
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
