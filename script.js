const hoursOutput = document.querySelector("#hours-result");
const queryOutput = document.querySelector("#query-result");
const topicsOutput = document.querySelector("#topics-result");

const totalText = "18";
const completedText = "7";
const total = Number(totalText);

console.log("Типи:", typeof totalText, typeof total);

const cleanCompleted = completedText.trim();
let hoursReport = "Вкажіть виконані години.";

if (cleanCompleted !== "") {
  const completed = Number(cleanCompleted);
  if (Number.isFinite(completed) && completed >= 0 && completed <= total) {
    const remaining = total - completed;
    const percent = (completed / total * 100).toFixed(1);
    hoursReport = "Виконано: " + completed + " з " + total + " год. Залишилося: " + remaining + " год. Частка: " + percent + "%.";
  } else {
    hoursReport = "Некоректні години.";
  }
}

console.log(hoursReport);
hoursOutput.textContent = hoursReport;

const queryText = "  І  ";
const topic = "Селектори";
const query = queryText.trim().toLowerCase();
let queryReport = "Вкажіть фрагмент.";

if (query !== "") {
  const matches = topic.toLowerCase().includes(query);
  if (matches) {
    queryReport = "Запит: " + query + ". Тема відповідає запиту.";
  } else {
    queryReport = "Запит: " + query + ". Тема не відповідає запиту.";
  }
}

console.log(queryReport);
queryOutput.textContent = queryReport;

const titles = [
  "Структура сторінки",
  "Таблиці та форми",
  "Селектори",
  "Компонування",
  "Функції",
  "DOM і події"
];
const hours = [2, 3, 2, 4, 3, 4];

const selected = [];
let selectedCount = 0;
let selectedHours = 0;
let topicsReport = "Вкажіть фрагмент.";

if (query !== "") {
  for (let i = 0; i < titles.length; i++) {
    if (titles[i].toLowerCase().includes(query)) {
      selected.push(titles[i]);
      selectedCount++;
      selectedHours += hours[i];
    }
  }

  if (selectedCount === 0) {
    topicsReport = "Збігів немає. Знайдено: 0. Години: 0.";
  } else {
    topicsReport = "Знайдено: " + selectedCount + ". Години: " + selectedHours + ". Теми: " + selected.join("; ") + ".";
  }
}

console.log(topicsReport);
topicsOutput.textContent = topicsReport;