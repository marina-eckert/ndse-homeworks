const express = require("express");
const path = require("path");

const booksRouter = require("./routes/books");

const app = express();
const PORT = 3000;

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

// Авторизация
app.post("/api/user/login", (req, res) => {
  res.status(201).json({
    id: 1,
    mail: "test@mail.ru",
  });
});

// Роуты книг
app.use("/api/books", booksRouter);

app.listen(PORT, () => {
  console.log(`Server started on http://localhost:${PORT}`);
});
