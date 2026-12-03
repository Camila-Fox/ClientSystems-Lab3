const routes = {
  home: {
    title: 'Головна',
    heading: 'Ласкаво просимо на Головну сторінку',
    body: 'Це контент головної вкладки. Перемикайте вкладки вище та перевіряйте кнопки браузера «Назад» і «Вперед».'
  },
  profile: {
    title: 'Профіль',
    heading: 'Профіль користувача',
    body: 'Ім’я: Олександр Коваленко | Роль: Frontend-розробник | Статус: Активний.'
  },
  settings: {
    title: 'Налаштування',
    heading: 'Налаштування системи',
    body: 'Тема інтерфейсу: Світла | Мова: Українська | Сповіщення: Увімкнено.'
  }
};

const view = document.getElementById('view');
const urlDisplay = document.getElementById('url-display');
const tabButtons = document.querySelectorAll('.tab-btn');

function buildUrl(routeKey) {
  if (window.location.protocol === 'file:') {
    return `?tab=${routeKey}`;
  }
  return `/${routeKey}`;
}

function getRouteFromLocation() {
  const params = new URLSearchParams(window.location.search);
  const queryTab = params.get('tab');
  if (queryTab && routes[queryTab]) return queryTab;

  const pathTab = window.location.pathname.replace('/', '');
  if (pathTab && routes[pathTab]) return pathTab;

  return 'home';
}

function renderRoute(routeKey) {
  const page = routes[routeKey] || routes.home;

  document.title = `${page.title} — SPA Router`;
  view.replaceChildren();

  const h2 = document.createElement('h2');
  h2.textContent = page.heading;

  const p = document.createElement('p');
  p.textContent = page.body;

  view.append(h2, p);

  tabButtons.forEach(btn => {
    btn.classList.toggle('active', btn.dataset.route === routeKey);
  });

  urlDisplay.textContent = `Поточний URL: ${window.location.href}`;
}

function navigate(routeKey) {
  const url = buildUrl(routeKey);
  window.history.pushState({ route: routeKey }, '', url);
  renderRoute(routeKey);
}

tabButtons.forEach(btn => {
  btn.addEventListener('click', () => {
    navigate(btn.dataset.route);
  });
});

// Обробка навігації кнопками браузера «Назад» / «Вперед»
window.addEventListener('popstate', (event) => {
  const routeKey = event.state?.route || getRouteFromLocation();
  renderRoute(routeKey);
});

// Ініціалізація стану при першому відкритті сторінки
const initialRoute = getRouteFromLocation();
window.history.replaceState({ route: initialRoute }, '', buildUrl(initialRoute));
renderRoute(initialRoute);
