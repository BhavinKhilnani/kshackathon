const Book = require("../models/book");
const shortid = require("shortid");
const user = require("../models/user");

async function handleCreateNewBook(req, res) {
  const body = req.body;
  if (!body) return res.status(400).json({ error: "No body Found!" });
  const bookId = shortid();

  await Book.create({
    bookId : bookId,
    name: body.name,
    author: body.author,
    genre: body.genre,
    quantity: body.qty,
    price: body.price,
    createdBy: req.user._id,
  });

  return res.redirect("/");
}

async function handleFilterBook(req, res) {
  const body = req.body;
  if (!body) return res.status(400).json({ error: "No Body found!" });

  const allBooks = await Book.find({ createdBy: req.user._id });
  let result = allBooks;

  if (body.priceRange1 && body.priceRange2) {
    result = result.filter(
      (book) =>
        book.price >= body.priceRange1 && book.price <= body.priceRange2
    );
  }
  if (body.genre) {
    result = result.filter((book) => book.genre === body.genre);
  }
  if (body.author) {
    result = result.filter((book) => book.author === body.author);
  }
  if (body.name) {
    result = result.filter((book) => book.name === body.name);
  }

  return res.render("filter", { result });
}

async function handleUpdateBook(req, res) {
  const body = req.body;
  if (!body) return res.status(400).json({ error: "No Body found!" });

  await Book.findOneAndUpdate(
    { bookId: body.bookId, createdBy: req.user._id },
    {
      name: body.updatedName,
      author: body.updatedAuthor,
      quantity: body.updatedQty,
      genre: body.updatedGenre,
      price: body.updatedPrice,
    }
  );

  return res.redirect("/");
}

async function handleDeleteBook(req, res) {
  const body = req.body;
  if (!body) return res.status(400).json({ error: "No Body found!" });

  await Book.findOneAndDelete({
    bookId: body.bookId,
    name: body.name,
  });

  return res.redirect("/");
}

async function handleReadBook(req, res) {
  const result = await Book.find({createdBy:req.user._id});
  console.log(result)
  return res.render("result", { result : result  });
}

module.exports = {
  handleCreateNewBook,
  handleReadBook,
  handleUpdateBook,
  handleDeleteBook,
  handleFilterBook,
};
