const RECORDS_COUNT = 2000;
const tbody = document.getElementById('table-body');
const resultsBox = document.getElementById('results');

function createRow(index) {
  const tr = document.createElement('tr');

  const tdId = document.createElement('td');
  tdId.textContent = index;

  const tdName = document.createElement('td');
  tdName.textContent = `Елемент #${index}`;

  const tdValue = document.createElement('td');
  tdValue.textContent = `Значення-${(index * 17) % 1000}`;

  tr.append(tdId, tdName, tdValue);
  return tr;
}

// Варіант А: Пряма вставка кожного рядка у DOM в циклі
function runDirectInsert() {
  tbody.replaceChildren();

  console.time('Варіант А (Пряма вставка в DOM)');
  const start = performance.now();

  for (let i = 1; i <= RECORDS_COUNT; i++) {
    const row = createRow(i);
    tbody.appendChild(row);
    void tbody.offsetHeight; // Примусовий Reflow на кожній ітерації
  }

  const duration = performance.now() - start;
  console.timeEnd('Варіант А (Пряма вставка в DOM)');
  return duration;
}

// Варіант Б: Накопичення в DocumentFragment та одноразова вставка в DOM
function runFragmentInsert() {
  tbody.replaceChildren();

  console.time('Варіант Б (DocumentFragment)');
  const start = performance.now();

  const fragment = document.createDocumentFragment();
  for (let i = 1; i <= RECORDS_COUNT; i++) {
    fragment.appendChild(createRow(i));
  }
  tbody.appendChild(fragment);
  void tbody.offsetHeight; // Один Reflow після пакетної вставки

  const duration = performance.now() - start;
  console.timeEnd('Варіант Б (DocumentFragment)');
  return duration;
}

document.getElementById('btn-direct').addEventListener('click', () => {
  const timeA = runDirectInsert();
  resultsBox.textContent = `Варіант А (Пряма вставка ${RECORDS_COUNT} записів): ${timeA.toFixed(2)} мс`;
});

document.getElementById('btn-fragment').addEventListener('click', () => {
  const timeB = runFragmentInsert();
  resultsBox.textContent = `Варіант Б (DocumentFragment ${RECORDS_COUNT} записів): ${timeB.toFixed(2)} мс`;
});

document.getElementById('btn-both').addEventListener('click', () => {
  const timeA = runDirectInsert();
  const timeB = runFragmentInsert();
  const ratio = timeB > 0 ? (timeA / timeB).toFixed(1) : '∞';

  resultsBox.textContent =
    `Варіант А (Пряма вставка): ${timeA.toFixed(2)} мс\n` +
    `Варіант Б (DocumentFragment): ${timeB.toFixed(2)} мс\n` +
    `Прискорення: у ~${ratio} разів швидше`;
});
