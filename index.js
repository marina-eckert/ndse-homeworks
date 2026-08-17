const http = require("http");
const config = require("./config");

const city = process.argv.slice(2).join(" ");

if (!city) {
  console.log("Укажите название города.");
  console.log("Пример: node index.js Berlin");
  process.exit(1);
}

const apiKey = config.WEATHERSTACK_API_KEY;
const apiHost = config.WEATHERSTACK_API_HOST;

if (!apiKey) {
  console.log("Ошибка: не указан WEATHERSTACK_API_KEY.");
  console.log("Добавьте токен в переменную окружения .env");
  process.exit(1);
}

const path = `/current?access_key=${encodeURIComponent(
  apiKey,
)}&query=${encodeURIComponent(city)}`;

const options = {
  hostname: apiHost,
  path: path,
  method: "GET",
};

const request = http.request(options, (response) => {
  let data = "";

  response.on("data", (chunk) => {
    data += chunk;
  });

  response.on("end", () => {
    if (response.statusCode !== 200) {
      console.log(`Ошибка API: HTTP ${response.statusCode}`);
      return;
    }

    try {
      const weather = JSON.parse(data);

      if (weather.error) {
        console.log(`Ошибка: ${weather.error.info}`);
        return;
      }

      console.log("");
      console.log(`Погода в городе: ${weather.location.name}`);
      console.log(`Страна: ${weather.location.country}`);
      console.log(`Регион: ${weather.location.region}`);
      console.log(`Температура: ${weather.current.temperature}°C`);
      console.log(`Ощущается как: ${weather.current.feelslike}°C`);
      console.log(
        `Описание: ${weather.current.weather_descriptions.join(", ")}`,
      );
      console.log(`Влажность: ${weather.current.humidity}%`);
      console.log(`Скорость ветра: ${weather.current.wind_speed} км/ч`);
      console.log(`Направление ветра: ${weather.current.wind_dir}`);
      console.log(`Давление: ${weather.current.pressure} мбар`);
      console.log("");
    } catch (error) {
      console.log("Не удалось обработать ответ API.");
    }
  });
});

request.on("error", (error) => {
  console.log(`Ошибка подключения: ${error.message}`);
});

request.end();
