const yargs = require("yargs");
const { hideBin } = require("yargs/helpers");
const readline = require("readline");

const argv = yargs(hideBin(process.argv))
  .command(
    "current",
    "Получить текущую дату и время",
    (yargs) =>
      yargs
        .option("year", {
          alias: "y",
          type: "boolean",
        })
        .option("month", {
          alias: "m",
          type: "boolean",
        })
        .option("date", {
          alias: "d",
          type: "boolean",
        }),
    (argv) => {
      const now = new Date();

      if (argv.year) {
        console.log(now.getFullYear());
      } else if (argv.month) {
        console.log(now.getMonth() + 1);
      } else if (argv.date) {
        console.log(now.getDate());
      } else {
        console.log(now.toISOString());
      }
    },
  )
  .command(
    "add",
    "Добавить время",
    (yargs) =>
      yargs
        .option("d", {
          alias: "day",
          type: "number",
        })
        .option("m", {
          alias: "month",
          type: "number",
        })
        .option("y", {
          alias: "year",
          type: "number",
        }),
    (argv) => {
      const date = new Date();

      if (argv.d) date.setDate(date.getDate() + argv.d);
      if (argv.m) date.setMonth(date.getMonth() + argv.m);
      if (argv.y) date.setFullYear(date.getFullYear() + argv.y);

      console.log(date.toISOString());
    },
  )
  .command(
    "sub",
    "Вычесть время",
    (yargs) =>
      yargs
        .option("d", {
          alias: "day",
          type: "number",
        })
        .option("m", {
          alias: "month",
          type: "number",
        })
        .option("y", {
          alias: "year",
          type: "number",
        }),
    (argv) => {
      const date = new Date();

      if (argv.d) date.setDate(date.getDate() - argv.d);
      if (argv.m) date.setMonth(date.getMonth() - argv.m);
      if (argv.y) date.setFullYear(date.getFullYear() - argv.y);

      console.log(date.toISOString());
    },
  )
  .help()
  .parse();

// Игра "Загадай число"
if (!argv._.length) {
  const number = Math.floor(Math.random() * 101);

  console.log("Загадано число в диапазоне от 0 до 100");

  const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout,
  });

  rl.on("line", (input) => {
    const guess = Number(input);

    if (guess < number) {
      console.log("Больше");
    } else if (guess > number) {
      console.log("Меньше");
    } else {
      console.log(`Отгадано число ${number}`);
      rl.close();
    }
  });
}
