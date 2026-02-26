// 1. Створіть об'єкт "bankAccount" з властивостями "ownerName", "accountNumber", "balance". Додайте до об'єкту метод "deposit", який дозволяє додавати гроші на рахунок, та метод "withdraw", який дозволяє знімати гроші з рахунку. Використайте cofirm() щоб поповнити рахунок або отримати готівку та prompt() щоб дізнатися сумму. Після проведення операції виводити повідомлення про залишок на рахунку.

const bankAccount = {
  ownerName: "Bohdan",
  accountNumber: "1248679245",
  balance: 1500,

  deposit(amound) {
    this.balance += amound;
    alert(
      `Ваш рахунок попвнено на ${amound},загальна сума на вашому рахунку - ${this.balance}`
    );
  },

  withdraw(amound) {
    if (this.balance >= amound) {
      this.balance -= amound;
      alert(
        `З вашого рахунку знято ${amound},загальна сума на вашому рахунку - ${this.balance}`
      );
    } else {
      return `Не достатньо коштів на вашому рахунку`;
    }
  },
};
if (confirm("Бажаєте поповнити рахунок?")) {
  const amount = parseFloat(prompt(`Введіть суму для поповнення`));
  if (!isNaN(amount) && amount > 0) {
    bankAccount.deposit(amount);
  } else {
    alert(`Не коректно введені дані!`);
  }
} else if (confirm("Бажаєте зняти гроші?")) {
  const amount = parseFloat(prompt(`Введіть суму для зняття`));
  if (!isNaN(amount) && amount > 0) {
    bankAccount.withdraw(amount);
  } else {
    alert(`Не коректно введені дані!`);
  }
}