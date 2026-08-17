const express = require("express");
const path = require("path");

const router = express.Router();
const upload = require("../middleware/upload");

const books = [];

// Получить все книги / главная страница
router.get("/", (req, res) => {
  res.render("index", { books });
});

// Страница создания книги
router.get("/create", (req, res) => {
  res.render("create");
});

// Страница редактирования книги
router.get("/:id/update", (req, res) => {
  const book = books.find((book) => book.id === req.params.id);

  if (!book) {
    return res.status(404).send("Book not found");
  }

  res.render("update", { book });
});

// Редактировать книгу через форму
router.post("/:id/update", (req, res) => {
  const index = books.findIndex((book) => book.id === req.params.id);

  if (index === -1) {
    return res.status(404).send("Book not found");
  }

  books[index] = {
    ...books[index],
    title: req.body.title,
    description: req.body.description,
    authors: req.body.authors,
    favorite: req.body.favorite === "true",
    fileCover: req.body.fileCover,
    fileName: req.body.fileName,
  };

  res.redirect(`/api/books/${req.params.id}`);
});

// Скачать файл книги
router.get("/:id/download", (req, res) => {
  const book = books.find((book) => book.id === req.params.id);

  if (!book) {
    return res.status(404).json({
      message: "Book not found",
    });
  }

  if (!book.fileBook) {
    return res.status(404).json({
      message: "Book file not found",
    });
  }

  res.download(path.resolve(book.fileBook), book.fileName);
});

// Получить книгу по ID / страница книги
router.get("/:id", (req, res) => {
  const book = books.find((book) => book.id === req.params.id);

  if (!book) {
    return res.status(404).json({
      message: "Book not found",
    });
  }

  res.render("view", { book });
});

// Создать книгу
router.post("/", upload.single("fileBook"), (req, res) => {
  const book = {
    id: String(Date.now()),
    title: req.body.title,
    description: req.body.description,
    authors: req.body.authors,
    favorite: req.body.favorite === "true",
    fileCover: req.body.fileCover,
    fileName: req.body.fileName,
    fileBook: req.file ? req.file.path : "",
  };

  books.push(book);

  res.status(201).json(book);
});

// Редактировать книгу
router.put("/:id", (req, res) => {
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
    favorite: req.body.favorite === "true",
    fileCover: req.body.fileCover,
    fileName: req.body.fileName,
    fileBook: req.body.fileBook,
  };

  res.json(books[index]);
});

// Удалить книгу
router.delete("/:id", (req, res) => {
  const index = books.findIndex((book) => book.id === req.params.id);

  if (index === -1) {
    return res.status(404).json({
      message: "Book not found",
    });
  }

  books.splice(index, 1);

  res.json("ok");
});

module.exports = router;
