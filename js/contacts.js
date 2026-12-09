// contacts.js — страница contacts.html.
// R4: проверка формы записи (Участник 4).
// Доп. функция: счётчик символов в комментарии (Участник 4).
// Доп. функция: аккордеон «Частые вопросы» (Участник 2).


// =====================================================
// R4 · Проверка формы (Участник 4)
// Страница не перезагружается (preventDefault).
// Ошибки показываются под каждым неправильным полем.
// Если всё верно — сообщение об успехе и очистка формы.
// =====================================================

const signupForm = document.querySelector("#signup-form");
const nameInput = document.querySelector("#name");
const emailInput = document.querySelector("#email");
const dateInput = document.querySelector("#start-date");
const successMessage = document.querySelector("#form-success");

// Простой шаблон email: что-то@что-то.что-то
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

// Показывает ошибку под полем
function showError(input, message) {
  const errorElement = document.querySelector("#" + input.id + "-error");
  errorElement.textContent = message;
  input.classList.add("invalid");
}

// Убирает ошибку у поля
function clearError(input) {
  const errorElement = document.querySelector("#" + input.id + "-error");
  errorElement.textContent = "";
  input.classList.remove("invalid");
}

// Проверка имени: не пустое (пробелы тоже считаются пустым) и минимум 2 символа
function validateName() {
  const name = nameInput.value.trim();
  if (name === "") {
    showError(nameInput, "Пожалуйста, введите имя.");
    return false;
  }
  if (name.length < 2) {
    showError(nameInput, "Имя должно быть не короче 2 символов.");
    return false;
  }
  clearError(nameInput);
  return true;
}

// Проверка email: не пустой и правильного формата
function validateEmail() {
  const email = emailInput.value.trim();
  if (email === "") {
    showError(emailInput, "Пожалуйста, введите email.");
    return false;
  }
  if (!EMAIL_PATTERN.test(email)) {
    showError(emailInput, "Введите email в формате name@mail.kz.");
    return false;
  }
  clearError(emailInput);
  return true;
}

// Проверка по нашей теме: дата первого урока не в прошлом
function validateStartDate() {
  if (dateInput.value === "") {
    showError(dateInput, "Выберите дату первого урока.");
    return false;
  }

  const today = new Date();
  today.setHours(0, 0, 0, 0); // сравниваем только даты, без часов

  const chosenDate = new Date(dateInput.value + "T00:00"); // локальная полночь выбранного дня

  if (chosenDate < today) {
    showError(dateInput, "Выберите дату начиная с сегодняшнего дня.");
    return false;
  }
  clearError(dateInput);
  return true;
}

// Проверяет всю форму. Вызываем все проверки, чтобы показать ВСЕ ошибки сразу.
function validateForm() {
  const isNameValid = validateName();
  const isEmailValid = validateEmail();
  const isDateValid = validateStartDate();
  return isNameValid && isEmailValid && isDateValid;
}

// Обработка отправки формы
function handleFormSubmit(event) {
  event.preventDefault(); // без этого страница перезагрузится

  successMessage.classList.add("hidden");

  if (!validateForm()) {
    return; // есть ошибки — ничего не отправляем
  }

  // Имя показываем через textContent, а не innerHTML (защита от XSS)
  successMessage.textContent = "Спасибо, " + nameInput.value.trim() + "! Заявка принята, мы скоро напишем вам на почту.";
  successMessage.classList.remove("hidden");

  signupForm.reset();
  updateCharCounter(); // после очистки счётчик снова 0 / 300
}

signupForm.addEventListener("submit", handleFormSubmit);

// Когда пользователь исправляет поле — ошибка у него сразу пропадает
nameInput.addEventListener("input", () => clearError(nameInput));
emailInput.addEventListener("input", () => clearError(emailInput));
dateInput.addEventListener("input", () => clearError(dateInput));


// =====================================================
// Доп. функция · Счётчик символов (Участник 4)
// Показывает «35 / 300» во время ввода и предупреждает близко к лимиту.
// =====================================================

const messageInput = document.querySelector("#message");
const charCounter = document.querySelector("#char-counter");
const MAX_LENGTH = 300;
const WARNING_LENGTH = 270;

function updateCharCounter() {
  const length = messageInput.value.length;
  charCounter.textContent = length + " / " + MAX_LENGTH;
  charCounter.classList.toggle("warning", length >= WARNING_LENGTH);
}

messageInput.addEventListener("input", updateCharCounter);
updateCharCounter();


// =====================================================
// Доп. функция · Аккордеон FAQ (Участник 2)
// Клик по вопросу открывает его ответ и закрывает все остальные.
// Повторный клик по открытому вопросу закрывает его.
// =====================================================

const faqItems = document.querySelectorAll(".faq-item");

function toggleFaqItem(clickedItem) {
  const wasOpen = clickedItem.classList.contains("open");

  // сначала закрываем все вопросы
  faqItems.forEach((item) => {
    item.classList.remove("open");
    item.querySelector(".faq-question").setAttribute("aria-expanded", "false");
  });

  // если вопрос был закрыт — открываем его
  if (!wasOpen) {
    clickedItem.classList.add("open");
    clickedItem.querySelector(".faq-question").setAttribute("aria-expanded", "true");
  }
}

faqItems.forEach((item) => {
  const question = item.querySelector(".faq-question");
  question.addEventListener("click", () => toggleFaqItem(item));
});
