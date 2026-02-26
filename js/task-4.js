// 4. Створіть об'єкт "movie" з властивостями "title", "director", "year", "rating". Додайте до об'єкту метод, який повертає "true", якщо рейтинг фільму вище 8, та "false", якщо рейтинг фільму 8 або нижче. Вивести значення властивостей в консоль.

const movie = {
  title: "Inception",
  director: "Christopher Nolan",
  year: 2010,
  rating: 8.8,

  isHighlyRated() {
    return this.rating > 8;
  },
};

console.log("Назва фільму:", movie.title);
console.log("Режисер:", movie.director);
console.log("Рік випуску:", movie.year);
console.log("Рейтинг:", movie.rating);

if (movie.isHighlyRated()) {
  console.log("Цей фільм має високий рейтинг.");
} else {
  console.log("Цей фільм має середній або низький рейтинг.");
}