// 2. Створіть об'єкт "weather" з властивостями "temperature", "humidity", "windSpeed".
// Додайте до об'єкта метод, який повертає true, якщо температура нижче 0,
// та false, якщо температура вище або рівна 0.
// Температуру потрібно отримати з prompt(). Якщо метод повернув true — вивести
// повідомлення “температура нижче 0 градусів Цельсія” і навпаки.

const weather = {
  temperature: null,
  humidity: "85%",
  windSpeed: "5m/s",

  isBelowZero() {
    return this.temperature < 0;
  },
};

const input = parseFloat(prompt("Яка у вас температура?"));

if (!isNaN(input)) {
  weather.temperature = input;

  if (weather.isBelowZero()) {
    console.log("Температура нижче 0 градусів Цельсія");
  } else {
    console.log("Температура вище або дорівнює 0 градусів Цельсія");
  }
} else {
  console.log("Будь ласка, введіть коректне число.");
}