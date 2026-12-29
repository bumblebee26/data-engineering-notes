import { SETS } from './sets.js';

const lang = document.documentElement.dataset.notes; // 'en' or 'hi'
const today = new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Kolkata' }).format(new Date()); // YYYY-MM-DD
const out = SETS.filter((s) => s.date <= today).reverse();
const list = document.getElementById('sets');
const el = (tag, cls, text) => Object.assign(document.createElement(tag), { className: cls, textContent: text });

for (const [i, set] of out.entries()) {
  const [title, about] = set[lang];
  const item = el('li', i ? 'set' : 'set newest', '');
  const link = el('a', '', lang === 'en' ? 'Open the PDF' : 'PDF kholo');
  link.href = `../pdf/${set.id}-${lang}.pdf`;
  link.setAttribute('aria-label', `${link.textContent}: ${title}`);
  item.append(el('h2', '', title), el('p', '', about), link);
  list.append(item);
}
document.getElementById('empty').hidden = out.length > 0;
