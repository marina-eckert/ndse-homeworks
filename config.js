require("dotenv").config();

module.exports = {
  WEATHERSTACK_API_KEY: process.env.WEATHERSTACK_API_KEY,
  WEATHERSTACK_API_HOST:
    process.env.WEATHERSTACK_API_HOST || "api.weatherstack.com",
};
