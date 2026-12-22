import { TEXT, footerYear, pick, price } from './i18n.js';

const lang = pick(navigator.languages);
const text = TEXT[lang];
document.documentElement.lang = lang;
for (const node of document.querySelectorAll('[data-i18n]')) node.textContent = text[node.dataset.i18n];
const year = document.getElementById('year');
year.textContent = String(footerYear(year.textContent));

const element = (tag, content, className) => {
  const node = document.createElement(tag);
  node.textContent = content;
  if (className) node.className = className;
  return node;
};

function show(data, venue) {
  document.getElementById('venue-name').textContent = venue.name;
  document.getElementById('tagline').textContent = venue.tagline[lang];
  const menu = document.getElementById('menu');
  menu.replaceChildren();
  for (const section of venue.sections) {
    menu.append(element('h2', section.title[lang]));
    for (const item of section.items) {
      const row = element('div', '', 'item');
      row.append(element('span', item.name[lang]), element('span', price(item.price, data.currency, lang)));
      menu.append(row);
    }
  }
  for (const button of document.querySelectorAll('#venues button')) button.setAttribute('aria-pressed', String(button.dataset.id === venue.id));
}

try {
  const data = await (await fetch('assets/menu-demo.json')).json();
  for (const venue of data.venues) {
    const button = element('button', venue.name);
    button.type = 'button';
    button.dataset.id = venue.id;
    button.addEventListener('click', () => { history.replaceState(null, '', `#${venue.id}`); show(data, venue); });
    document.getElementById('venues').append(button);
  }
  show(data, data.venues.find((v) => `#${v.id}` === location.hash) ?? data.venues[0]);
} catch {
  document.getElementById('menu').textContent = text.offline;
}

if ('serviceWorker' in navigator) navigator.serviceWorker.register('sw.js').catch(() => {});
