const express = require("express");
const path = require("path");

const router = express.Router();

const upload = require("../middleware/upload");

const books = [];

// Получить все книги
router.get("/", (req, res) => {
  res.json(books);
});

// Получить книгу по ID
router.get("/:id", (req, res) => {
  const book = books.find((book) => book.id === req.params.id);

  if (!book) {
    return res.status(404).json({
      message: "Book not found",
    });
  }

  res.json(book);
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

// Создать книгу
router.post("/", upload.single("fileBook"), (req, res) => {
  const book = {
    id: String(Date.now()),
    title: req.body.title,
    description: req.body.description,
    authors: req.body.authors,
    favorite: req.body.favorite,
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
    favorite: req.body.favorite,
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
