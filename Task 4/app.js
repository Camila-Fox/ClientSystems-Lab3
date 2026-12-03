const container = document.getElementById('container');
const statusBox = document.getElementById('status');
const addCardBtn = document.getElementById('add-card-btn');

const facts = [
  { id: 1, title: 'DOM Tree', text: 'Кожен HTML-тег у браузері представлений об’єктом вузла.' },
  { id: 2, title: 'Reflow', text: 'Зміна геометрії елементів змушує браузер перераховувати макет.' },
  { id: 3, title: 'DocumentFragment', text: 'Дозволяє зібрати вузли в пам’яті та вставити їх за одну операцію.' },
  { id: 4, title: 'textContent', text: 'Вставляє лише чистий текст, запобігаючи виконанню XSS-скриптів.' },
  { id: 5, title: 'History API', text: 'pushState змінює URL без перезавантаження веб-сторінки.' },
  { id: 6, title: 'Bubbling', text: 'Події спливають від цільового елемента вгору до document і window.' }
];

function createFactCard(fact) {
  const card = document.createElement('div');
  card.classList.add('item');
  card.dataset.id = fact.id;
  card.dataset.clicks = '0';

  const title = document.createElement('h3');
  title.textContent = fact.title;

  const text = document.createElement('p');
  text.textContent = fact.text;

  const badge = document.createElement('span');
  badge.classList.add('badge');
  badge.textContent = 'Кліків: 0';

  card.append(title, text, badge);
  return card;
}

// Початкове заповнення сітки
const fragment = document.createDocumentFragment();
facts.forEach(fact => fragment.append(createFactCard(fact)));
container.append(fragment);

// Один єдиний обробник подій на батьківському контейнері
container.addEventListener('click', (event) => {
  const item = event.target.closest('.item');

  if (!item || !container.contains(item)) return;

  item.classList.toggle('selected');

  const clicks = Number(item.dataset.clicks) + 1;
  item.dataset.clicks = String(clicks);

  const badge = item.querySelector('.badge');
  badge.textContent = `Кліків: ${clicks}`;

  const cardTitle = item.querySelector('h3').textContent;
  statusBox.textContent = `Обрано картку #${item.dataset.id} («${cardTitle}») | Кліків по ній: ${clicks}`;
});

// Динамічне додавання нової картки без додавання нових слухачів
let nextId = facts.length + 1;
addCardBtn.addEventListener('click', () => {
  const newCard = createFactCard({
    id: nextId,
    title: `Динамічний факт #${nextId}`,
    text: 'Цей елемент додано після завантаження сторінки, але він уже обробляється делегованим слухачем.'
  });
  container.append(newCard);
  nextId++;
});
