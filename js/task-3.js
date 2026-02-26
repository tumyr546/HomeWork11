// 3. Створіть об’єкт "user", який буде мати властивості "name", "email", "password". Додайте метод "login", який буде перевіряти правильність введеного email та password.

const user = {
  name: "Богдан",
  email: "bogdan1212@example.com",
  password: "12345678",

  login(inputEmail, inputPassword) {
    return this.email === inputEmail && this.password === inputPassword;
  },
};

const emailInput = prompt("Введіть email:");
const passwordInput = prompt("Введіть пароль:");

if (user.login(emailInput, passwordInput)) {
  console.log("Вхід успішний! Вітаємо,", user.name);
} else {
  console.log("Невірний email або пароль!");
}