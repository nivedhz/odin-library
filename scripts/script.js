const DOM = {
  button: {
    addBookSubmit: document.getElementById("add-book__submit"),
    newBookBtn: document.getElementById("new-book-btn"),
  },
  display: {
    totalBooks: document.getElementById("stats__total-books"),
    totalPages: document.getElementById("stats__total-pages"),
    pagesLeft: document.getElementById("stats__pages-left"),
  },
  container: {
    form: document.getElementById("form-modal"),
  },
};
const state = {
  books: [],
};
function addBook(author, title, pagesCompleted, totalPages) {
  const Book = {
    id: crypto.randomUUID(),
    author,
    title,
    pagesCompleted,
    totalPages,
  };
  state.books.push(Book);
  updateStats();
}

function updateStats() {
  DOM.display.totalBooks.textContent = state.books.length;
  let totalPages = 0;
  let pagesCompleted = 0;
  state.books.forEach((book) => {
    totalPages += book.totalPages;
    pagesCompleted += book.pagesCompleted;
  });
  DOM.display.totalPages.textContent = totalPages;
  DOM.display.pagesLeft.textContent = totalPages - pagesCompleted;
}
