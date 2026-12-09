// courses.js — страница courses.html (Участник 3).
// R3: карточки курсов из массива courses (js/data.js) + поиск и фильтр.
// Доп. функция: сортировка карточек по цене и названию.


// =====================================================
// Элементы страницы
// =====================================================

const courseList = document.querySelector("#course-list");
const searchInput = document.querySelector("#course-search");
const filterButtons = document.querySelectorAll(".filter-button");
const sortSelect = document.querySelector("#course-sort");
const emptyMessage = document.querySelector("#empty-message");
const catalogCount = document.querySelector("#catalog-count");

// Текущее состояние каталога: выбранная категория
let currentCategory = "all";


// =====================================================
// R3 · Создание одной карточки
// Всё создаётся через createElement + textContent (без innerHTML),
// чтобы данные никогда не выполнялись как HTML-код.
// =====================================================

function createCourseCard(course) {
  const card = document.createElement("article");
  card.className = "card";

  // Верхняя цветная часть с эмодзи и уровнем
  const visual = document.createElement("div");
  visual.className = "card-visual " + course.color;
  visual.textContent = course.emoji;

  const levelBadge = document.createElement("span");
  levelBadge.textContent = course.level;
  visual.append(levelBadge);

  // Нижняя часть с текстом
  const body = document.createElement("div");
  body.className = "card-body";

  const title = document.createElement("h3");
  title.textContent = course.title;

  const description = document.createElement("p");
  description.textContent = course.description;

  const info = document.createElement("p");
  info.className = "card-info";
  info.textContent = course.lessons + " уроков · " + course.price.toLocaleString("ru-RU") + " ₸ / мес";

  const link = document.createElement("a");
  link.href = "contacts.html";
  link.textContent = "Записаться →";

  body.append(title, description, info, link);
  card.append(visual, body);
  return card;
}


// =====================================================
// Доп. функция · Сортировка (по цене и названию, в обе стороны)
// Возвращает НОВЫЙ массив: исходный массив courses не меняется.
// =====================================================

function sortCourses(list, sortType) {
  const sorted = [...list]; // копия массива

  if (sortType === "price-asc") {
    sorted.sort((a, b) => a.price - b.price);
  } else if (sortType === "price-desc") {
    sorted.sort((a, b) => b.price - a.price);
  } else if (sortType === "name-asc") {
    sorted.sort((a, b) => a.title.localeCompare(b.title));
  } else if (sortType === "name-desc") {
    sorted.sort((a, b) => b.title.localeCompare(a.title));
  }

  return sorted;
}


// =====================================================
// R3 · Фильтр + поиск + вывод карточек
// Вызывается каждый раз, когда меняется поиск, фильтр или сортировка.
// =====================================================

function renderCards() {
  const searchText = searchInput.value.trim().toLowerCase();

  // 1) оставляем только курсы нужной категории и подходящие под поиск
  const filtered = courses.filter((course) => {
    const matchesCategory = currentCategory === "all" || course.category === currentCategory;
    const matchesSearch =
      course.title.toLowerCase().includes(searchText) ||
      course.description.toLowerCase().includes(searchText) ||
      course.level.toLowerCase().includes(searchText);
    return matchesCategory && matchesSearch;
  });

  // 2) сортируем то, что осталось
  const sorted = sortCourses(filtered, sortSelect.value);

  // 3) очищаем список и добавляем карточки заново
  courseList.replaceChildren();
  sorted.forEach((course) => {
    courseList.append(createCourseCard(course));
  });

  // 4) сообщение «ничего не найдено» и счётчик
  emptyMessage.classList.toggle("hidden", sorted.length > 0);
  catalogCount.textContent = "Найдено курсов: " + sorted.length + " из " + courses.length;
}


// =====================================================
// События
// =====================================================

// Поиск: карточки обновляются при каждом вводе символа
searchInput.addEventListener("input", renderCards);

// Фильтр: запоминаем категорию и подсвечиваем активную кнопку
filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    currentCategory = button.dataset.category;

    filterButtons.forEach((btn) => btn.classList.remove("active"));
    button.classList.add("active");

    renderCards();
  });
});

// Сортировка
sortSelect.addEventListener("change", renderCards);

// Первый вывод карточек при загрузке страницы
renderCards();
