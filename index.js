const fs = require("fs");
const readline = require("readline");

const logFile = process.argv[2];

if (!logFile) {
  console.log("Укажите имя файла для логирования");
  process.exit();
}

const number = Math.floor(Math.random() * 2) + 1;

console.log("Орёл или решка?");
console.log("Введите 1 или 2:");

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

rl.on("line", (input) => {
  const guess = Number(input);

  if (guess !== 1 && guess !== 2) {
    console.log("Введите 1 или 2");
    return;
  }

  if (guess === number) {
    console.log("Угадали!");
  } else {
    console.log(`Не угадали! Было загадано ${number}`);
  }

  fs.appendFileSync(
    logFile,
    `Загадано: ${number}, Ответ пользователя: ${guess}, Результат: ${
      guess === number ? "Угадал" : "Не угадал"
    }\n`,
  );

  rl.close();
});
