const DOM = {
  display: {
    totalBooks: document.getElementById("total-books"),
    booksRead: document.getElementById("books-read"),
    booksNotRead: document.getElementById("books-not-read"),
    totalPages: document.getElementById("total-pages"),
    pagesLeft: document.getElementById("pages-left"),
  },
  button: {
    newBook: document.getElementById("new-book-btn"),
  },
};

const state = {
  books: [],
};

function addBook(title, author, pagesCompleted, pagesTotal, readStat) {
  const book = {
    id: crypto.randomUUID(),
    title,
    author,
    pagesCompleted,
    pagesTotal,
    readStat,
  };

  state.books.push(book);
  renderBook(book);
}
