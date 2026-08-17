const express = require("express");

const app = express();
const PORT = 3000;

app.use(express.json());

const books = [];

// Авторизация
app.post("/api/user/login", (req, res) => {
  res.status(201).json({
    id: 1,
    mail: "test@mail.ru",
  });
});

// Получить все книги
app.get("/api/books", (req, res) => {
  res.json(books);
});

// Получить книгу по ID
app.get("/api/books/:id", (req, res) => {
  const book = books.find((book) => book.id === req.params.id);

  if (!book) {
    return res.status(404).json({
      message: "Book not found",
    });
  }

  res.json(book);
});

// Создать книгу
app.post("/api/books", (req, res) => {
  const book = {
    id: String(Date.now()),
    title: req.body.title,
    description: req.body.description,
    authors: req.body.authors,
    favorite: req.body.favorite,
    fileCover: req.body.fileCover,
    fileName: req.body.fileName,
  };

  books.push(book);

  res.status(201).json(book);
});

// Редактировать книгу
app.put("/api/books/:id", (req, res) => {
  const index = books.findIndex((book) => book.id === req.params.id);

  if (index === -1) {
    return res.status(404).json({
      message: "Book not found",
    });
  }

  books[index] = {
    id: req.params.id,
    title: req.body.title,
    description: req.body.description,
    authors: req.body.authors,
    favorite: req.body.favorite,
    fileCover: req.body.fileCover,
    fileName: req.body.fileName,
  };

  res.json(books[index]);
});

// Удалить книгу
app.delete("/api/books/:id", (req, res) => {
  const index = books.findIndex((book) => book.id === req.params.id);

  if (index === -1) {
    return res.status(404).json({
      message: "Book not found",
    });
  }

  books.splice(index, 1);

  res.json("ok");
});

app.listen(PORT, () => {
  console.log(`Server started on http://localhost:${PORT}`);
});
