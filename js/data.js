// data.js — данные для карточек курсов (R3, Участник 3).
// Карточки на странице courses.html создаются из этого массива.
// В финальном проекте эти данные будут приходить из базы данных.
//
// category: "beginner" | "intermediate" | "advanced" — для кнопок-фильтров
// price: цена в тенге за месяц (число, чтобы можно было сортировать)
// color: класс фона карточки из style.css (mint, peach, lavender)

const courses = [
  {
    id: 1,
    title: "English Start",
    level: "A1",
    category: "beginner",
    price: 18000,
    lessons: 24,
    emoji: "🌱",
    color: "mint",
    description: "Первые слова, глагол to be и простые фразы о себе."
  },
  {
    id: 2,
    title: "Everyday English",
    level: "A2",
    category: "beginner",
    price: 21000,
    lessons: 28,
    emoji: "☕",
    color: "mint",
    description: "Магазин, кафе, транспорт: английский для обычного дня."
  },
  {
    id: 3,
    title: "English for Kids",
    level: "A1",
    category: "beginner",
    price: 15000,
    lessons: 20,
    emoji: "🧸",
    color: "peach",
    description: "Игры, песни и карточки для детей 7–11 лет."
  },
  {
    id: 4,
    title: "Speaking Club",
    level: "B1",
    category: "intermediate",
    price: 16000,
    lessons: 12,
    emoji: "💬",
    color: "peach",
    description: "Живые разговоры в мини-группах на интересные темы."
  },
  {
    id: 5,
    title: "Grammar Intensive",
    level: "B1",
    category: "intermediate",
    price: 24000,
    lessons: 30,
    emoji: "📘",
    color: "mint",
    description: "Все времена и сложные конструкции без зубрёжки."
  },
  {
    id: 6,
    title: "Travel English",
    level: "A2",
    category: "intermediate",
    price: 19000,
    lessons: 16,
    emoji: "✈️",
    color: "peach",
    description: "Аэропорт, отель и экскурсии: всё для поездок."
  },
  {
    id: 7,
    title: "Business English",
    level: "B2",
    category: "advanced",
    price: 32000,
    lessons: 32,
    emoji: "💼",
    color: "lavender",
    description: "Письма, переговоры и презентации на английском."
  },
  {
    id: 8,
    title: "IELTS Preparation",
    level: "B2",
    category: "advanced",
    price: 38000,
    lessons: 40,
    emoji: "🎓",
    color: "lavender",
    description: "Все четыре части экзамена и пробные тесты."
  },
  {
    id: 9,
    title: "Advanced Discussion",
    level: "C1",
    category: "advanced",
    price: 29000,
    lessons: 20,
    emoji: "🚀",
    color: "lavender",
    description: "Дебаты, статьи и продвинутая лексика для свободной речи."
  }
];
